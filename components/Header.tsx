import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Search, UserCircle, Menu, X, Shield } from 'lucide-react';

const Logo: React.FC = () => (
    <Link to="/" className="flex items-center space-x-2">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-cyan-400">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="currentColor"/>
            <path d="M12 4c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" fill="currentColor" fillOpacity="0.6"/>
            <path d="M7 14c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm0 4c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" fill="currentColor" fillOpacity="0.6"/>
            <path d="M17 14c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm0 4c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" fill="currentColor" fillOpacity="0.6"/>
        </svg>
        <h1 className="text-2xl font-bold text-white tracking-wider">
            Cloud<span className="text-cyan-400">Nerdz</span>
        </h1>
    </Link>
);

const NavItem: React.FC<{ to: string, children: React.ReactNode }> = ({ to, children }) => {
    const activeClass = "text-white border-b-2 border-cyan-400";
    const inactiveClass = "text-gray-300 hover:text-white transition-colors";
    return (
        <NavLink to={to} className={({ isActive }) => (isActive ? activeClass : inactiveClass)}>
            {children}
        </NavLink>
    );
};


interface HeaderProps {
    onAdminLoginRequest: () => void;
    onSearch: (query: string) => void;
    searchQuery: string;
}

const Header: React.FC<HeaderProps> = ({ onAdminLoginRequest, onSearch, searchQuery }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchVisible, setIsSearchVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-md' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {!isSearchVisible && <Logo />}
          
          <nav className={`hidden md:flex items-center space-x-8 ${isSearchVisible ? 'flex-grow' : ''}`}>
            {isSearchVisible ? (
                 <div className="w-full flex items-center">
                    <Search size={20} className="text-gray-400 mr-3" />
                    <input
                        type="text"
                        placeholder="Search for games..."
                        value={searchQuery}
                        onChange={(e) => onSearch(e.target.value)}
                        className="bg-transparent text-white w-full py-2 focus:outline-none"
                        autoFocus
                    />
                 </div>
            ) : (
                <>
                    <NavItem to="/discover">Discover</NavItem>
                    <NavItem to="/reviews">Reviews</NavItem>
                    <NavItem to="/upcoming">Upcoming</NavItem>
                    <NavItem to="/news">News</NavItem>
                </>
            )}
          </nav>

          <div className="flex items-center space-x-2">
            <button onClick={() => setIsSearchVisible(!isSearchVisible)} className="text-gray-300 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10">
              {isSearchVisible ? <X size={20} /> : <Search size={20} />}
            </button>
            <button onClick={onAdminLoginRequest} className="text-gray-300 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10">
              <Shield size={20} />
            </button>
            <button className="hidden sm:flex items-center space-x-2 bg-cyan-500/20 text-cyan-300 px-4 py-2 rounded-full hover:bg-cyan-500/40 transition-all">
              <UserCircle size={20} />
              <span>Sign In</span>
            </button>
            <button className="md:hidden text-gray-300 hover:text-white transition-colors p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
       {/* Mobile Menu */}
       <div className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'} bg-black/90 backdrop-blur-lg`}>
          <nav className="flex flex-col items-center space-y-4 py-4">
            <NavItem to="/discover">Discover</NavItem>
            <NavItem to="/reviews">Reviews</NavItem>
            <NavItem to="/upcoming">Upcoming</NavItem>
            <NavItem to="/news">News</NavItem>
            <button className="flex sm:hidden items-center space-x-2 bg-cyan-500/20 text-cyan-300 px-4 py-2 rounded-full hover:bg-cyan-500/40 transition-all w-1/2 justify-center mt-2">
              <UserCircle size={20} />
              <span>Sign In</span>
            </button>
          </nav>
        </div>
    </header>
  );
};

export default Header;