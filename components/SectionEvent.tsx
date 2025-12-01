import React from 'react';
import ScrollReveal from './ScrollReveal';
import { MapPin, Clock } from 'lucide-react';

const EventCard: React.FC<{
  title: string;
  time: string;
  date: string;
  location: string;
  address: string;
  delay: number;
}> = ({ title, time, date, location, address, delay }) => (
  <ScrollReveal delay={delay} className="bg-white p-8 rounded-t-[50%] rounded-b-2xl shadow-lg border border-wedding-beige text-center hover:shadow-xl transition-shadow duration-300 w-full max-w-md mx-auto relative overflow-hidden group">
    <div className="absolute top-0 left-0 w-full h-2 bg-wedding-gold/50" />
    <div className="mt-6 mb-4">
      <div className="w-12 h-12 bg-wedding-cream rounded-full flex items-center justify-center mx-auto text-wedding-olive group-hover:scale-110 transition-transform duration-300">
        <Clock size={24} />
      </div>
    </div>
    <h3 className="font-script text-4xl text-wedding-olive mb-2">{title}</h3>
    <div className="font-serif text-xl font-bold text-wedding-dark mb-4">{date}</div>
    <div className="font-sans text-sm text-gray-500 mb-6 bg-wedding-cream/50 inline-block px-4 py-1 rounded-full border border-wedding-beige/50">
      {time}
    </div>
    <div className="border-t border-dashed border-gray-300 pt-6">
      <div className="flex items-center justify-center gap-2 text-wedding-olive mb-2">
        <MapPin size={18} />
        <span className="font-bold font-sans text-sm uppercase tracking-wide">Lokasi</span>
      </div>
      <p className="font-serif text-lg font-bold text-gray-800">{location}</p>
      <p className="font-sans text-sm text-gray-500 mt-2 px-4 leading-relaxed">{address}</p>
    </div>
  </ScrollReveal>
);

const SectionEvent: React.FC = () => {
  return (
    <section id="event" className="py-24 bg-wedding-beige/30 relative">
       <div className="container mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <p className="font-sans text-wedding-olive uppercase tracking-[0.2em] text-sm mb-2">Rangkaian Acara</p>
          <h2 className="font-serif text-4xl md:text-5xl text-wedding-dark">Save The Date</h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <EventCard 
            title="Akad Nikah"
            date="Sabtu, 25 Oktober 2025"
            time="08:00 - 10:00 WIB"
            location="Masjid Agung Al-Azhar"
            address="Jl. Sisingamangaraja, Kebayoran Baru, Jakarta Selatan"
            delay={0}
          />
          <EventCard 
            title="Resepsi"
            date="Sabtu, 25 Oktober 2025"
            time="11:00 - 13:00 WIB"
            location="The Ritz-Carlton Grand Ballroom"
            address="SCBD, Jl. Jend. Sudirman Kav 52-53, Jakarta Selatan"
            delay={200}
          />
        </div>

        <ScrollReveal delay={400} className="rounded-2xl overflow-hidden shadow-lg border-4 border-white">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.295289947846!2d106.80629631476915!3d-6.224747995493976!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f150496a9925%3A0x643640222e399564!2sThe%20Ritz-Carlton%20Jakarta%2C%20Pacific%20Place!5e0!3m2!1sen!2sid!4v1678888888888!5m2!1sen!2sid" 
            width="100%" 
            height="400" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps Location"
          ></iframe>
        </ScrollReveal>

        <div className="text-center mt-8">
            <a 
              href="https://goo.gl/maps/placeholder" 
              target="_blank" 
              rel="noreferrer"
              className="inline-block bg-wedding-olive text-white px-8 py-3 rounded-full font-sans text-sm uppercase tracking-wider shadow-lg hover:bg-wedding-dark transition-colors"
            >
              Buka Google Maps
            </a>
        </div>
       </div>
    </section>
  );
};

export default SectionEvent;