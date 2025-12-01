import React, { useState, useEffect } from 'react';
import OpeningModal from './components/OpeningModal';
import BottomNav from './components/BottomNav';
import SectionHome from './components/SectionHome';
import SectionCouple from './components/SectionCouple';
import SectionEvent from './components/SectionEvent';
import SectionGallery from './components/SectionGallery';
import SectionRSVP from './components/SectionRSVP';
import SectionGift from './components/SectionGift';
import Footer from './components/Footer';
import { Music, Music4 } from 'lucide-react';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  // Initialize audio
  useEffect(() => {
    audioRef.current = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'); // Placeholder royalty-free music
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;
  }, []);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    setIsPlaying(true);
    audioRef.current?.play().catch(e => console.log("Autoplay blocked", e));
  };

  const toggleMusic = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  // Scroll spy to update active section in bottom nav
  useEffect(() => {
    if (!isOpen) return;

    const handleScroll = () => {
      const sections = ['home', 'couple', 'event', 'gallery', 'rsvp'];
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Logic: If the section is roughly in the middle of the screen
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isOpen]);

  return (
    <>
      {/* Opening Screen (Modal) */}
      {!isOpen && (
        <OpeningModal onOpen={handleOpenInvitation} names="Rizky & Putri" />
      )}

      {/* Main Content */}
      <main className={`transition-opacity duration-1000 ${isOpen ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>
        
        <SectionHome />
        <SectionCouple />
        <SectionEvent />
        <SectionGallery />
        <SectionRSVP />
        <SectionGift />
        <Footer />
        
        {/* Fixed Elements */}
        <BottomNav activeSection={activeSection} />
        
        {/* Music Toggle */}
        <button 
          onClick={toggleMusic}
          className="fixed top-6 right-6 z-40 bg-white/80 backdrop-blur text-wedding-dark p-3 rounded-full shadow-lg border border-wedding-beige hover:scale-110 transition-transform animate-fade-in"
        >
          {isPlaying ? <Music4 size={20} className="animate-pulse" /> : <Music size={20} />}
        </button>

      </main>
    </>
  );
}

export default App;