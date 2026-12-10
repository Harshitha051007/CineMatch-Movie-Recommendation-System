import { Link, useLocation } from 'react-router-dom';
import cineMatchLogo from "../assets/cinematch-logo.svg";

const links = [
  { to: '/', label: 'Home' },
  { to: '/discover', label: 'Discover' },
  { to: '/recommendations', label: 'For You' },
  { to: '/compare', label: 'Compare' },
];

export default function Navbar() {
  const loc = useLocation();
  return (
    <nav className="sticky top-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img
            src={cineMatchLogo}
            alt="CineMatch"
            width={32}
            height={32}
            className="fill-current text-accent"
          />
          <span className="font-display text-2xl tracking-wider">CINE<span className="text-accent">MATCH</span></span>
        </Link>
        <div className="flex gap-1">
          {links.map(({ to, label }) => (
            <Link key={to} to={to} className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm transition ${loc.pathname === to ? 'bg-accent text-white' : 'text-gray-300 hover:text-white hover:bg-white/5'}`}>
              <span>{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
