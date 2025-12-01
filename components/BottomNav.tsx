import React, { useState, useEffect } from 'react';
import { Home, Heart, Calendar, Image as ImageIcon, MessageCircle } from 'lucide-react';

interface BottomNavProps {
  activeSection: string;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeSection }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: <Home size={20} /> },
    { id: 'couple', label: 'Couple', icon: <Heart size={20} /> },
    { id: 'event', label: 'Event', icon: <Calendar size={20} /> },
    { id: 'gallery', label: 'Gallery', icon: <ImageIcon size={20} /> },
    { id: 'rsvp', label: 'RSVP', icon: <MessageCircle size={20} /> },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 pt-2 flex justify-center w-full pointer-events-none">
      <nav className="bg-white/90 backdrop-blur-md shadow-xl rounded-2xl px-6 py-3 pointer-events-auto border border-white/20 max-w-md w-full">
        <ul className="flex justify-between items-center w-full">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={`flex flex-col items-center space-y-1 transition-all duration-300 ${
                    isActive 
                      ? 'text-wedding-olive -translate-y-2' 
                      : 'text-gray-400 hover:text-wedding-olive'
                  }`}
                >
                  <div className={`p-2 rounded-full transition-all duration-300 ${isActive ? 'bg-wedding-cream shadow-sm' : ''}`}>
                    {item.icon}
                  </div>
                  <span className={`text-[10px] font-sans font-medium uppercase tracking-wider transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0 hidden'}`}>
                    {item.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};

export default BottomNav;