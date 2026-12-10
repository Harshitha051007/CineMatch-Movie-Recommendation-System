import { useEffect, useState } from 'react';
import { api } from '../services/api';
import MovieGrid from '../components/MovieGrid';
import LoadingSpinner from '../components/LoadingSpinner';

const METRICS = [
  { name: 'User-Based CF', rmse: '1.0054', mae: '0.7739', extra: '' },
  { name: 'Item-Based CF', rmse: '0.9270', mae: '0.7245', extra: '' },
  { name: 'KNN', rmse: '0.9810', mae: '0.7544', extra: 'Coverage 96.03%' },
  { name: 'Content-Based', rmse: '—', mae: '—', extra: 'Precision@10 0.0209 · Recall@10 0.0216' },
];

export default function CompareModels() {
  const [userId, setUserId] = useState('1');
  const [users, setUsers] = useState([]);
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => { api.users(50).then(setUsers); }, []);

  const run = async () => {
    setLoading(true);
    const id = Number(userId);
    const [c, u, i, k] = await Promise.all([
      api.content(id, 5), api.userBased(id, 5), api.itemBased(id, 5), api.knn(id, 5),
    ]);
    setData({ content: c, user: u, item: i, knn: k });
    setLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="font-display text-5xl mb-6">Compare Models</h1>
      <p className="text-gray-400 mb-6">Offline evaluation results from the notebook (not live scores).</p>
      <div className="glass rounded-xl p-6 mb-8 overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-gray-400"><th className="text-left py-2">Model</th><th>RMSE</th><th>MAE</th><th>Notes</th></tr></thead>
          <tbody>
            {METRICS.map((m) => (
              <tr key={m.name} className="border-t border-white/5">
                <td className="py-2">{m.name}</td><td className="text-center">{m.rmse}</td><td className="text-center">{m.mae}</td><td className="text-center text-gray-400">{m.extra}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex gap-4 mb-6">
        <select value={userId} onChange={(e) => setUserId(e.target.value)} className="px-4 py-3 rounded-full bg-white/5 border border-white/10">
          {users.map((u) => <option key={u} value={u}>{u}</option>)}
        </select>
        <button onClick={run} className="px-6 py-3 bg-accent rounded-full font-semibold">Run Comparison</button>
      </div>
      {loading && <LoadingSpinner />}
      {!loading && data.content && (
        <div className="grid md:grid-cols-2 gap-8">
          <div><h3 className="font-display text-2xl mb-3">Content-Based</h3><MovieGrid movies={data.content} scoreKey="similarity_score" scoreLabel="sim" /></div>
          <div><h3 className="font-display text-2xl mb-3">User-Based CF</h3><MovieGrid movies={data.user} scoreKey="predicted_rating" scoreLabel="pred" /></div>
          <div><h3 className="font-display text-2xl mb-3">Item-Based CF</h3><MovieGrid movies={data.item} scoreKey="predicted_rating" scoreLabel="pred" /></div>
          <div><h3 className="font-display text-2xl mb-3">KNN</h3><MovieGrid movies={data.knn} scoreKey="similarity_score" scoreLabel="sim" /></div>
        </div>
      )}
    </div>
  );
}
