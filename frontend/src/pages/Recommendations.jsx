import { useEffect, useState } from 'react';
import { api } from '../services/api';
import MovieGrid from '../components/MovieGrid';
import LoadingSpinner from '../components/LoadingSpinner';

const METHODS = [
  { key: 'content', label: 'Content-Based', scoreKey: 'similarity_score', scoreLabel: 'similarity' },
  { key: 'user', label: 'User-Based CF', scoreKey: 'predicted_rating', scoreLabel: 'predicted' },
  { key: 'item', label: 'Item-Based CF', scoreKey: 'predicted_rating', scoreLabel: 'predicted' },
  { key: 'knn', label: 'KNN', scoreKey: 'similarity_score', scoreLabel: 'similarity' },
];

export default function Recommendations() {
  const [users, setUsers] = useState([]);
  const [userId, setUserId] = useState('');
  const [method, setMethod] = useState('content');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => { api.users(50).then(setUsers); }, []);

  const run = async () => {
    if (!userId) return;
    setLoading(true); setError(''); setResults([]);
    try {
      const id = Number(userId);
      let data;
      if (method === 'content') data = await api.content(id, 10);
      else if (method === 'user') data = await api.userBased(id, 10);
      else if (method === 'item') data = await api.itemBased(id, 10);
      else data = await api.knn(id, 10);
      setResults(data);
      if (data.length === 0) setError('No recommendations available (cold start or no rating history).');
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };

  const m = METHODS.find((x) => x.key === method);
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="font-display text-5xl mb-6">Personalized Recommendations</h1>
      <div className="flex flex-wrap gap-4 mb-8 items-center">
        <select value={userId} onChange={(e) => setUserId(e.target.value)} className="px-4 py-3 rounded-full bg-white/5 border border-white/10">
          <option value="">Select a MovieLens user ID</option>
          {users.map((u) => <option key={u} value={u}>{u}</option>)}
        </select>
        <div className="flex gap-2 flex-wrap">
          {METHODS.map((mm) => (
            <button key={mm.key} onClick={() => setMethod(mm.key)} className={`px-4 py-2 rounded-full text-sm ${method === mm.key ? 'bg-accent text-white' : 'glass text-gray-300'}`}>{mm.label}</button>
          ))}
        </div>
        <button onClick={run} className="px-6 py-3 bg-accent rounded-full font-semibold">Get Recommendations</button>
      </div>
      {loading && <LoadingSpinner />}
      {error && <p className="text-red-400 mb-4">{error}</p>}
      {!loading && results.length > 0 && <MovieGrid movies={results} scoreKey={m.scoreKey} scoreLabel={m.scoreLabel} />}
    </div>
  );
}
