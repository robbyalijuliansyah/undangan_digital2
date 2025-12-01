import React, { useState } from 'react';
import ScrollReveal from './ScrollReveal';
import { Copy, Check, Gift } from 'lucide-react';

const BankAccount: React.FC<{
  bank: string;
  number: string;
  name: string;
}> = ({ bank, number, name }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(number);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-wedding-cream p-6 rounded-xl border border-wedding-olive/20 flex flex-col items-center space-y-3">
      <div className="font-bold text-xl text-wedding-dark uppercase tracking-wider">{bank}</div>
      <div className="font-mono text-lg text-gray-600 tracking-widest">{number}</div>
      <div className="text-sm text-gray-500">a.n {name}</div>
      <button 
        onClick={handleCopy}
        className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
          copied ? 'bg-green-100 text-green-700' : 'bg-white text-wedding-olive border border-wedding-olive hover:bg-wedding-olive hover:text-white'
        }`}
      >
        {copied ? <Check size={14} /> : <Copy size={14} />}
        {copied ? 'Disalin' : 'Salin Nomor'}
      </button>
    </div>
  );
};

const SectionGift: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-3xl">
        <ScrollReveal className="text-center mb-12">
          <div className="w-16 h-16 bg-wedding-beige rounded-full flex items-center justify-center mx-auto mb-6 text-wedding-olive">
            <Gift size={32} />
          </div>
          <h2 className="font-serif text-4xl text-wedding-dark mb-4">Wedding Gift</h2>
          <p className="text-gray-600 font-sans leading-relaxed">
            Doa restu Anda merupakan karunia yang sangat berarti bagi kami. 
            Dan jika memberi adalah ungkapan tanda kasih Anda, Anda dapat memberi kado secara cashless.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={200} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <BankAccount bank="BCA" number="1234567890" name="Rizky Pratama" />
          <BankAccount bank="Mandiri" number="0987654321000" name="Putri Aisyah" />
        </ScrollReveal>
      </div>
    </section>
  );
};

export default SectionGift;