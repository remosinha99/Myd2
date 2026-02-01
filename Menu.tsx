import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, Home, Bookmark, History, 
  PenTool, Info, Share2, Star, Sparkles, BookA
} from 'lucide-react';
import { TabType } from '../types';

interface MenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: TabType) => void;
  activeTab: TabType;
}

export const Menu: React.FC<MenuProps> = ({ isOpen, onClose, onNavigate, activeTab }) => {

  const handleItemClick = (id: string) => {
    // Prevent navigation for upcoming features
    if (id === 'upcoming') {
       return;
    }
    
    // Handle specific actions
    if (id === 'share') {
      if (navigator.share) {
        navigator.share({
          title: 'BPMD Dictionary',
          text: 'Check out this amazing Bishnupriya Manipuri Dictionary app!',
          url: window.location.href,
        }).catch(console.error);
      } else {
        alert("Share feature not supported on this browser.");
      }
      onClose();
      return;
    }
    
    if (id === 'rate') {
      // Placeholder for rating logic
      onClose();
      return;
    }

    // Navigation
    if (['dictionary', 'saved', 'about', 'ai-tutor', 'grammar'].includes(id)) {
      onNavigate(id as TabType);
      onClose();
    }
  };

  const menuItems = [
    { icon: <Home className="w-5 h-5" />, label: 'Home', id: 'dictionary' },
    { icon: <Sparkles className="w-5 h-5" />, label: 'AI Tutor', id: 'ai-tutor', badge: 'New' },
    { icon: <BookA className="w-5 h-5" />, label: 'Grammar & Rules', id: 'grammar', badge: 'New' },
    { icon: <Bookmark className="w-5 h-5" />, label: 'Saved Word', id: 'saved' },
    { icon: <History className="w-5 h-5" />, label: 'Search History', id: 'history', badge: 'Soon' },
    { icon: <PenTool className="w-5 h-5" />, label: 'Contribute Word', id: 'upcoming', badge: 'Upcoming' },
  ];
  
  const bottomItems = [
    { icon: <Star className="w-5 h-5" />, label: 'Rate Us', id: 'rate' },
    { icon: <Share2 className="w-5 h-5" />, label: 'Invite Friends', id: 'share' },
    { icon: <Info className="w-5 h-5" />, label: 'About Us', id: 'about' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 h-full w-[85%] max-w-[320px] bg-white text-gray-800 z-[70] overflow-y-auto rounded-r-3xl shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-br from-blue-400 to-blue-600 p-6 pt-12 pb-8 rounded-tr-3xl relative">
               <button 
                  onClick={onClose} 
                  className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors"
                >
                  <X className="w-5 h-5" />
               </button>
               
               <div className="flex flex-col gap-1">
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white mb-3 shadow-inner border border-white/20">
                      <span className="font-serif font-bold text-2xl">BP</span>
                  </div>
                  <h2 className="text-2xl font-bold text-white font-heading tracking-tight">BPMD Dictionary</h2>
                  <p className="text-blue-100 text-sm font-medium">Your personal companion</p>
               </div>
            </div>

            {/* Content */}
            <div className="px-4 py-6 flex-1">
              <div className="space-y-2">
                {menuItems.map((item) => {
                  const isActive = activeTab === item.id;
                  
                  return (
                    <button
                      key={item.label}
                      onClick={() => handleItemClick(item.id)}
                      disabled={item.id === 'upcoming'} 
                      className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                         isActive 
                           ? 'bg-blue-50 text-blue-600 border border-blue-100' 
                           : 'text-gray-700 hover:bg-gray-50'
                      } ${item.id === 'upcoming' ? 'opacity-70 cursor-default' : ''}`}
                    >
                      <div className="flex items-center gap-4">
                        <span className={`${isActive ? 'text-blue-600' : 'text-gray-500'}`}>
                          {item.icon}
                        </span>
                        <span>{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide ${
                            item.badge === 'New' ? 'bg-cyan-100 text-cyan-700' : 'bg-gray-100 text-gray-500'
                        }`}>
                            {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="my-6 border-t border-gray-100"></div>

              <div className="space-y-2">
                 {bottomItems.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => handleItemClick(item.id)}
                      className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all duration-200"
                    >
                        <span className="text-gray-500">{item.icon}</span>
                        <span>{item.label}</span>
                    </button>
                 ))}
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 text-center">
              <p className="text-xs text-gray-300 font-medium">Version 2.2.0</p>
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};