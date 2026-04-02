import React from 'react';
import { motion } from 'motion/react';
import { Wrench, Activity, Settings, Zap, Search, Package, ShieldCheck, Truck, Clock, CheckCircle2 } from 'lucide-react';
import TrustCTA from '../components/sections/TrustCTA';

interface ServicesProps {
  onOpenQuote: () => void;
}

const Services: React.FC<ServicesProps> = ({ onOpenQuote }) => {
  const detailedServices = [
    {
      title: "Heavy Diesel Servicing",
      icon: Wrench,
      description: "Our core expertise lies in the maintenance and repair of high-output marine diesel engines. We provide comprehensive servicing that exceeds manufacturer standards.",
      features: ["Full engine overhauls", "Preventative maintenance", "Oil and filter analysis", "Cooling system descaling"]
    },
    {
      title: "Engine Diagnostics",
      icon: Activity,
      description: "Using the latest VODIA and factory diagnostic tools, we can pinpoint issues in electronic control modules and optimize engine performance.",
      features: ["Electronic fault finding", "Performance mapping", "Fuel system calibration", "Sensor testing"]
    },
    {
      title: "Marine Mechanics",
      icon: Settings,
      description: "From drivetrain alignment to steering systems, our mechanical services cover every aspect of your vessel's propulsion and handling.",
      features: ["Shaft alignment", "Gearbox repairs", "Propeller maintenance", "Hydraulic systems"]
    },
    {
      title: "Auto Electrical",
      icon: Zap,
      description: "Modern vessels rely heavily on complex electrical systems. We specialize in marine-grade wiring and electronic integration.",
      features: ["Battery management", "Charging systems", "Navigation electronics", "Custom control panels"]
    }
  ];

  return (
    <div className="pt-24">
      {/* Header */}
      <section className="relative py-32 bg-surface-container-low overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" alt="Services Header" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-headline font-bold uppercase tracking-tighter mb-6">
              Specialized <span className="text-primary">Marine</span> Services
            </h1>
            <p className="text-xl text-on-surface/70 leading-relaxed">
              Uncompromising engineering standards for commercial and luxury vessels. We provide the technical expertise required to keep your fleet operational.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Detailed Services Grid */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {detailedServices.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-surface-container p-10 rounded-3xl border border-outline-variant/10 hover:border-primary/30 transition-all group"
              >
                <div className="flex items-start gap-6 mb-8">
                  <div className="w-16 h-16 bg-primary/10 flex items-center justify-center rounded-2xl text-primary group-hover:bg-primary group-hover:text-on-primary transition-all">
                    <service.icon size={32} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-headline font-bold uppercase tracking-tight mb-2">{service.title}</h3>
                    <div className="h-1 w-12 bg-primary"></div>
                  </div>
                </div>
                <p className="text-on-surface/70 text-lg leading-relaxed mb-8">
                  {service.description}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm font-label uppercase tracking-widest text-on-surface-variant">
                      <CheckCircle2 size={16} className="text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 bg-surface">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-headline font-bold uppercase tracking-tight mb-4">Why Choose <span className="text-primary">CDM</span></h2>
            <p className="text-on-surface-variant uppercase tracking-widest text-sm">The industrial marine advantage</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center p-8">
              <div className="w-20 h-20 bg-surface-container flex items-center justify-center rounded-full mx-auto mb-8 text-primary shadow-xl">
                <ShieldCheck size={40} />
              </div>
              <h4 className="text-xl font-headline font-bold uppercase mb-4">Authorised Dealer</h4>
              <p className="text-on-surface/60">Official Volvo Penta support with genuine parts and factory diagnostics.</p>
            </div>
            <div className="text-center p-8">
              <div className="w-20 h-20 bg-surface-container flex items-center justify-center rounded-full mx-auto mb-8 text-accent shadow-xl">
                <Truck size={40} />
              </div>
              <h4 className="text-xl font-headline font-bold uppercase mb-4">Mobile Fleet</h4>
              <p className="text-on-surface/60">Rapid response on-site servicing across the Sunshine Coast region.</p>
            </div>
            <div className="text-center p-8">
              <div className="w-20 h-20 bg-surface-container flex items-center justify-center rounded-full mx-auto mb-8 text-white shadow-xl">
                <Clock size={40} />
              </div>
              <h4 className="text-xl font-headline font-bold uppercase mb-4">24/7 Support</h4>
              <p className="text-on-surface/60">Emergency breakdown assistance for critical maritime operations.</p>
            </div>
          </div>
        </div>
      </section>

      <TrustCTA onOpenQuote={onOpenQuote} />
    </div>
  );
};

export default Services;
