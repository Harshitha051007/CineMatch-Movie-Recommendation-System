import MovieCard from './MovieCard';
export default function MovieGrid({ movies, scoreKey, scoreLabel }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
      {movies.map((m) => (
        <MovieCard key={m.movie_id} movie={m} score={scoreKey ? m[scoreKey] : null} scoreLabel={scoreLabel} />
      ))}
    </div>
  );
}
