import numpy as np
import pandas as pd


def recommend_user_based(artifacts, user_id, top_n=10, k=20):
    train_matrix = artifacts['train_matrix']
    user_means = artifacts['user_means']
    user_similarity_df = artifacts['user_similarity_df']
    movies_clean = artifacts['movies_clean']

    if user_id not in train_matrix.index:
        return pd.DataFrame(columns=['movie_id', 'title', 'predicted_rating'])

    similar_users = user_similarity_df[user_id].drop(index=user_id).sort_values(ascending=False)
    similar_users = similar_users.head(k)
    target_mean = user_means[user_id]

    watched_movies = train_matrix.loc[user_id].dropna().index

    predictions = {}
    for movie_id in train_matrix.columns:
        if movie_id in watched_movies:
            continue
        ratings_for_movie = train_matrix.loc[similar_users.index, movie_id].dropna()
        if ratings_for_movie.empty:
            continue
        similarities = similar_users.loc[ratings_for_movie.index]
        numerator = (similarities * (ratings_for_movie - user_means.loc[ratings_for_movie.index])).sum()
        denominator = similarities.abs().sum()
        if denominator == 0:
            continue
        predicted_rating = target_mean + numerator / denominator
        predicted_rating = np.clip(predicted_rating, 1, 5)
        predictions[movie_id] = predicted_rating

    top_predictions = pd.Series(predictions).sort_values(ascending=False).head(top_n)

    result = movies_clean[movies_clean['movie_id'].isin(top_predictions.index)][['movie_id', 'title']].copy()
    result['predicted_rating'] = result['movie_id'].map(top_predictions)
    return result.sort_values(by='predicted_rating', ascending=False).reset_index(drop=True)


def recommend_item_based(artifacts, user_id, top_n=10, k=20):
    train_matrix = artifacts['train_matrix']
    user_means = artifacts['user_means']
    item_similarity_df = artifacts['item_similarity_df']
    movies_clean = artifacts['movies_clean']

    if user_id not in train_matrix.index:
        return pd.DataFrame(columns=['movie_id', 'title', 'predicted_rating'])

    user_ratings = train_matrix.loc[user_id].dropna()
    if user_ratings.empty:
        return pd.DataFrame(columns=['movie_id', 'title', 'predicted_rating'])

    user_mean = user_means[user_id]
    watched_movies = user_ratings.index

    predictions = {}
    for movie_id in train_matrix.columns:
        if movie_id in watched_movies:
            continue
        similarities = item_similarity_df.loc[movie_id, watched_movies]
        similarities = similarities[similarities > 0].nlargest(k)
        if similarities.empty:
            continue
        ratings = user_ratings.loc[similarities.index]
        numerator = (similarities * (ratings - user_mean)).sum()
        denominator = similarities.abs().sum()
        if denominator == 0:
            continue
        predicted_rating = user_mean + numerator / denominator
        predictions[movie_id] = np.clip(predicted_rating, 1, 5)

    top_predictions = pd.Series(predictions).nlargest(top_n)
    result = movies_clean[movies_clean['movie_id'].isin(top_predictions.index)][['movie_id', 'title']].copy()
    result['predicted_rating'] = result['movie_id'].map(top_predictions)
    return result.sort_values(by='predicted_rating', ascending=False).reset_index(drop=True)
