export default function SearchBar({ value, onChange, placeholder = 'Search movies...' }) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-5 py-3 rounded-full bg-white/5 border border-white/10 focus:border-accent outline-none text-white placeholder-gray-500"
    />
  );
}
