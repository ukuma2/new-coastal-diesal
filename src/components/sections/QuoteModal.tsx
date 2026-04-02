import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/80 backdrop-blur-md"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl bg-surface-container-high rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="p-8 md:p-12">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-headline font-bold uppercase tracking-tight">Request A Quote</h2>
                <button onClick={onClose} className="p-2 hover:bg-surface-variant rounded-full transition-all">
                  <X size={24} />
                </button>
              </div>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Full Name</label>
                    <input type="text" className="w-full bg-surface-container-lowest p-4 rounded-lg border border-outline-variant/30 focus:border-primary outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Email Address</label>
                    <input type="email" className="w-full bg-surface-container-lowest p-4 rounded-lg border border-outline-variant/30 focus:border-primary outline-none transition-all" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Vessel Type</label>
                    <input type="text" className="w-full bg-surface-container-lowest p-4 rounded-lg border border-outline-variant/30 focus:border-primary outline-none transition-all" placeholder="e.g. 40ft Cruiser" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Engine Model</label>
                    <input type="text" className="w-full bg-surface-container-lowest p-4 rounded-lg border border-outline-variant/30 focus:border-primary outline-none transition-all" placeholder="e.g. Volvo Penta D6" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Service Required</label>
                  <select className="w-full bg-surface-container-lowest p-4 rounded-lg border border-outline-variant/30 focus:border-primary outline-none transition-all appearance-none">
                    <option>Routine Maintenance</option>
                    <option>Engine Repair</option>
                    <option>Diagnostics</option>
                    <option>Parts Replacement</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Additional Details</label>
                  <textarea rows={3} className="w-full bg-surface-container-lowest p-4 rounded-lg border border-outline-variant/30 focus:border-primary outline-none transition-all resize-none" placeholder="Describe your requirements..."></textarea>
                </div>
                <button className="w-full bg-primary text-on-primary py-4 font-headline font-bold rounded-lg hover:bg-primary-fixed-dim transition-all shadow-lg active:scale-[0.98] uppercase tracking-widest">
                  Submit Quote Request
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default QuoteModal;
