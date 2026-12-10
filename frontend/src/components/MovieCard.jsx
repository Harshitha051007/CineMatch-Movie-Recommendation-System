import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

export default function MovieCard({ movie, score, scoreLabel }) {
  const poster = movie.poster_url || null;
  return (
    <Link to={`/movie/${movie.movie_id}`} className="movie-card block group">
      <div className="rounded-xl overflow-hidden bg-cinema-700">
        <div className="aspect-[2/3] poster-wrapper relative overflow-hidden">
          {poster ? (
            <img
              src={poster}
              alt={movie.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />
          ) : (
            <div className="fallback-poster w-full h-full flex flex-col items-center justify-center p-4 text-center">
              <span className="font-display text-3xl text-accent/80">{movie.title.charAt(0)}</span>
              <span className="text-xs text-gray-400 mt-2 line-clamp-3">{movie.title}</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        <div className="p-3">
          <h3 className="text-sm font-semibold line-clamp-2 group-hover:text-accent transition-colors">{movie.title}</h3>
          {movie.genre && <p className="text-xs text-gray-400 mt-1 line-clamp-1">{movie.genre}</p>}
          {score != null && (
            <div className="flex items-center gap-1 mt-2 text-gold text-xs">
              <Star size={12} fill="currentColor" /> {score.toFixed(3)} {scoreLabel}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
