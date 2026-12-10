const BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, options);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export const api = {
  health: () => request('/api/health'),
  movies: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/api/movies${qs ? '?' + qs : ''}`);
  },
  genres: () => request('/api/genres'),
  users: (limit = 100) => request(`/api/users?limit=${limit}`),
  movie: (id) => request(`/api/movie/${id}`),
  content: (userId, topN = 10) => request(`/api/recommendations/content/${userId}?top_n=${topN}`),
  userBased: (userId, topN = 10) => request(`/api/recommendations/user-based/${userId}?top_n=${topN}`),
  itemBased: (userId, topN = 10) => request(`/api/recommendations/item-based/${userId}?top_n=${topN}`),
  knn: (userId, topN = 10) => request(`/api/recommendations/knn/${userId}?top_n=${topN}`),
  customContent: (movieIds, topN = 10) =>
    request('/api/recommendations/custom-content', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ movie_ids: movieIds, top_n: topN }),
    }),
};

