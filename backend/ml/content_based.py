import pandas as pd
from sklearn.metrics.pairwise import cosine_similarity


def recommend_content_based(artifacts, user_id, top_n=10):
    train_data = artifacts['train_data']
    movie_features = artifacts['movie_features']
    movies_clean = artifacts['movies_clean']

    user_ratings = train_data[train_data['user_id'] == user_id]
    liked_movies = user_ratings[user_ratings['rating'] >= 4]

    if liked_movies.empty:
        return pd.DataFrame(columns=['movie_id', 'title', 'similarity_score'])

    liked_features = movie_features.loc[liked_movies['movie_id']]
    user_profile = liked_features.mean(axis=0)

    similarity_scores = cosine_similarity(
        user_profile.values.reshape(1, -1),
        movie_features
    ).flatten()

    scores = pd.Series(similarity_scores, index=movie_features.index)
    watched_movies = user_ratings['movie_id'].tolist()
    scores = scores.drop(index=watched_movies, errors='ignore')

    top_movies = scores.sort_values(ascending=False).head(top_n)

    result = movies_clean[movies_clean['movie_id'].isin(top_movies.index)][['movie_id', 'title']].copy()
    result = result.set_index('movie_id')
    result['similarity_score'] = top_movies
    return result.reset_index()


def recommend_content_based_from_movies(artifacts, movie_ids, top_n=10):
    movie_features = artifacts['movie_features']
    movies_clean = artifacts['movies_clean']

    valid = [m for m in movie_ids if m in movie_features.index]
    if not valid:
        return pd.DataFrame(columns=['movie_id', 'title', 'similarity_score'])

    liked_features = movie_features.loc[valid]
    user_profile = liked_features.mean(axis=0)

    similarity_scores = cosine_similarity(
        user_profile.values.reshape(1, -1),
        movie_features
    ).flatten()

    scores = pd.Series(similarity_scores, index=movie_features.index)
    scores = scores.drop(index=valid, errors='ignore')

    top_movies = scores.sort_values(ascending=False).head(top_n)

    result = movies_clean[movies_clean['movie_id'].isin(top_movies.index)][['movie_id', 'title']].copy()
    result = result.set_index('movie_id')
    result['similarity_score'] = top_movies
    return result.reset_index()
