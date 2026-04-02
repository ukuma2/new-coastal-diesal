import React from 'react';
import { Link } from 'react-router-dom';
import { PhoneCall, Settings } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-surface-container-lowest w-full border-t border-outline-variant/10">
      <div className="container mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="md:col-span-2">
            <div className="text-2xl font-bold text-primary uppercase font-headline mb-8 tracking-tighter">
              Coastal Diesel & Marine
            </div>
            <p className="text-on-surface/60 font-body text-lg tracking-wide max-w-md leading-relaxed mb-10">
              Heavy Diesel, Marine & Auto Electrical Specialists on the Sunshine Coast. Delivering precision engineering and uncompromising support.
            </p>
            <div className="flex gap-6">
              <a href="tel:0461366615" className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary transition-all text-on-surface hover:text-on-primary">
                <PhoneCall size={20} />
              </a>
              <a href="#contact" className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center hover:bg-accent transition-all text-on-surface hover:text-on-primary">
                <Settings size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h5 className="font-headline font-bold uppercase text-primary tracking-[0.3em] text-xs mb-8">Navigation</h5>
            <ul className="space-y-4 font-body text-sm tracking-widest uppercase">
              <li><Link className="text-on-surface/60 hover:text-primary transition-all" to="/">Home</Link></li>
              <li><Link className="text-on-surface/60 hover:text-primary transition-all" to="/services">Services</Link></li>
              <li><Link className="text-on-surface/60 hover:text-primary transition-all" to="/about">About Us</Link></li>
              <li><Link className="text-on-surface/60 hover:text-primary transition-all" to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="font-headline font-bold uppercase text-primary tracking-[0.3em] text-xs mb-8">Contact Info</h5>
            <ul className="space-y-4 font-body text-sm tracking-wide text-on-surface/60">
              <li>12 Orana Street, Buddina QLD 4575</li>
              <li>0461 366 615</li>
              <li>office@coastaldieselmarine.com.au</li>
              <li className="pt-4 text-accent font-bold uppercase tracking-widest text-xs">Volvo Penta Authorised</li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-on-surface/30 font-body text-xs tracking-[0.2em] uppercase text-center md:text-left">
            © 2024 Coastal Diesel & Marine. Industrial Precision.
          </p>
          <div className="flex gap-8 text-on-surface/30 font-body text-[10px] tracking-[0.2em] uppercase">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-primary transition-colors">Site by CDM</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
