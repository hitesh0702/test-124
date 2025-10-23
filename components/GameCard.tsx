import React from 'react';
import { Link } from 'react-router-dom';
import type { Game } from '../types';

interface GameCardProps {
  game: Game;
}

const GameCard: React.FC<GameCardProps> = ({ game }) => {
  return (
    <Link to={`/game/${game.id}`} className="block group relative rounded-lg overflow-hidden shadow-lg transition-all duration-300 ease-in-out transform hover:-translate-y-2 hover:shadow-cyan-500/30">
      <img src={game.thumbnailImage} alt={game.title} className="w-full h-full object-cover aspect-square" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <div className="absolute bottom-0 left-0 p-4 w-full transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 opacity-0 group-hover:opacity-100">
        <h3 className="font-bold text-white text-lg leading-tight">{game.title}</h3>
        <p className="text-gray-300 text-sm">{game.genre[0]}</p>
      </div>
    </Link>
  );
};

export default GameCard;