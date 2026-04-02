import React from 'react';
import { motion } from 'motion/react';
import { Wrench, Activity, Settings, Zap, Search, Package, ChevronRight } from 'lucide-react';

const ServiceCard: React.FC<{ icon: any, title: string, description: string, index: number }> = ({ icon: Icon, title, description, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group bg-surface-container-low p-10 flex flex-col justify-between min-h-[320px] hover:bg-surface-container-high transition-all duration-300"
    >
      <div>
        <div className="text-primary mb-8">
          <Icon size={40} strokeWidth={1.5} />
        </div>
        <h3 className="text-2xl font-headline font-bold text-on-surface mb-4 uppercase tracking-tight">{title}</h3>
        <p className="text-on-surface-variant leading-relaxed">{description}</p>
      </div>
      <div className="mt-8 flex items-center text-primary font-label text-sm tracking-widest uppercase group-hover:gap-2 transition-all cursor-pointer">
        Service Details <ChevronRight size={16} />
      </div>
    </motion.div>
  );
};

const ServicesSection: React.FC = () => {
  const services = [
    { 
      icon: Wrench, 
      title: "Heavy Diesel Servicing", 
      description: "Full maintenance for high-output marine diesel engines and generators." 
    },
    { 
      icon: Activity, 
      title: "Engine Diagnostics", 
      description: "Advanced VODIA diagnostics and performance analysis for electronic control modules." 
    },
    { 
      icon: Settings, 
      title: "Marine Mechanics", 
      description: "General mechanical repairs, cooling systems, fuel delivery, and drivetrain optimization." 
    },
    { 
      icon: Zap, 
      title: "Auto Electrical", 
      description: "Specialized marine electrical systems, wiring, and electronic integration." 
    },
    { 
      icon: Search, 
      title: "Fault Finding", 
      description: "Expert troubleshooting for complex intermittent electrical and mechanical issues." 
    },
    { 
      icon: Package, 
      title: "Genuine Parts", 
      description: "Direct access to genuine Volvo Penta and OEM parts for all major brands." 
    },
  ];

  return (
    <section id="services" className="py-32 px-6 bg-background relative overflow-hidden">
      {/* Background Text */}
      <div className="absolute top-20 left-0 text-[12rem] font-black text-transparent-outline opacity-5 pointer-events-none select-none uppercase">
        Solutions
      </div>

      <div className="container mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-headline font-bold tracking-tight text-on-surface mb-6 uppercase">
              Complete <span className="text-primary">Service</span> Solutions
            </h2>
            <div className="h-1 w-24 bg-primary mb-6"></div>
            <p className="text-on-surface-variant text-lg leading-relaxed">
              From heavy diesel overhauls to precision electronics, our technicians are trained to handle the complex requirements of modern marine propulsion systems.
            </p>
          </div>
          <div className="hidden md:block text-right">
            <span className="font-headline font-bold text-6xl text-surface-container-highest tracking-tighter opacity-30 uppercase">01—SERVICES</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <ServiceCard 
              key={s.title} 
              icon={s.icon} 
              title={s.title} 
              description={s.description} 
              index={i} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
