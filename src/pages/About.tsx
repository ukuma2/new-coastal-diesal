import React from 'react';
import { motion } from 'motion/react';
import OurTeam from '../components/sections/OurTeam';
import Workshop from '../components/sections/Workshop';
import MarineStandard from '../components/sections/MarineStandard';

const About: React.FC = () => {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="relative py-32 bg-surface-container-low overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzp1RBvxMeti-L0IZKAUb3ikiGQPwkFTl6vnWoNhI-YcczZR1wd8FQu3LpE49gWrVA_pgbhOK3k1OvtceKHPcMo7Qpo2ctDQeT62zdSQC6rusSobL4_TAseIcbdd7k8VNPvVo-ScENhBiGah9dy4Hi4z6lpZGL5jVup7qJG4UfpoQZM6wOlYuEX2siT65hS0giaKyKS7vGciM69hPl2e5C-5DcASWMOiYypg1jVAzZ-9HenimFX9D96WbEpfdw_lFlozSfVkP7zF2W" className="w-full h-full object-cover" alt="About Header" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-headline font-bold uppercase tracking-tighter mb-6">
              Industrial <span className="text-primary">Precision</span>
            </h1>
            <p className="text-xl text-on-surface/70 leading-relaxed">
              Coastal Diesel & Marine is the Sunshine Coast's leading provider of heavy diesel and marine electrical services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-headline font-bold uppercase tracking-tight mb-8">Our <span className="text-primary">Story</span></h2>
              <div className="h-1 w-24 bg-primary mb-8"></div>
              <div className="space-y-6 text-on-surface/80 text-lg leading-relaxed">
                <p>
                  Founded on the principles of technical excellence and uncompromising reliability, Coastal Diesel & Marine has grown into a premier industrial marine service provider. Based at Lawrie's Boat Services in Buddina, we serve the entire Sunshine Coast region.
                </p>
                <p>
                  Our director, Lachlan Gibson, leads a team of factory-trained technicians who specialize in high-performance diesel engines and complex marine electrical systems. We are proud to be an authorised Volvo Penta dealer, offering factory-certified support that protects our clients' investments.
                </p>
                <p>
                  We understand that in the maritime industry, downtime is more than just an inconvenience—it's a critical operational risk. That's why we've built our business around rapid response, precision diagnostics, and reliable workmanship.
                </p>
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl border border-outline-variant/10">
                <img 
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800" 
                  alt="Workshop Story" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarineStandard />
      <OurTeam />
      <Workshop />

      {/* Values Section */}
      <section className="py-32 bg-surface-container-low">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-headline font-bold uppercase tracking-tight mb-4">Our <span className="text-primary">Values</span></h2>
            <p className="text-on-surface-variant uppercase tracking-widest text-sm">The core of our operation</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Integrity", desc: "Honest communication and transparent pricing on every project." },
              { title: "Precision", desc: "Meticulous attention to detail in every mechanical and electrical task." },
              { title: "Reliability", desc: "Delivering consistent results that keep your vessel operational." },
              { title: "Expertise", desc: "Continuous factory training and state-of-the-art diagnostic tools." }
            ].map((value, i) => (
              <div key={i} className="p-8 bg-surface-container border border-outline-variant/10 rounded-2xl text-center">
                <h4 className="text-xl font-headline font-bold uppercase mb-4 text-primary">{value.title}</h4>
                <p className="text-on-surface/60 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
