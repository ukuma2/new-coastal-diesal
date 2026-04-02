import React from 'react';

interface TrustCTAProps {
  onOpenQuote: () => void;
}

const TrustCTA: React.FC<TrustCTAProps> = ({ onOpenQuote }) => {
  return (
    <section className="py-32 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" alt="Trust Background" />
      </div>
      <div className="container mx-auto px-6 relative z-10 text-center">
        <h2 className="text-4xl md:text-7xl font-headline font-bold text-on-primary mb-8 uppercase tracking-tighter leading-none">
          Work with a team <br/>you can <span className="text-black">trust</span>
        </h2>
        <p className="text-on-primary/80 text-xl max-w-2xl mx-auto mb-12 font-medium">
          Whether you need urgent repairs or scheduled maintenance, Coastal Diesel & Marine delivers the highest standards of engineering excellence.
        </p>
        <button 
          onClick={onOpenQuote}
          className="bg-black text-white px-12 py-5 font-headline font-bold text-xl rounded-md hover:bg-surface-container-highest transition-all shadow-2xl active:scale-95 uppercase tracking-widest"
        >
          Get Started Today
        </button>
      </div>
    </section>
  );
};

export default TrustCTA;
