import pandas as pd


def recommend_knn(artifacts, user_id, top_n=10):
    train_matrix = artifacts['train_matrix']
    movie_user_matrix = artifacts['movie_user_matrix']
    knn_model = artifacts['knn_model']
    movies_clean = artifacts['movies_clean']

    if user_id not in train_matrix.index:
        return pd.DataFrame(columns=['movie_id', 'title', 'similarity_score'])

    user_ratings = train_matrix.loc[user_id].dropna()
    liked_movies = user_ratings[user_ratings >= 4].index

    if len(liked_movies) == 0:
        return pd.DataFrame(columns=['movie_id', 'title', 'similarity_score'])

    watched_movies = user_ratings.index

    recommendations = {}
    for movie_id in liked_movies:
        movie_vector = movie_user_matrix.loc[movie_id].values.reshape(1, -1)
        distances, indices = knn_model.kneighbors(movie_vector)
        similar_ids = movie_user_matrix.index[indices.flatten()[1:]]
        scores = 1 - distances.flatten()[1:]
        for similar_id, score in zip(similar_ids, scores):
            if similar_id in watched_movies:
                continue
            recommendations[similar_id] = max(recommendations.get(similar_id, 0), score)

    top_movies = pd.Series(recommendations).nlargest(top_n)
    result = movies_clean[movies_clean['movie_id'].isin(top_movies.index)][['movie_id', 'title']].copy()
    result['similarity_score'] = result['movie_id'].map(top_movies)
    return result.sort_values(by='similarity_score', ascending=False).reset_index(drop=True)
