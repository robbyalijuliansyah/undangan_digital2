import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-wedding-dark text-wedding-beige py-12 pb-28 text-center">
      <div className="container mx-auto px-6">
        <h2 className="font-script text-4xl md:text-5xl mb-4">Rizky & Putri</h2>
        <p className="font-serif italic text-sm opacity-70 mb-8">Terima kasih atas doa dan restu Anda</p>
        
        <div className="w-px h-8 bg-wedding-beige/20 mx-auto mb-8" />
        
        <p className="font-sans text-[10px] uppercase tracking-widest opacity-50">
          © 2025 Elysian Wedding Invitation. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;