import React, { useState, useEffect } from 'react';
import { Routes, Route, NavLink, useNavigate, useParams } from 'react-router-dom';
import type { Game, NewsArticle, StoreLink, NotificationPosition } from '../../types';
import { LayoutDashboard, Gamepad2, Newspaper, Bell, Power, PlusCircle, Shield, List, Edit, Trash2, ImageUp, X } from 'lucide-react';

// --- Helper Functions ---
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });
};

// --- Sub-components for Content Pages ---

const DashboardPage = () => (
    <div className="text-center py-20">
        <h2 className="text-4xl font-bold mb-4 text-cyan-300">Admin Dashboard</h2>
        <p className="text-gray-400 max-w-md mx-auto">Welcome to the control center. Use the sidebar to manage games, publish news, or send notifications to your users.</p>
    </div>
);

const AllGamesPage: React.FC<{ games: Game[], onDelete: (id: number) }> = ({ games, onDelete }) => {
    const navigate = useNavigate();
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-cyan-300">All Games</h2>
                <button onClick={() => navigate('/admin/games/new')} className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
                    <PlusCircle size={20} />
                    <span>Add New Game</span>
                </button>
            </div>
            <div className="space-y-4">
                {games.map(game => (
                    <div key={game.id} className="bg-gray-800/50 p-4 rounded-lg flex items-center justify-between hover:bg-gray-800 transition-colors">
                        <div className="flex items-center space-x-4">
                            <img src={game.thumbnailImage} alt={game.title} className="w-16 h-20 object-cover rounded-md flex-shrink-0" />
                            <div>
                                <h3 className="font-bold text-lg text-white">{game.title}</h3>
                                <p className="text-gray-400 text-sm">{game.releaseDate}</p>
                            </div>
                        </div>
                        <div className="flex space-x-2">
                            <button onClick={() => navigate(`/admin/games/edit/${game.id}`)} className="p-2 bg-blue-500/20 text-blue-300 rounded-md hover:bg-blue-500/40 transition-colors">
                                <Edit size={18} />
                            </button>
                            <button onClick={() => { if (window.confirm('Are you sure you want to delete this game?')) onDelete(game.id) }} className="p-2 bg-red-500/20 text-red-300 rounded-md hover:bg-red-500/40 transition-colors">
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const GameFormPage: React.FC<{ onSave: (game: Omit<Game, 'id'>) => void, onEdit: (id: number, game: Omit<Game, 'id'>) => void, games: Game[] }> = ({ onSave, onEdit, games }) => {
    const navigate = useNavigate();
    const { id } = useParams<{ id?: string }>();
    const gameToEdit = id ? games.find(g => g.id === Number(id)) : null;

    const [formState, setFormState] = useState({
        title: '', genre: '', releaseDate: '', rating: 5, description: '', review: '', pros: '', cons: '', storeLinks: [] as StoreLink[], isFeatured: false, isUpcoming: false,
    });
    const [heroImageFile, setHeroImageFile] = useState<{ url: string, file?: File }>({ url: 'https://picsum.photos/1920/1080?random=' + Math.floor(Math.random() * 1000) });
    const [thumbImageFile, setThumbImageFile] = useState<{ url: string, file?: File }>({ url: 'https://picsum.photos/400/500?random=' + Math.floor(Math.random() * 1000) });

    useEffect(() => {
        if (gameToEdit) {
            setFormState({
                ...gameToEdit,
                genre: gameToEdit.genre.join(', '),
                pros: gameToEdit.pros.join(', '),
                cons: gameToEdit.cons.join(', '),
            });
            setHeroImageFile({ url: gameToEdit.heroImage });
            setThumbImageFile({ url: gameToEdit.thumbnailImage });
        }
    }, [gameToEdit]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;
        setFormState(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };
    
    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>, type: 'hero' | 'thumb') => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const base64 = await fileToBase64(file);
            if (type === 'hero') setHeroImageFile({ url: base64, file });
            else setThumbImageFile({ url: base64, file });
        }
    };
    
    const handleStoreLinkChange = (index: number, field: 'store' | 'url', value: string) => {
        const newLinks = [...formState.storeLinks];
        newLinks[index][field] = value;
        setFormState(p => ({ ...p, storeLinks: newLinks }));
    };

    const addStoreLink = () => setFormState(p => ({ ...p, storeLinks: [...p.storeLinks, { store: '', url: '' }] }));
    const removeStoreLink = (index: number) => setFormState(p => ({ ...p, storeLinks: p.storeLinks.filter((_, i) => i !== index) }));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const finalGameData: Omit<Game, 'id'> = {
            ...formState,
            heroImage: heroImageFile.url,
            thumbnailImage: thumbImageFile.url,
            genre: formState.genre.split(',').map(s => s.trim()).filter(Boolean),
            pros: formState.pros.split(',').map(s => s.trim()).filter(Boolean),
            cons: formState.cons.split(',').map(s => s.trim()).filter(Boolean),
        };
        if (gameToEdit) {
            onEdit(gameToEdit.id, finalGameData);
            alert('Game updated successfully!');
        } else {
            onSave(finalGameData);
            alert('Game added successfully!');
        }
        navigate('/admin/games');
    };

    const ImageInput: React.FC<{ label: string; currentImageUrl: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; }> = ({ label, currentImageUrl, onChange }) => (
      <div className="col-span-1">
          <label className="block text-sm font-medium text-gray-400 mb-2">{label}</label>
          <div className="flex items-center space-x-4">
              <img src={currentImageUrl} className="w-32 h-20 object-cover rounded-md bg-gray-700" alt="Preview"/>
              <label className="cursor-pointer bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center space-x-2">
                  <ImageUp size={20} />
                  <span>Upload Image</span>
                  <input type="file" className="hidden" accept="image/*" onChange={onChange}/>
              </label>
          </div>
      </div>
    );

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6 text-cyan-300">{gameToEdit ? 'Edit Game' : 'Add New Game'}</h2>
            <form onSubmit={handleSubmit} className="space-y-6 text-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input name="title" value={formState.title} onChange={handleChange} placeholder="Game Title" className="bg-gray-800 p-3 rounded-md w-full focus:ring-2 focus:ring-cyan-500 outline-none" required />
                    <input name="releaseDate" value={formState.releaseDate} onChange={handleChange} placeholder="Release Date (e.g., Q4 2024)" className="bg-gray-800 p-3 rounded-md w-full focus:ring-2 focus:ring-cyan-500 outline-none" required />
                    <ImageInput label="Hero Image" currentImageUrl={heroImageFile.url} onChange={(e) => handleFileChange(e, 'hero')} />
                    <ImageInput label="Thumbnail Image" currentImageUrl={thumbImageFile.url} onChange={(e) => handleFileChange(e, 'thumb')} />
                    <textarea name="description" value={formState.description} onChange={handleChange} placeholder="Description" className="bg-gray-800 p-3 rounded-md w-full col-span-2 h-24 focus:ring-2 focus:ring-cyan-500 outline-none" required />
                    <textarea name="review" value={formState.review} onChange={handleChange} placeholder="Review / Upcoming Info" className="bg-gray-800 p-3 rounded-md w-full col-span-2 h-24 focus:ring-2 focus:ring-cyan-500 outline-none" required />
                    <input name="genre" value={formState.genre} onChange={handleChange} placeholder="Genres (comma-separated)" className="bg-gray-800 p-3 rounded-md w-full focus:ring-2 focus:ring-cyan-500 outline-none" />
                    <div className="flex items-center space-x-4">
                      <label htmlFor="rating" className="text-gray-400">Rating:</label>
                      <input type="range" id="rating" name="rating" min="0" max="10" step="0.1" value={formState.rating} onChange={e => setFormState(p => ({ ...p, rating: parseFloat(e.target.value) }))} className="w-full" />
                      <span className="font-bold text-cyan-400">{formState.rating.toFixed(1)}</span>
                    </div>
                    <textarea name="pros" value={formState.pros} onChange={handleChange} placeholder="Pros (comma-separated)" className="bg-gray-800 p-3 rounded-md w-full h-24 focus:ring-2 focus:ring-cyan-500 outline-none" />
                    <textarea name="cons" value={formState.cons} onChange={handleChange} placeholder="Cons (comma-separated)" className="bg-gray-800 p-3 rounded-md w-full h-24 focus:ring-2 focus:ring-cyan-500 outline-none" />
                </div>

                <div className="col-span-2">
                    <h3 className="text-xl font-bold mb-3 text-cyan-300">Store Links</h3>
                    {formState.storeLinks.map((link, index) => (
                        <div key={index} className="flex items-center space-x-2 mb-2">
                            <input value={link.store} onChange={e => handleStoreLinkChange(index, 'store', e.target.value)} placeholder="Store Name (e.g., Steam)" className="bg-gray-800 p-2 rounded-md w-1/3 focus:ring-2 focus:ring-cyan-500 outline-none"/>
                            <input value={link.url} onChange={e => handleStoreLinkChange(index, 'url', e.target.value)} placeholder="URL" className="bg-gray-800 p-2 rounded-md flex-grow focus:ring-2 focus:ring-cyan-500 outline-none"/>
                            <button type="button" onClick={() => removeStoreLink(index)} className="p-2 bg-red-500/20 text-red-300 rounded-md hover:bg-red-500/40"><Trash2 size={18} /></button>
                        </div>
                    ))}
                    <button type="button" onClick={addStoreLink} className="text-cyan-400 hover:text-cyan-200 font-semibold">+ Add Store Link</button>
                </div>
                
                 <div className="col-span-2 flex items-center space-x-8">
                    <label className="flex items-center space-x-2 cursor-pointer"><input type="checkbox" name="isFeatured" checked={formState.isFeatured} onChange={handleChange} className="form-checkbox h-5 w-5 bg-gray-800 border-gray-600 text-cyan-500 focus:ring-cyan-600 rounded" /><span>Is Featured?</span></label>
                    <label className="flex items-center space-x-2 cursor-pointer"><input type="checkbox" name="isUpcoming" checked={formState.isUpcoming} onChange={handleChange} className="form-checkbox h-5 w-5 bg-gray-800 border-gray-600 text-cyan-500 focus:ring-cyan-600 rounded" /><span>Is Upcoming?</span></label>
                </div>

                <div className="flex justify-end space-x-4 pt-4 border-t border-white/10">
                    <button type="button" onClick={() => navigate('/admin/games')} className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded-lg transition-colors">Cancel</button>
                    <button type="submit" className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"><PlusCircle size={20} /><span>{gameToEdit ? 'Update Game' : 'Add Game'}</span></button>
                </div>
            </form>
        </div>
    );
};

