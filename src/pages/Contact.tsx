import React from 'react';
import { motion } from 'motion/react';
import { Activity } from 'lucide-react';
import ContactSection from '../components/sections/ContactSection';
import Socials from '../components/sections/Socials';

const Contact: React.FC = () => {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="relative py-32 bg-surface-container-low overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" alt="Contact Header" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-headline font-bold uppercase tracking-tighter mb-6">
              Get In <span className="text-primary">Touch</span>
            </h1>
            <p className="text-xl text-on-surface/70 leading-relaxed">
              Have a question or need to schedule a service? Our team is ready to assist you with all your marine diesel and electrical needs.
            </p>
          </motion.div>
        </div>
      </section>

      <ContactSection />

      {/* Map Section */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-headline font-bold uppercase tracking-tight mb-8">Our <span className="text-primary">Location</span></h2>
              <div className="h-1 w-24 bg-primary mb-8"></div>
              <div className="space-y-6 text-on-surface/80 text-lg leading-relaxed">
                <p>
                  Coastal Diesel & Marine is conveniently located at Lawrie's Boat Services in Buddina, on the Sunshine Coast.
                </p>
                <div className="p-8 bg-surface-container border border-outline-variant/10 rounded-2xl">
                  <h4 className="text-xl font-headline font-bold uppercase mb-4 text-primary">Address</h4>
                  <p className="text-on-surface/60 text-lg leading-relaxed">
                    12 Orana Street, Buddina QLD 4575
                  </p>
                </div>
                <div className="p-8 bg-surface-container border border-outline-variant/10 rounded-2xl">
                  <h4 className="text-xl font-headline font-bold uppercase mb-4 text-primary">Business Hours</h4>
                  <p className="text-on-surface/60 text-lg leading-relaxed">
                    Monday to Friday – 7:30 am to 4 pm<br/>
                    Saturday Commercial vessels by appointment
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl border border-outline-variant/10 bg-surface-container flex items-center justify-center">
                {/* Placeholder for Map */}
                <div className="text-center p-12">
                  <div className="w-20 h-20 bg-primary/10 flex items-center justify-center rounded-full mx-auto mb-6 text-primary">
                    <Activity size={40} />
                  </div>
                  <h4 className="text-xl font-headline font-bold uppercase mb-2">Interactive Map</h4>
                  <p className="text-on-surface/60">Find us at Lawrie's Boat Services</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Socials />
    </div>
  );
};

export default Contact;
