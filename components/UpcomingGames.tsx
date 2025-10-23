import React from 'react';
import { Link } from 'react-router-dom';
import type { Game } from '../types';

interface UpcomingGamesProps {
  games: Game[];
}

const UpcomingGames: React.FC<UpcomingGamesProps> = ({ games }) => {
  if (games.length === 0) return null;

  return (
    <>
      <h2 className="text-3xl font-bold mb-6 text-cyan-300 tracking-wider uppercase">Coming Soon</h2>
      <div className="space-y-6">
        {games.map(game => (
          <Link
            key={game.id}
            to={`/game/${game.id}`}
            className="group flex flex-col md:flex-row items-center bg-black/20 hover:bg-black/40 p-4 rounded-lg cursor-pointer transition-all duration-300 ease-in-out"
          >
            <div className="flex-shrink-0 w-full md:w-64 lg:w-80 h-48 md:h-auto rounded-md overflow-hidden">
              <img 
                src={game.thumbnailImage.replace('400/500', '800/450')}
                alt={game.title} 
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
              />
            </div>
            <div className="p-4 md:pl-6 flex-grow">
              <p className="text-sm text-cyan-400 font-semibold">{game.releaseDate}</p>
              <h3 className="text-2xl lg:text-3xl font-bold mt-1 group-hover:text-cyan-300 transition-colors">{game.title}</h3>
              <p className="text-gray-400 mt-2 text-base lg:text-lg">{game.review}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {game.genre.map(g => (
                  <span key={g} className="px-3 py-1 text-xs bg-white/10 rounded-full">{g}</span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
};

export default UpcomingGames;