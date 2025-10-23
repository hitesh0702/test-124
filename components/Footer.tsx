import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Twitch, Youtube, Instagram, QrCode } from 'lucide-react';

const SocialIcon: React.FC<{ children: React.ReactNode, href: string }> = ({ children, href }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-cyan-500/20 hover:text-cyan-300 transition-all">
        {children}
    </a>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-black/30 mt-16 border-t border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
                <h3 className="text-lg font-semibold text-cyan-400">Join the Conversation</h3>
                <div className="flex items-center space-x-3 mt-4">
                   <SocialIcon href="#"><Twitter size={20} /></SocialIcon>
                   <SocialIcon href="#"><Twitch size={20} /></SocialIcon>
                   <SocialIcon href="#"><Youtube size={20} /></SocialIcon>
                   <SocialIcon href="#"><Instagram size={20} /></SocialIcon>
                </div>
                 <div className="mt-6 flex items-center space-x-3 p-3 bg-white/5 rounded-lg max-w-xs">
                    <QrCode size={48} className="text-cyan-400 flex-shrink-0" />
                    <div>
                        <p className="font-bold">Get the App</p>
                        <p className="text-sm text-gray-400">Scan to download on mobile.</p>
                    </div>
                 </div>
            </div>
            <div className="col-span-1">
                 <h3 className="text-lg font-semibold text-gray-200">Links</h3>
                 <ul className="mt-4 space-y-2">
                    <li><Link to="/support" className="text-gray-400 hover:text-cyan-300">Support</Link></li>
                    <li><Link to="/contact" className="text-gray-400 hover:text-cyan-300">Contact Us</Link></li>
                    <li><Link to="/privacy" className="text-gray-400 hover:text-cyan-300">Privacy Policy</Link></li>
                    <li><Link to="/terms" className="text-gray-400 hover:text-cyan-300">Terms of Service</Link></li>
                 </ul>
            </div>
             <div className="col-span-1">
                 <h3 className="text-lg font-semibold text-gray-200">Content</h3>
                 <ul className="mt-4 space-y-2">
                    <li><Link to="/games" className="text-gray-400 hover:text-cyan-300">All Games</Link></li>
                    <li><Link to="/reviews" className="text-gray-400 hover:text-cyan-300">Reviews</Link></li>
                    <li><Link to="/news" className="text-gray-400 hover:text-cyan-300">News</Link></li>
                    <li><Link to="/upcoming" className="text-gray-400 hover:text-cyan-300">Upcoming</Link></li>
                 </ul>
            </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-gray-500">
            <p>&copy; {new Date().getFullYear()} Cloud Nerdz. All rights reserved. All trademarks are property of their respective owners.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;