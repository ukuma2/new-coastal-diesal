import React from 'react';
import { Activity, Settings, Search } from 'lucide-react';

const Socials: React.FC = () => {
  return (
    <section className="py-24 bg-surface-container-low border-y border-outline-variant/10">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-headline font-bold mb-12 uppercase tracking-[0.2em]">Find Us On <span className="text-primary">Socials</span></h2>
        <div className="flex justify-center gap-12">
          <a href="#" className="group flex flex-col items-center gap-4">
            <div className="w-20 h-20 rounded-2xl bg-surface-container flex items-center justify-center group-hover:bg-primary transition-all duration-300 group-hover:-translate-y-2">
              <Activity size={32} className="group-hover:text-on-primary" />
            </div>
            <span className="text-xs font-label uppercase tracking-widest text-on-surface-variant group-hover:text-primary transition-colors">Facebook</span>
          </a>
          <a href="#" className="group flex flex-col items-center gap-4">
            <div className="w-20 h-20 rounded-2xl bg-surface-container flex items-center justify-center group-hover:bg-accent transition-all duration-300 group-hover:-translate-y-2">
              <Settings size={32} className="group-hover:text-on-primary" />
            </div>
            <span className="text-xs font-label uppercase tracking-widest text-on-surface-variant group-hover:text-accent transition-colors">Instagram</span>
          </a>
          <a href="#" className="group flex flex-col items-center gap-4">
            <div className="w-20 h-20 rounded-2xl bg-surface-container flex items-center justify-center group-hover:bg-white transition-all duration-300 group-hover:-translate-y-2">
              <Search size={32} className="group-hover:text-black" />
            </div>
            <span className="text-xs font-label uppercase tracking-widest text-on-surface-variant group-hover:text-white transition-colors">Google</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Socials;
