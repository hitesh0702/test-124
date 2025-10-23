import React, { useEffect } from 'react';
import { Bell, X } from 'lucide-react';
import type { NotificationPosition } from '../types';

interface ToastProps {
  message: string;
  onClose: () => void;
  position?: NotificationPosition;
}

const Toast: React.FC<ToastProps> = ({ message, onClose, position = 'corner' }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const positionClasses = {
    corner: 'bottom-5 right-5',
    center: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'
  };

  return (
    <div className={`fixed z-[100] w-full max-w-sm p-4 bg-cyan-500/90 backdrop-blur-md text-black rounded-lg shadow-2xl flex items-start space-x-3 fade-in ${positionClasses[position]}`}>
      <div className="flex-shrink-0">
        <Bell size={24} className="text-black/70"/>
      </div>
      <div className="flex-grow">
        <p className="font-bold">Notification</p>
        <p className="text-sm">{message}</p>
      </div>
      <button onClick={onClose} className="p-1 -m-1 rounded-full hover:bg-black/20">
        <X size={20} />
      </button>
    </div>
  );
};

export default Toast;