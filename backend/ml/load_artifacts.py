import joblib
import pandas as pd
from pathlib import Path

from backend.config import DATASET_PATH, ARTIFACTS_PATH


def _load_raw():
    ratings_columns = ['user_id', 'movie_id', 'rating', 'timestamp']
    ratings = pd.read_csv(DATASET_PATH / 'u.data', sep='\t', names=ratings_columns)

    movies_columns = [
        'movie_id', 'title', 'release_date', 'video_release_date', 'IMDb_URL',
        'unknown', 'Action', 'Adventure', 'Animation', 'Children', 'Comedy',
        'Crime', 'Documentary', 'Drama', 'Fantasy', 'Film_Noir', 'Horror',
        'Musical', 'Mystery', 'Romance', 'Sci_Fi', 'Thriller', 'War', 'Western'
    ]
    movies = pd.read_csv(DATASET_PATH / 'u.item', sep='|', encoding='latin-1', names=movies_columns)

    users_columns = ['user_id', 'age', 'gender', 'occupation', 'zip_code']
    users = pd.read_csv(DATASET_PATH / 'u.user', sep='|', names=users_columns)
    return ratings, movies, users


def build_artifacts():
    ratings, movies, users = _load_raw()

    ratings_clean = ratings.copy()
    movies_clean = movies.copy()
    users_clean = users.copy()

    genre_columns = movies.columns[5:24].tolist()
    movies_clean = movies_clean[['movie_id', 'title'] + genre_columns]

    movie_data = pd.merge(ratings_clean, movies_clean, on='movie_id', how='inner')

    from sklearn.model_selection import train_test_split
    train_data, test_data = train_test_split(movie_data, test_size=0.2, random_state=42)

    train_matrix = train_data.pivot(index='user_id', columns='movie_id', values='rating')

    from sklearn.metrics.pairwise import cosine_similarity
    user_means = train_matrix.mean(axis=1)
    centered_matrix = train_matrix.sub(user_means, axis=0).fillna(0)
    user_similarity = cosine_similarity(centered_matrix)
    user_similarity_df = pd.DataFrame(user_similarity, index=train_matrix.index, columns=train_matrix.index)

    item_similarity = cosine_similarity(centered_matrix.T)
    item_similarity_df = pd.DataFrame(item_similarity, index=train_matrix.columns, columns=train_matrix.columns)

    movie_features = movies_clean.set_index('movie_id')[genre_columns]

    movie_user_matrix = train_matrix.T.fillna(0)

    from sklearn.neighbors import NearestNeighbors
    knn_model = NearestNeighbors(metric='cosine', algorithm='brute', n_neighbors=21)
    knn_model.fit(movie_user_matrix)

    artifacts = {
        'ratings': ratings,
        'movies': movies,
        'users': users,
        'ratings_clean': ratings_clean,
        'movies_clean': movies_clean,
        'users_clean': users_clean,
        'genre_columns': genre_columns,
        'movie_data': movie_data,
        'train_data': train_data,
        'test_data': test_data,
        'train_matrix': train_matrix,
        'user_means': user_means,
        'user_similarity_df': user_similarity_df,
        'item_similarity_df': item_similarity_df,
        'movie_features': movie_features,
        'movie_user_matrix': movie_user_matrix,
        'knn_model': knn_model,
    }
    return artifacts


class Artifacts:
    _instance = None

    @classmethod
    def get(cls):
        if cls._instance is None:
            cls._instance = load_or_build()
        return cls._instance


def load_or_build():
    ARTIFACTS_PATH.mkdir(parents=True, exist_ok=True)
    cache_file = ARTIFACTS_PATH / 'artifacts.joblib'
    if cache_file.exists():
        try:
            return joblib.load(cache_file)
        except Exception:
            pass
    art = build_artifacts()
    try:
        joblib.dump(art, cache_file)
    except Exception:
        pass
    return art
