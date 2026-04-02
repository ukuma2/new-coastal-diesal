import React from 'react';
import { Wrench, Settings } from 'lucide-react';

const Workshop: React.FC = () => {
  return (
    <section className="py-32 bg-surface relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="lg:w-1/2 order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=400" className="rounded-xl aspect-square object-cover" alt="Workshop 1" />
              <img src="https://images.unsplash.com/photo-1530124560676-44bc91ec1706?auto=format&fit=crop&q=80&w=400" className="rounded-xl aspect-square object-cover mt-8" alt="Workshop 2" />
            </div>
          </div>
          <div className="lg:w-1/2 order-1 lg:order-2">
            <h2 className="text-4xl md:text-6xl font-headline font-bold tracking-tight mb-8 uppercase">
              Our <span className="text-primary">Workshop</span>
            </h2>
            <div className="h-1 w-24 bg-primary mb-8"></div>
            <p className="text-lg text-on-surface/80 leading-relaxed mb-8">
              Located at Lawrie's Boat Services in Buddina, our fully equipped workshop provides a controlled environment for complex overhauls and precision engineering.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-surface-container rounded-lg border border-outline-variant/10">
                <div className="w-12 h-12 bg-primary/20 flex items-center justify-center rounded-full text-primary">
                  <Wrench size={24} />
                </div>
                <div>
                  <h4 className="font-headline font-bold uppercase tracking-tight">Full Overhaul Facilities</h4>
                  <p className="text-sm text-on-surface-variant">Equipped for major engine rebuilds</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-surface-container rounded-lg border border-outline-variant/10">
                <div className="w-12 h-12 bg-accent/20 flex items-center justify-center rounded-full text-accent">
                  <Settings size={24} />
                </div>
                <div>
                  <h4 className="font-headline font-bold uppercase tracking-tight">Precision Tooling</h4>
                  <p className="text-sm text-on-surface-variant">State-of-the-art diagnostic equipment</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Workshop;
