import React from 'react';
import ScrollReveal from './ScrollReveal';

const SectionHome: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 z-0 parallax-bg"
        style={{ 
          backgroundImage: 'url("https://picsum.photos/id/42/1920/1280")',
          filter: 'brightness(0.7) sepia(0.2)'
        }} 
      />
      
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-wedding-dark/60 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-20 text-center px-4 md:px-0 text-wedding-cream">
        <ScrollReveal>
          <p className="text-sm md:text-base tracking-[0.3em] uppercase font-sans mb-6">The Wedding Celebration Of</p>
        </ScrollReveal>
        
        <ScrollReveal delay={200}>
          <h1 className="font-script text-7xl md:text-9xl mb-4 drop-shadow-md">
            Rizky & Putri
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={400}>
          <div className="flex items-center justify-center gap-4 text-wedding-beige font-serif italic text-xl md:text-2xl mt-6">
            <span>Sabtu</span>
            <span className="w-2 h-2 rounded-full bg-wedding-gold" />
            <span>25 Oktober 2025</span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={600}>
          <div className="mt-12 animate-float">
            <div className="w-px h-24 bg-gradient-to-b from-transparent via-wedding-cream to-transparent mx-auto" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default SectionHome;