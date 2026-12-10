import { Film } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { api } from '../services/api';
import { useEffect, useState } from 'react';
import MovieGrid from '../components/MovieGrid';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    api.movies({ limit: 10 })
      .then(setMovies)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const hero = movies[0];
  const rest = movies.slice(1);

  return (
    <div>
      <section className="relative overflow-hidden">
        {hero && hero.backdrop_url && (
          <div className="absolute inset-0 z-0">
            <img src={hero.backdrop_url} alt={hero.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
          </div>
        )}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-28 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-display text-7xl md:text-9xl tracking-wider flex items-center justify-center gap-3">
            <Film className="text-accent" size={40} />
            <span>CINE<span className="text-accent">MATCH</span></span>
          </motion.h1>
          <p className="mt-6 text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Discover movies you'll love with intelligent, personalized recommendations.
          </p>
          <div className="mt-10 flex gap-4 justify-center">
            <Link to="/discover" className="px-8 py-3 bg-accent rounded-full font-semibold hover:bg-accent/80 transition">Explore Movies</Link>
            <Link to="/recommendations" className="px-8 py-3 glass rounded-full font-semibold hover:bg-white/10 transition">Discover Recommendations</Link>
          </div>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="font-display text-3xl mb-6">Featured Movies</h2>
        {error && (
          <div className="glass rounded-xl p-8 text-center mb-6 border border-red-500/30">
            <p className="text-red-400 font-medium mb-2">Unable to load movies</p>
            <p className="text-sm text-gray-400">{error}</p>
          </div>
        )}
        {loading ? <LoadingSpinner /> : <MovieGrid movies={rest} />}
      </section>
    </div>
  );
}
