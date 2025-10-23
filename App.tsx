import React, { useState, useEffect } from 'react';
import { Routes, Route, useParams, useNavigate, Navigate, useLocation, Outlet } from 'react-router-dom';
import type { Game, NewsArticle, NotificationPosition } from './types';
import { games } from './data/games';
import Header from './components/Header';
import Hero from './components/Hero';
import GameCard from './components/GameCard';
import GameDetail from './components/GameDetail';
import UpcomingGames from './components/UpcomingGames';
import Footer from './components/Footer';
import AdminPanel from './components/admin/AdminPanel';
import NewsSection from './components/NewsSection';
import Toast from './components/Toast';
import PasswordModal from './components/PasswordModal';

// --- Page Level Components ---

const HomePage: React.FC<{
  games: Game[],
  news: NewsArticle[],
}> = ({ games, news }) => {
  const featuredGame = games.find(g => g.isFeatured) || games[0];
  const newGames = games.filter(g => !g.isUpcoming && !g.isFeatured);
  const upcomingGames = games.filter(g => g.isUpcoming);

  return (
    <>
      {featuredGame && <Hero game={featuredGame} />}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <section className="fade-in" style={{ animationDelay: '200ms' }}>
          <h2 className="text-3xl font-bold mb-6 text-cyan-300 tracking-wider uppercase">New & Trending</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {newGames.map(game => <GameCard key={game.id} game={game} />)}
          </div>
        </section>

        <section className="mt-16 fade-in" style={{ animationDelay: '400ms' }}>
           <UpcomingGames games={upcomingGames} />
        </section>

        <section className="mt-16">
          <NewsSection articles={news} />
        </section>
      </div>
    </>
  );
};

const GamePage: React.FC<{ games: Game[] }> = ({ games }) => {
  const { id } = useParams<{ id: string }>();
  const game = games.find(g => g.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!game) {
    return <div className="text-center py-20">Game not found.</div>;
  }
  return <GameDetail game={game} />;
};

// --- Layout Component ---
const MainLayout: React.FC<{
  onAdminLoginRequest: () => void;
  onSearch: (query: string) => void;
  searchQuery: string;
}> = ({ onAdminLoginRequest, onSearch, searchQuery }) => {
  return (
    <div className="bg-black/50 min-h-screen font-sans">
      <Header onAdminLoginRequest={onAdminLoginRequest} onSearch={onSearch} searchQuery={searchQuery} />
      <main className="pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};


const App: React.FC = () => {
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isPasswordPromptVisible, setIsPasswordPromptVisible] = useState(false);
  const [allGames, setAllGames] = useState<Game[]>(games);
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>([]);
  const [notification, setNotification] = useState<{ message: string; position: NotificationPosition } | null>(null);
  const [notificationPosition, setNotificationPosition] = useState<NotificationPosition>('corner');
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleAdminLoginRequest = () => setIsPasswordPromptVisible(true);

  const handlePasswordSubmit = (password: string) => {
    if (password === 'admin') {
      setIsAdminAuthenticated(true);
      setIsPasswordPromptVisible(false);
      navigate('/admin');
    } else {
      alert("Incorrect password.");
    }
  };
  
  const handleExitAdmin = () => {
    setIsAdminAuthenticated(false);
    navigate('/');
  }

  useEffect(() => {
    const isModalOpen = isPasswordPromptVisible || (location.pathname.startsWith('/admin') && isAdminAuthenticated);
    document.body.style.overflow = isModalOpen ? 'hidden' : 'auto';
  }, [isPasswordPromptVisible, location.pathname, isAdminAuthenticated]);
  
  // Admin handlers
  const handleAddGame = (newGameData: Omit<Game, 'id'>) => {
    const newGame: Game = {
      id: Date.now(), // Use timestamp for more unique ID
      ...newGameData,
    };
    setAllGames(prev => [newGame, ...prev]);
  };

  const handleEditGame = (gameId: number, updatedGameData: Omit<Game, 'id'>) => {
    setAllGames(prev => prev.map(game => 
      game.id === gameId ? { id: game.id, ...updatedGameData } : game
    ));
  };

  const handleDeleteGame = (gameId: number) => {
    setAllGames(prev => prev.filter(game => game.id !== gameId));
  };

  const handleAddNews = (newNewsData: Omit<NewsArticle, 'id'>) => {
    const newArticle: NewsArticle = {
      id: Date.now(),
      ...newNewsData,
    };
    setNewsArticles(prev => [newArticle, ...prev]);
  };

  const handleSendNotification = (message: string) => {
    setNotification({ message, position: notificationPosition });
  };

  const filteredGames = allGames.filter(game =>
    game.title.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  return (
    <>
      <Routes>
        <Route 
          path="/admin/*" 
          element={
            isAdminAuthenticated ? (
              <AdminPanel
                allGames={allGames}
                onAddGame={handleAddGame}
                onEditGame={handleEditGame}
                onDeleteGame={handleDeleteGame}
                onAddNews={handleAddNews}
                onSendNotification={handleSendNotification}
                onSetNotificationPosition={setNotificationPosition}
                currentPosition={notificationPosition}
                onExit={handleExitAdmin}
              />
            ) : <Navigate to="/" />
          } 
        />
        
        <Route 
          path="/"
          element={
            <MainLayout 
              onAdminLoginRequest={handleAdminLoginRequest} 
              onSearch={setSearchQuery} 
              searchQuery={searchQuery} 
            />
          }
        >
          <Route index element={<HomePage games={filteredGames} news={newsArticles} />} />
          <Route path="game/:id" element={<GamePage games={allGames} />} />
          {/* Add routes for discover, reviews, etc. here */}
          <Route path="*" element={<div className="text-center py-20">Page Not Found</div>} />
        </Route>
      </Routes>
      
      {notification && <Toast message={notification.message} position={notification.position} onClose={() => setNotification(null)} />}
      <PasswordModal 
        isVisible={isPasswordPromptVisible}
        onClose={() => setIsPasswordPromptVisible(false)}
        onSubmit={handlePasswordSubmit}
      />
    </>
  );
};

export default App;