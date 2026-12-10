from typing import List, Optional

from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel

from backend.ml.load_artifacts import Artifacts
from backend.ml.content_based import recommend_content_based, recommend_content_based_from_movies
from backend.ml.collaborative import recommend_user_based, recommend_item_based
from backend.ml.knn import recommend_knn
from backend.services.tmdb_service import fetch_poster

router = APIRouter()


class MovieOut(BaseModel):
    movie_id: int
    title: str
    genre: Optional[str] = None
    poster_url: Optional[str] = None
    backdrop_url: Optional[str] = None


class RecItem(BaseModel):
    movie_id: int
    title: str
    similarity_score: Optional[float] = None
    predicted_rating: Optional[float] = None
    poster_url: Optional[str] = None
    backdrop_url: Optional[str] = None


class CustomContentRequest(BaseModel):
    movie_ids: List[int]
    top_n: int = 10


def _artifacts():
    return Artifacts.get()


def _genre_str(movie_id: int, art) -> Optional[str]:
    mc = art['movies_clean']
    row = mc[mc['movie_id'] == movie_id]
    if row.empty:
        return None
    genre_cols = art['genre_columns']
    genres = [g for g in genre_cols if row.iloc[0].get(g, 0) == 1]
    return ", ".join(genres) if genres else None


def _enrich(movie_id: int, title: str):
    return fetch_poster(movie_id, title)


def _df_to_recs(df, art) -> List[dict]:
    out = []
    for _, r in df.iterrows():
        mid = int(r['movie_id'])
        title = str(r['title'])
        posters = _enrich(mid, title)
        item = {
            "movie_id": mid,
            "title": title,
            "poster_url": posters.get("poster_url"),
            "backdrop_url": posters.get("backdrop_url"),
        }
        if 'similarity_score' in r and pd_notna(r.get('similarity_score')):
            item["similarity_score"] = float(r['similarity_score'])
        if 'predicted_rating' in r and pd_notna(r.get('predicted_rating')):
            item["predicted_rating"] = float(r['predicted_rating'])
        out.append(item)
    return out


def pd_notna(v):
    import pandas as pd
    try:
        return pd.notna(v)
    except Exception:
        return v is not None


@router.get("/health")
def health():
    art = _artifacts()
    return {"status": "ok", "artifacts_loaded": True, "n_users": len(art['train_matrix'].index), "n_movies": len(art['movies_clean'])}


@router.get("/movies")
def movies(q: Optional[str] = None, genre: Optional[str] = None, limit: int = Query(100, ge=1, le=1000)):
    art = _artifacts()
    mc = art['movies_clean'].copy()
    if q:
        mc = mc[mc['title'].str.contains(q, case=False, na=False)]
    if genre:
        if genre in art['genre_columns']:
            mc = mc[mc[genre] == 1]
    mc = mc.head(limit)
    out = []
    for _, r in mc.iterrows():
        mid = int(r['movie_id'])
        title = str(r['title'])
        posters = _enrich(mid, title)
        out.append({
            "movie_id": mid,
            "title": title,
            "genre": _genre_str(mid, art),
            "poster_url": posters.get("poster_url"),
            "backdrop_url": posters.get("backdrop_url"),
        })
    return out


@router.get("/genres")
def genres():
    return _artifacts()['genre_columns']


@router.get("/users")
def users(limit: int = Query(100, ge=1, le=1000)):
    art = _artifacts()
    ids = list(art['train_matrix'].index)[:limit]
    return [int(x) for x in ids]


@router.get("/movie/{movie_id}")
def movie_detail(movie_id: int):
    art = _artifacts()
    mc = art['movies_clean']
    row = mc[mc['movie_id'] == movie_id]
    if row.empty:
        raise HTTPException(status_code=404, detail="Movie not found")
    r = row.iloc[0]
    posters = _enrich(movie_id, str(r['title']))
    return {
        "movie_id": movie_id,
        "title": str(r['title']),
        "genre": _genre_str(movie_id, art),
        "release_date": None,
        "poster_url": posters.get("poster_url"),
        "backdrop_url": posters.get("backdrop_url"),
    }


@router.get("/recommendations/content/{user_id}")
def rec_content(user_id: int, top_n: int = Query(10, ge=1, le=50)):
    art = _artifacts()
    df = recommend_content_based(art, user_id, top_n=top_n)
    return _df_to_recs(df, art)


@router.get("/recommendations/user-based/{user_id}")
def rec_user(user_id: int, top_n: int = Query(10, ge=1, le=50)):
    art = _artifacts()
    df = recommend_user_based(art, user_id, top_n=top_n)
    return _df_to_recs(df, art)


@router.get("/recommendations/item-based/{user_id}")
def rec_item(user_id: int, top_n: int = Query(10, ge=1, le=50)):
    art = _artifacts()
    df = recommend_item_based(art, user_id, top_n=top_n)
    return _df_to_recs(df, art)


@router.get("/recommendations/knn/{user_id}")
def rec_knn(user_id: int, top_n: int = Query(10, ge=1, le=50)):
    art = _artifacts()
    df = recommend_knn(art, user_id, top_n=top_n)
    return _df_to_recs(df, art)


@router.post("/recommendations/custom-content")
def rec_custom(req: CustomContentRequest):
    art = _artifacts()
    df = recommend_content_based_from_movies(art, req.movie_ids, top_n=req.top_n)
    return _df_to_recs(df, art)
