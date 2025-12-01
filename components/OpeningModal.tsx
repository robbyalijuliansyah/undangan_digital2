import React from 'react';
import { MailOpen } from 'lucide-react';

interface OpeningModalProps {
  onOpen: () => void;
  names: string;
}

const OpeningModal: React.FC<OpeningModalProps> = ({ onOpen, names }) => {
  return (
    <div className="fixed inset-0 z-[100] h-screen w-full bg-wedding-olive overflow-hidden flex flex-col items-center justify-center text-center px-6">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-40 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://picsum.photos/id/433/800/1200")' }} 
      />
      <div className="absolute inset-0 bg-gradient-to-b from-wedding-olive/80 via-wedding-olive/60 to-wedding-olive/90 z-10" />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center space-y-8 animate-fade-in">
        <div className="space-y-2">
          <p className="text-wedding-beige tracking-[0.2em] text-sm uppercase font-sans">The Wedding Of</p>
          <h1 className="font-script text-6xl md:text-8xl text-wedding-cream drop-shadow-sm p-4">
            {names}
          </h1>
        </div>

        <div className="w-px h-16 bg-wedding-beige/50 my-4" />

        <div className="space-y-2">
          <p className="text-wedding-beige text-lg font-serif italic">Kepada Bapak/Ibu/Saudara/i</p>
          <p className="text-white font-bold text-xl font-sans tracking-wide">Tamu Undangan</p>
        </div>

        <button
          onClick={onOpen}
          className="group mt-8 flex items-center gap-3 bg-wedding-cream text-wedding-dark px-8 py-3 rounded-full font-sans text-sm tracking-widest uppercase shadow-lg hover:bg-white transition-all duration-300 transform hover:scale-105"
        >
          <MailOpen size={18} className="text-wedding-olive group-hover:rotate-12 transition-transform duration-300" />
          Buka Undangan
        </button>
      </div>
    </div>
  );
};

export default OpeningModal;