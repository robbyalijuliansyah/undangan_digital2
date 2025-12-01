import React, { useState } from 'react';
import ScrollReveal from './ScrollReveal';
import { Send } from 'lucide-react';

const SectionRSVP: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  return (
    <section id="rsvp" className="py-24 bg-wedding-sage/10 relative">
      <div className="container mx-auto px-6 max-w-2xl">
        <ScrollReveal className="text-center mb-12">
          <p className="font-sans text-wedding-olive uppercase tracking-[0.2em] text-sm mb-2">Konfirmasi Kehadiran</p>
          <h2 className="font-serif text-4xl text-wedding-dark">RSVP</h2>
          <p className="mt-4 text-gray-600 font-sans text-sm">
            Mohon konfirmasi kehadiran Anda sebelum tanggal 20 Oktober 2025 untuk membantu kami mempersiapkan acara.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={200} className="bg-white p-8 rounded-2xl shadow-xl border border-wedding-beige">
          {formStatus === 'success' ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Send size={32} />
              </div>
              <h3 className="font-serif text-2xl text-wedding-dark mb-2">Terima Kasih!</h3>
              <p className="text-gray-500">Konfirmasi Anda telah kami terima.</p>
              <button 
                onClick={() => setFormStatus('idle')}
                className="mt-6 text-wedding-olive hover:underline text-sm font-medium"
              >
                Kirim lagi
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                <input 
                  required
                  type="text" 
                  placeholder="Masukkan nama Anda"
                  className="w-full px-4 py-3 rounded-lg bg-wedding-cream border border-gray-200 focus:border-wedding-olive focus:ring-1 focus:ring-wedding-olive outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Kehadiran</label>
                <select 
                  className="w-full px-4 py-3 rounded-lg bg-wedding-cream border border-gray-200 focus:border-wedding-olive focus:ring-1 focus:ring-wedding-olive outline-none transition-all"
                >
                  <option>Hadir</option>
                  <option>Tidak Hadir</option>
                  <option>Masih Ragu</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Jumlah Tamu</label>
                <select 
                  className="w-full px-4 py-3 rounded-lg bg-wedding-cream border border-gray-200 focus:border-wedding-olive focus:ring-1 focus:ring-wedding-olive outline-none transition-all"
                >
                  <option>1 Orang</option>
                  <option>2 Orang</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pesan / Ucapan</label>
                <textarea 
                  rows={3}
                  placeholder="Tuliskan doa atau ucapan untuk mempelai..."
                  className="w-full px-4 py-3 rounded-lg bg-wedding-cream border border-gray-200 focus:border-wedding-olive focus:ring-1 focus:ring-wedding-olive outline-none transition-all"
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={formStatus === 'submitting'}
                className="w-full bg-wedding-olive text-white py-3 rounded-lg font-medium hover:bg-wedding-dark transition-colors duration-300 shadow-md flex items-center justify-center gap-2"
              >
                {formStatus === 'submitting' ? 'Mengirim...' : 'Kirim Konfirmasi'}
              </button>
            </form>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
};

export default SectionRSVP;