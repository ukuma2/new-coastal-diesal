import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck } from 'lucide-react';

const VolvoPentaHighlight: React.FC = () => {
  return (
    <section className="relative py-40 overflow-hidden bg-surface-container-lowest">
      <div className="absolute inset-0 z-0 opacity-10">
        <img 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDs-_QuhIYwwWDNGzJ7AU-P5BkgPyeQSezE45z-fBecWincZmPRw4WwivoBNTzVGSorwZOOQr5rEY6gNafvmT9grVvty1KpIbHZDaPxCAl9m5AesV65W2-QXHdWlY9i8tC-AepObkEeais5sItuH8Inv5etlWKRpwldxbg0toYyfcPWImGYYUZ7cbbEcLnqFzdPNXp2W_cMOWyOCrkN6yRWjYTaMi-cl83DAtanNVmlEz5ZkuvbtZ2BSyNJg4x5LetIfqw0HUv8F8K0"
          alt="Volvo Penta Technology"
          referrerPolicy="no-referrer"
        />
      </div>
      
      {/* Background Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20rem] font-black text-transparent-outline opacity-5 pointer-events-none select-none uppercase whitespace-nowrap">
        VOLVO PENTA
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-4 mb-8 bg-primary/10 border border-primary/20 px-6 py-4 rounded-lg backdrop-blur-md">
              <ShieldCheck className="text-primary" size={24} />
              <span className="text-lg md:text-xl font-headline font-bold tracking-[0.3em] uppercase text-primary">Authorised Volvo Penta Dealer</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-headline font-bold tracking-tight mb-8 leading-tight uppercase">
              Elite Technical Expertise For <span className="text-primary">Volvo Penta</span> Systems
            </h2>
            <p className="text-lg text-on-surface/80 mb-10 leading-relaxed max-w-lg">
              As official partners, we provide factory-certified diagnostic equipment, genuine parts, and warranty support that protects your investment and ensures peak performance.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {["Genuine OEM Parts", "Official Warranty", "Software Updates", "VODIA Diagnostics"].map(item => (
                <div key={item} className="flex items-center gap-3 font-label text-sm uppercase tracking-wider text-on-surface">
                  <div className="w-2 h-2 bg-primary rounded-full"></div> {item}
                </div>
              ))}
            </div>
          </div>
          <div className="lg:w-1/2 flex justify-center">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              className="relative p-16 bg-surface-container/40 border border-outline-variant/20 backdrop-blur-md rounded-3xl text-center shadow-2xl"
            >
              <div className="text-6xl md:text-8xl font-headline font-black text-white tracking-tighter leading-none">
                VOLVO <br/> <span className="text-primary">PENTA</span>
              </div>
              <div className="mt-6 text-sm font-label uppercase tracking-[0.6em] text-primary/60">
                Certified Partner
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VolvoPentaHighlight;
