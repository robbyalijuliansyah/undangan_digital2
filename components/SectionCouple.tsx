import React from 'react';
import ScrollReveal from './ScrollReveal';
import { Instagram } from 'lucide-react';

const CoupleProfile: React.FC<{
  name: string;
  role: string;
  parents: string;
  image: string;
  instagram: string;
  delay: number;
}> = ({ name, role, parents, image, instagram, delay }) => (
  <ScrollReveal delay={delay} className="flex flex-col items-center text-center space-y-4 max-w-xs mx-auto">
    <div className="relative group">
      <div className="absolute inset-0 rounded-full border border-wedding-olive/30 scale-105 group-hover:scale-110 transition-transform duration-500" />
      <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-white shadow-lg">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700" 
        />
      </div>
    </div>
    
    <div className="pt-4">
      <h3 className="font-serif text-3xl md:text-4xl text-wedding-olive font-bold mb-1">{name}</h3>
      <p className="font-sans text-xs uppercase tracking-widest text-wedding-gold mb-3">{role}</p>
      <p className="font-serif text-lg text-wedding-dark/80 italic mb-4">
        Putra/Putri dari: <br/> {parents}
      </p>
      <a 
        href={`https://instagram.com/${instagram}`} 
        target="_blank" 
        rel="noreferrer"
        className="inline-flex items-center gap-2 text-wedding-olive hover:text-wedding-gold transition-colors text-sm font-medium"
      >
        <Instagram size={16} /> @{instagram}
      </a>
    </div>
  </ScrollReveal>
);

const SectionCouple: React.FC = () => {
  return (
    <section id="couple" className="py-24 bg-wedding-cream relative overflow-hidden">
      {/* Decorative Floral Background (CSS Shapes) */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-wedding-sage/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-wedding-gold/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <ScrollReveal className="text-center mb-16">
          <p className="font-sans text-wedding-olive uppercase tracking-[0.2em] text-sm mb-2">Mempelai</p>
          <h2 className="font-serif text-4xl md:text-5xl text-wedding-dark">Groom & Bride</h2>
          <div className="w-16 h-1 bg-wedding-gold mx-auto mt-6 rounded-full" />
          <p className="mt-8 text-wedding-dark/70 max-w-2xl mx-auto font-sans leading-relaxed">
            "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang."
            <br/><span className="font-bold block mt-2">(QS. Ar-Rum: 21)</span>
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 items-start justify-center mt-12">
          <CoupleProfile 
            name="Rizky Pratama"
            role="The Groom"
            parents="Bpk. H. Hendra & Ibu Hj. Sarah"
            image="https://picsum.photos/id/1005/500/500"
            instagram="rizkypratama"
            delay={200}
          />
          
          <div className="md:hidden flex justify-center items-center py-4">
            <span className="font-script text-5xl text-wedding-gold">&</span>
          </div>

          <CoupleProfile 
            name="Putri Aisyah"
            role="The Bride"
            parents="Bpk. Dr. Wijaya & Ibu Anita"
            image="https://picsum.photos/id/64/500/500"
            instagram="putriaisyah"
            delay={400}
          />
        </div>
      </div>
    </section>
  );
};

export default SectionCouple;