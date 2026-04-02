import React from 'react';
import { motion } from 'motion/react';

const OurTeam: React.FC = () => {
  const team = [
    { name: "Lachlan Gibson", role: "Director & Lead Technician", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400" },
    { name: "Technical Team", role: "Marine Specialists", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400" }
  ];

  return (
    <section className="py-32 bg-background relative overflow-hidden">
      <div className="absolute bottom-0 left-0 text-[10rem] font-black text-transparent-outline opacity-5 pointer-events-none select-none uppercase">
        The Team
      </div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-headline font-bold tracking-tight text-on-surface mb-6 uppercase">
              Our <span className="text-primary">Team</span>
            </h2>
            <div className="h-1 w-24 bg-primary mb-6"></div>
            <p className="text-on-surface-variant text-lg leading-relaxed">
              Work with a team you can trust. Our technicians bring over 10 years of specialized experience in marine diesel and electrical systems.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl">
          {team.map((member, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="group"
            >
              <div className="aspect-[3/4] overflow-hidden rounded-2xl mb-6 relative">
                <img 
                  src={member.img} 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
              </div>
              <h3 className="text-2xl font-headline font-bold uppercase tracking-tight">{member.name}</h3>
              <p className="text-primary font-label uppercase tracking-widest text-sm">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurTeam;