const NewsPage: React.FC<{ onAddNews: (news: Omit<NewsArticle, 'id'>) => void }> = ({ onAddNews }) => {
    // ... NewsForm logic can be placed here ...
    return <div>News Management Page</div>;
};

const NotificationsPage: React.FC<{ onSendNotification: (message: string) => void, onSetPosition: (p: NotificationPosition) => void, currentPosition: NotificationPosition }> = ({ onSendNotification, onSetPosition, currentPosition }) => {
    const [message, setMessage] = useState('');
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim()) return;
        onSendNotification(message);
        setMessage('');
        alert('Notification sent!');
    };

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6 text-cyan-300">Send Notification</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Notification message..." className="bg-gray-800 p-3 rounded-md w-full h-32 focus:ring-2 focus:ring-cyan-500 outline-none" required />
                
                <div>
                    <h3 className="text-xl font-bold mb-3 text-cyan-300">Notification Position</h3>
                    <div className="flex space-x-6">
                        <label className="flex items-center space-x-2 cursor-pointer">
                            <input type="radio" name="position" value="corner" checked={currentPosition === 'corner'} onChange={() => onSetPosition('corner')} className="form-radio h-5 w-5 bg-gray-800 border-gray-600 text-cyan-500 focus:ring-cyan-600" />
                            <span>Corner</span>
                        </label>
                         <label className="flex items-center space-x-2 cursor-pointer">
                            <input type="radio" name="position" value="center" checked={currentPosition === 'center'} onChange={() => onSetPosition('center')} className="form-radio h-5 w-5 bg-gray-800 border-gray-600 text-cyan-500 focus:ring-cyan-600" />
                            <span>Center</span>
                        </label>
                    </div>
                </div>

                <button type="submit" className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center space-x-2">
                    <Bell size={20} />
                    <span>Send Notification</span>
                </button>
            </form>
        </div>
    );
};


