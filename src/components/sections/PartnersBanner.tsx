import React from 'react';
import { motion } from 'motion/react';

const PartnersBanner: React.FC = () => {
  const partners = [
    "Aqua-Tec Engineering",
    "Ashby Boat Builders",
    "Industrial and Marine Electronics",
    "Topside Marine",
    "The Boat Cover Company",
    "Kore Sails",
    "World Wide Boat Brokers",
    "Sail Mate Australia",
    "Volvo Penta",
    "Garmin Marine",
    "Raymarine"
  ];

  return (
    <div className="bg-surface-container-low py-10 border-y border-outline-variant/10 overflow-hidden relative">
      <div className="container mx-auto px-6 mb-6">
        <p className="text-xs font-label uppercase tracking-[0.3em] text-primary/60 text-center">Trusted by Industry Leaders & Partners</p>
      </div>
      <div className="flex whitespace-nowrap">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex gap-16 items-center"
        >
          {[...partners, ...partners].map((partner, i) => (
            <span key={i} className="text-2xl md:text-3xl font-headline font-bold text-on-surface/30 uppercase tracking-tighter">
              {partner}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default PartnersBanner;
