import React, { useState } from 'react';
import { Shield, X } from 'lucide-react';

interface PasswordModalProps {
  isVisible: boolean;
  onClose: () => void;
  onSubmit: (password: string) => void;
}

const PasswordModal: React.FC<PasswordModalProps> = ({ isVisible, onClose, onSubmit }) => {
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(password);
    setPassword(''); // Clear password after submission attempt
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm fade-in">
      <div className="relative bg-[#101010] p-8 rounded-lg shadow-2xl shadow-cyan-500/20 w-full max-w-sm border border-white/10 transform transition-all duration-300 scale-100 opacity-100">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white transition-colors">
          <X size={24} />
        </button>
        <div className="text-center">
          <Shield size={48} className="mx-auto text-cyan-400 mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Admin Access Required</h2>
          <p className="text-gray-400 mb-6">Please enter the password to continue.</p>
        </div>
        <form onSubmit={handleSubmit}>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-gray-800 p-3 rounded-md text-center text-white focus:ring-2 focus:ring-cyan-500 outline-none"
            placeholder="••••••••"
            autoFocus
          />
          <button
            type="submit"
            className="w-full mt-4 bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 rounded-lg transition-colors"
          >
            Authenticate
          </button>
        </form>
      </div>
    </div>
  );
};

export default PasswordModal;
