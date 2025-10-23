import React from 'react';
import type { Game, StoreLink } from '../types';
// FIX: Removed 'Steam' as it does not exist in 'lucide-react' and was not used. Also removed unused 'Download' icon.
import { CheckCircle, XCircle, Gamepad, Star } from 'lucide-react';

interface GameDetailProps {
  game: Game;
}

const StoreIcon: React.FC<{ storeName: string }> = ({ storeName }) => {
    const lowerCaseStore = storeName.toLowerCase();
    if (lowerCaseStore.includes('steam')) {
      return <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2zm3.882 13.918c.238.19.407.44.407.724v.002c0 .548-.44 1.002-1.025 1.002-.45 0-.82-.276-.967-.687l-1.57-4.322-3.13 1.815c.01.03.016.06.016.093 0 .548-.44 1.002-1.024 1.002-.586 0-1.025-.454-1.025-1.002s.44-1.002 1.025-1.002c.264 0 .5.103.678.27l3.2-1.855-1.205-3.32a.985.985 0 0 1-.74-.925c0-.548.44-1.002 1.025-1.002.585 0 1.024.454 1.024 1.002 0 .34-.17.64-.428.82l1.24 3.414 3.033-1.758a.986.986 0 0 1 .84-.093c.585.22 1.024.71 1.024 1.258 0 .42-.206.8-.52 1.024l-3.23 1.87zM8.25 11.25c.414 0 .75-.336.75-.75s-.336-.75-.75-.75-.75.336-.75.75.336.75.75.75zm5.72 4.45c.414 0 .75-.336.75-.75s-.336-.75-.75-.75-.75.336-.75.75.336.75.75.75z"/></svg>;
    }
    if (lowerCaseStore.includes('epic')) {
       return <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M18.15 12c0-3.37-2.73-6.1-6.1-6.1S6 8.63 6 12s2.73 6.1 6.1 6.1 6.05-2.73 6.05-6.1zm-8.8 0c0-1.49 1.21-2.7 2.7-2.7s2.7 1.21 2.7 2.7-1.21 2.7-2.7 2.7-2.7-1.21-2.7-2.7zm15.65 0c0 6.09-4.72 11.24-10.78 12V0C19.08.76 24 5.91 24 12z"/></svg>;
    }
    if (lowerCaseStore.includes('gog')) {
       return <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-4-4h8v-2h-6v-2h6V8H8v2h4v2H8v4z"/></svg>;
    }
    return <Gamepad size={20} />;
}

const GameDetail: React.FC<GameDetailProps> = ({ game }) => {
  return (
    <div className="w-full">
      <div className="relative h-64 md:h-96 w-full">
        <img src={game.heroImage} alt={game.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-0 md:p-4 relative -mt-24">
          <div className="flex flex-col md:flex-row md:items-end md:space-x-8">
              <div className="flex-shrink-0 w-40 h-auto md:w-52 rounded-lg overflow-hidden shadow-2xl border-2 border-black/50">
                  <img src={game.thumbnailImage} alt={`${game.title} thumbnail`} className="w-full h-full object-cover" />
              </div>
              <div className="pt-4">
                  <h1 className="text-4xl md:text-5xl font-bold mt-4 md:mt-0">{game.title}</h1>
                  <div className="flex items-center space-x-4 mt-2 text-gray-400">
                      <span>{game.releaseDate}</span>
                      <div className="flex items-center space-x-2">
                        {game.genre.map(g => <span key={g} className="text-sm px-2 py-0.5 bg-white/10 rounded">{g}</span>)}
                      </div>
                  </div>
              </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-cyan-300 mb-3">About</h2>
              <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{game.description}</p>
              
              <h2 className="text-2xl font-bold text-cyan-300 mt-6 mb-3">Review</h2>
              <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{game.review}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div>
                      <h3 className="text-xl font-semibold text-green-400 mb-2">Pros</h3>
                      <ul className="space-y-2">
                          {game.pros.map((pro, i) => (
                              <li key={i} className="flex items-start">
                                  <CheckCircle size={18} className="text-green-400 mt-1 mr-2 flex-shrink-0"/>
                                  <span className="text-gray-300">{pro}</span>
                              </li>
                          ))}
                      </ul>
                  </div>
                  <div>
                      <h3 className="text-xl font-semibold text-red-400 mb-2">Cons</h3>
                      <ul className="space-y-2">
                          {game.cons.map((con, i) => (
                              <li key={i} className="flex items-start">
                                  <XCircle size={18} className="text-red-400 mt-1 mr-2 flex-shrink-0"/>
                                  <span className="text-gray-300">{con}</span>
                              </li>
                          ))}
                      </ul>
                  </div>
              </div>
            </div>
            
            <div className="lg:col-span-1">
               <div className="bg-black/20 p-6 rounded-lg sticky top-24">
                  <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold">Rating</h3>
                      <div className="text-4xl font-bold text-cyan-400 flex items-center space-x-1">
                          <Star className="text-yellow-400" size={32} />
                          <span>{game.rating > 0 ? game.rating.toFixed(1) : 'N/A'}</span>
                      </div>
                  </div>
                  {game.rating > 0 && (
                    <div className="w-full bg-gray-700 rounded-full h-2.5">
                        <div className="bg-cyan-400 h-2.5 rounded-full" style={{ width: `${game.rating * 10}%` }}></div>
                    </div>
                  )}

                  <h3 className="text-xl font-bold mt-8 mb-4">Where to Buy</h3>
                  <div className="space-y-3">
                     {game.storeLinks.map(link => (
                       <a href={link.url} key={link.store} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 w-full p-3 bg-gray-800/50 hover:bg-cyan-500/20 rounded-lg transition-colors">
                          <StoreIcon storeName={link.store} />
                          <span className="font-semibold">{link.store}</span>
                       </a>
                     ))}
                     {game.storeLinks.length === 0 && <p className="text-gray-400">Not yet available for purchase.</p>}
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameDetail;