// --- Main Admin Panel Layout ---

interface AdminPanelProps {
  allGames: Game[];
  onAddGame: (game: Omit<Game, 'id'>) => void;
  onEditGame: (id: number, game: Omit<Game, 'id'>) => void;
  onDeleteGame: (id: number) => void;
  onAddNews: (news: Omit<NewsArticle, 'id'>) => void;
  onSendNotification: (message: string) => void;
  onSetNotificationPosition: (position: NotificationPosition) => void;
  currentPosition: NotificationPosition;
  onExit: () => void;
}

const SidebarItem: React.FC<{ icon: React.ReactNode; label: string; to: string; }> = ({ icon, label, to }) => {
    const activeClass = 'bg-cyan-500/20 text-cyan-300';
    const inactiveClass = 'hover:bg-white/10 text-gray-300';
    return (
        <NavLink to={to} end className={({ isActive }) => `flex items-center space-x-3 w-full text-left p-3 rounded-lg transition-colors ${isActive ? activeClass : inactiveClass}`}>
            {icon}
            <span>{label}</span>
        </NavLink>
    );
};


const AdminPanel: React.FC<AdminPanelProps> = (props) => {
    return (
        <div className="fixed inset-0 bg-[#0c0c0c] text-white flex fade-in z-[100]">
            <aside className="w-64 bg-black/30 p-6 flex flex-col border-r border-white/10">
                <div className="flex items-center space-x-2 mb-10">
                    <Shield size={28} className="text-cyan-400" />
                    <h1 className="text-2xl font-bold text-white tracking-wider">Admin</h1>
                </div>

                <nav className="flex flex-col space-y-2">
                    <SidebarItem icon={<LayoutDashboard size={20} />} label="Dashboard" to="/admin" />
                    <SidebarItem icon={<List size={20} />} label="Manage Games" to="/admin/games" />
                    <SidebarItem icon={<Newspaper size={20} />} label="Manage News" to="/admin/news" />
                    <SidebarItem icon={<Bell size={20} />} label="Notifications" to="/admin/notifications" />
                </nav>

                <button onClick={props.onExit} className="mt-auto flex items-center space-x-2 w-full text-left p-3 rounded-lg hover:bg-red-500/20 text-red-400 transition-colors">
                    <Power size={20} />
                    <span>Exit Admin View</span>
                </button>
            </aside>

            <main className="flex-1 p-10 overflow-y-auto scrollbar-hide">
                <Routes>
                    <Route path="/" element={<DashboardPage />} />
                    <Route path="/games" element={<AllGamesPage games={props.allGames} onDelete={props.onDeleteGame} />} />
                    <Route path="/games/new" element={<GameFormPage onSave={props.onAddGame} onEdit={props.onEditGame} games={props.allGames} />} />
                    <Route path="/games/edit/:id" element={<GameFormPage onSave={props.onAddGame} onEdit={props.onEditGame} games={props.allGames} />} />
                    <Route path="/news" element={<NewsPage onAddNews={props.onAddNews} />} />
                    <Route path="/notifications" element={<NotificationsPage onSendNotification={props.onSendNotification} onSetPosition={props.onSetNotificationPosition} currentPosition={props.currentPosition} />} />
                </Routes>
            </main>
        </div>
    );
};

export default AdminPanel;