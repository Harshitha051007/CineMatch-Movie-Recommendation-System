import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { api } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api.movie(Number(id)).then(setMovie).finally(() => setLoading(false));
  }, [id]);
  if (loading) return <LoadingSpinner />;
  if (!movie) return <div className="p-10 text-center">Movie not found.</div>;
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {movie.backdrop_url && (
        <div className="relative h-64 rounded-2xl overflow-hidden mb-6 shadow-lg">
          <img
            src={movie.backdrop_url}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>
      )}
      <div className="glass rounded-2xl p-8 flex flex-col md:flex-row gap-8">
        <div className="w-48 aspect-[2/3] shrink-0 flex flex-col">
          {movie.poster_url ? (
            <img
              src={movie.poster_url}
              alt={movie.title}
              className="w-full h-full object-cover rounded-xl shadow-2xl"
            />
          ) : (
            <div className="flex-1 fallback-poster rounded-xl flex items-center justify-center">
              <span className="font-display text-6xl text-accent/70">{movie.title.charAt(0)}</span>
            </div>
          )}
        </div>
        <div>
          <h1 className="font-display text-5xl">{movie.title}</h1>
          <p className="text-gray-400 mt-3">{movie.genre || 'Genre unavailable'}</p>
          <p className="text-gray-500 mt-2 text-sm">Movie ID: {movie.movie_id}</p>
        </div>
      </div>
    </div>
  );
}
