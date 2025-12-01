import React from 'react';
import ScrollReveal from './ScrollReveal';

const images = [
  "https://picsum.photos/id/1011/600/800",
  "https://picsum.photos/id/1027/600/800",
  "https://picsum.photos/id/1059/800/600",
  "https://picsum.photos/id/305/600/800",
  "https://picsum.photos/id/319/800/600",
  "https://picsum.photos/id/338/600/800",
];

const SectionGallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-wedding-cream">
      <div className="container mx-auto px-4">
        <ScrollReveal className="text-center mb-12">
           <p className="font-sans text-wedding-olive uppercase tracking-[0.2em] text-sm mb-2">Moments</p>
           <h2 className="font-serif text-4xl md:text-5xl text-wedding-dark">Our Gallery</h2>
        </ScrollReveal>

        {/* Masonry-ish Grid for Desktop, Scroll for mobile */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {images.map((src, index) => (
            <ScrollReveal key={index} delay={index * 100} className="break-inside-avoid">
              <div className="relative group overflow-hidden rounded-xl shadow-md">
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 z-10" />
                <img 
                  src={src} 
                  alt={`Gallery ${index}`} 
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SectionGallery;