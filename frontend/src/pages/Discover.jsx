import { useEffect, useState } from 'react';
import { api } from '../services/api';
import MovieGrid from '../components/MovieGrid';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Discover() {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [q, setQ] = useState('');
  const [genre, setGenre] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => { api.genres().then(setGenres); }, []);
  useEffect(() => {
    setLoading(true);
    api.movies({ q: q || undefined, genre: genre || undefined, limit: 60 }).then(setMovies).finally(() => setLoading(false));
  }, [q, genre]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="font-display text-5xl mb-6">Discover Movies</h1>
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1"><SearchBar value={q} onChange={setQ} /></div>
        <select value={genre} onChange={(e) => setGenre(e.target.value)} className="px-4 py-3 rounded-full bg-white/5 border border-white/10">
          <option value="">All genres</option>
          {genres.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
      </div>
      {loading ? <LoadingSpinner /> : <MovieGrid movies={movies} />}
    </div>
  );
}
