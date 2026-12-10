import { Film } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-cinema-900 border-t border-white/5 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Film className="text-accent" size={32} />
              <span className="font-display text-4xl font-bold tracking-wider">
                CINE<span className="text-accent">MATCH</span>
              </span>
            </div>
            <p className="text-xl text-gray-300 font-medium leading-relaxed mb-6 max-w-md">
              "Your next favourite movie is one recommendation away."
            </p>
            <p className="text-gray-400 text-sm">
              Personalized Movie Recommendation System · MovieLens 100K
            </p>
          </div>
          <div className="border-l border-white/10 pl-8 lg:pl-0 lg:pt-8 lg:border-t lg:border-l-0 lg:pt-0 lg:mt-0">
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-6">
              Credits
            </h4>
            <div className="flex items-start gap-3 mb-4">
              <div className="flex-shrink-0 pt-0.5">
                <span className="text-[#0088FF] font-bold text-xl tracking-tighter">TMDB</span>
              </div>
              <div>
                <p className="text-gray-300 text-sm font-medium">
                  Movie images and metadata provided by TMDB.
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  This product uses the TMDB API but is not endorsed or certified by TMDB.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            CineMatch · Personalized Movie Recommendation System · Academic Project
          </p>
          <div className="flex items-center gap-3 text-xs text-gray-600">
            <span>MovieLens 100K Dataset</span>
            <span className="w-px h-3 bg-white/20"></span>
            <span>FastAPI · React · Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
