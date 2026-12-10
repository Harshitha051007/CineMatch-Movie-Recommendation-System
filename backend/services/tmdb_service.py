import os
import re
import time
from typing import Optional, Dict

import requests

TMDB_API_KEY = os.getenv("TMDB_API_KEY", "")
BASE_SEARCH = "https://api.themoviedb.org/3/search/movie"
IMG_BASE = "https://image.tmdb.org/t/p"

_cache: Dict[int, Dict[str, Optional[str]]] = {}


def _parse_year(title: str) -> Optional[int]:
    m = re.search(r"\((\d{4})\)", title or "")
    if m:
        try:
            return int(m.group(1))
        except ValueError:
            return None
    return None


def _clean_title(title: str) -> str:
    return re.sub(r"\s*\(\d{4}\)\s*$", "", title or "").strip()


def fetch_poster(movie_id: int, title: str) -> Dict[str, Optional[str]]:
    if movie_id in _cache:
        return _cache[movie_id]

    result = {"poster_url": None, "backdrop_url": None}
    if not TMDB_API_KEY:
        _cache[movie_id] = result
        return result

    try:
        params = {"api_key": TMDB_API_KEY, "query": _clean_title(title)}
        year = _parse_year(title)
        if year:
            params["year"] = year
        r = requests.get(BASE_SEARCH, params=params, timeout=8)
        if r.status_code == 429:
            time.sleep(1)
            r = requests.get(BASE_SEARCH, params=params, timeout=8)
        if r.status_code != 200:
            _cache[movie_id] = result
            return result
        data = r.json()
        results = data.get("results", [])
        if not results:
            _cache[movie_id] = result
            return result
        # pick best match by year if possible
        best = results[0]
        if year:
            for cand in results:
                rd = cand.get("release_date", "") or ""
                if rd.startswith(str(year)):
                    best = cand
                    break
        pp = best.get("poster_path")
        bp = best.get("backdrop_path")
        if pp:
            result["poster_url"] = f"{IMG_BASE}/w500{pp}"
        if bp:
            result["backdrop_url"] = f"{IMG_BASE}/w1280{bp}"
    except Exception:
        pass

    _cache[movie_id] = result
    return result


def get_poster(movie_id: int, title: str) -> Dict[str, Optional[str]]:
    return fetch_poster(movie_id, title)
