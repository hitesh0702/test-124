import React from 'react';
import { Link } from 'react-router-dom';
import type { Game } from '../types';
import { Gamepad2, Plus } from 'lucide-react';

interface HeroProps {
  game: Game;
}

const Hero: React.FC<HeroProps> = ({ game }) => {
  return (
    <div className="relative h-[80vh] min-h-[500px] max-h-[800px] w-full flex items-end text-white fade-in">
      <div className="absolute inset-0">
        <img src={game.heroImage} alt={game.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-12 z-10">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight text-shadow-lg">
            {game.title}
          </h1>
          <div className="flex items-center space-x-4 my-4">
            {game.genre.map((g) => (
              <span key={g} className="px-3 py-1 text-sm bg-white/10 rounded-full backdrop-blur-sm">
                {g}
              </span>
            ))}
          </div>
          <p className="mt-4 text-lg text-gray-300 leading-relaxed max-w-xl text-shadow">
            {game.description}
          </p>
          <div className="mt-8 flex items-center space-x-4">
            <Link
              to={`/game/${game.id}`}
              className="flex items-center justify-center space-x-2 bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-8 py-3 rounded-full text-lg transition-all transform hover:scale-105"
            >
              <Gamepad2 size={24} />
              <span>View Details</span>
            </Link>
            <button className="flex items-center justify-center bg-white/10 hover:bg-white/20 text-white font-bold p-3 rounded-full transition-all transform hover:scale-105 backdrop-blur-sm">
              <Plus size={24} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;