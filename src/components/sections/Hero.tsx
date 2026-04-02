import React from 'react';
import { motion } from 'motion/react';

interface HeroProps {
  onOpenQuote: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenQuote }) => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          className="w-full h-full object-cover grayscale-[0.3] contrast-[1.1]" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbV7FzEVbOrVw7Lt5V59SB_HlDNIQylHn8Gk3K8fGTYTixFRaVXU2fD_IGNTrU_Tf3DZDiLkIpY6wgDI4s_Q-4S3ynbSTGueubYjl96qdRzOSnQUVvzJnWYeVPrLj8dsWwM1WiTBF0a9XisKdZVa1k9fBJtFQKkPmBB3D4PsXSdm8RixxJ0wLagbnVEIc9nx5YKjm0r420giX5CaUpeUl9wNU-yM9i74PUO9VMc3ocvBzqWXP7d9sWScNFvF6ZSrKPQ_seI9o4ca_p"
          alt="Marine Diesel Engine"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 hero-gradient"></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <span className="inline-block px-4 py-1 bg-primary/20 text-primary font-label text-sm uppercase tracking-[0.2em] mb-6 backdrop-blur-sm border-l-2 border-primary">
            Heavy Diesel, Marine & Auto Electrical Specialists
          </span>
          <h1 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter leading-[0.9] text-on-surface mb-8 uppercase">
            Precision <br/>Marine <span className="text-primary">Engineering</span>
          </h1>
          <p className="text-lg md:text-xl text-on-surface/80 max-w-xl mb-10 leading-relaxed">
            Specialized diesel mechanical and electrical solutions for commercial and luxury vessels on the Sunshine Coast.
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={onOpenQuote}
              className="bg-primary text-on-primary px-8 py-4 font-headline font-bold text-lg rounded-md hover:bg-primary-fixed-dim transition-all shadow-xl active:scale-95"
            >
              Request Quote
            </button>
            <a 
              href="#services"
              className="border border-accent text-accent px-8 py-4 font-headline font-bold text-lg rounded-md hover:bg-accent/10 transition-all active:scale-95 inline-block"
            >
              Our Services
            </a>
          </div>
        </motion.div>
      </div>

      {/* Transparent Outline Text Background */}
      <div className="absolute bottom-10 right-0 pointer-events-none select-none overflow-hidden hidden lg:block">
        <div className="text-[15rem] font-black text-transparent-outline leading-none uppercase opacity-20 transform translate-x-1/4">
          COASTAL
        </div>
      </div>
    </section>
  );
};

export default Hero;
