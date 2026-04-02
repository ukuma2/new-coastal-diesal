import React from 'react';
import { Truck } from 'lucide-react';

const MobileFleet: React.FC = () => {
  return (
    <section id="fleet" className="py-32 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 text-[12rem] font-black text-transparent-outline opacity-5 pointer-events-none select-none uppercase vertical-rl">
        Mobile
      </div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="bg-surface-container rounded-[2rem] overflow-hidden flex flex-col lg:flex-row shadow-2xl border border-outline-variant/10">
          <div className="lg:w-1/2 relative group">
            <img 
              className="w-full h-full min-h-[500px] object-cover transition-transform duration-700 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnjG7jzu6vWnernmBQY1u9ezdmIFIgRRhiUX5H_cJ0Z3OQOpK-CPFj_lbg2S274cLaHSMPdj9_RTVQyXDrCvjSMuAP4xq4ihHkYgs_hTTdptHlWU3NTw8SwxosU8eEUbmnqU_rsEDMRonxAxC8SEBM0_k1PoKS7XxLa_qnsaL7bygjqxOMiehilvt_K3tO4tX0WMdAK_t22u3AGem0ydMRalHZHJVQAEBvNxVSo9MZG5DJiU9VnawaRoQF1XgL2r8cOPEQlw_b-ytc"
              alt="Mobile Service Fleet"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/40 to-transparent"></div>
          </div>
          <div className="lg:w-1/2 p-12 md:p-20 flex flex-col justify-center">
            <span className="text-primary font-label uppercase tracking-[0.3em] text-sm mb-4">On-Site Support</span>
            <h2 className="text-4xl md:text-5xl font-headline font-bold mb-6 uppercase tracking-tight">Built for <span className="text-primary">Commercial</span> Marine</h2>
            <p className="text-on-surface/80 text-lg mb-10 leading-relaxed">
              Our fleet of mobile service units is equipped with the same high-level tools found in our main workshop. We come to your vessel, dockside or on-site, to provide rapid intervention and routine maintenance without the need for haul-out.
            </p>
            <div className="grid grid-cols-2 gap-8 mb-10">
              <div>
                <div className="text-2xl font-headline font-bold text-on-surface mb-1 uppercase tracking-tight">24/7</div>
                <div className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Emergency Support</div>
              </div>
              <div>
                <div className="text-2xl font-headline font-bold text-on-surface mb-1 uppercase tracking-tight">Rapid</div>
                <div className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Response Time</div>
              </div>
            </div>
            <div>
              <button className="bg-primary text-on-primary px-10 py-4 font-headline font-bold rounded-md hover:bg-primary-fixed-dim transition-all shadow-lg flex items-center gap-3 active:scale-95 uppercase tracking-wider">
                Schedule Mobile Unit <Truck size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileFleet;
