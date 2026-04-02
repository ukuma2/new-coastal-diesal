import React from 'react';
import { PhoneCall, Wrench, Activity } from 'lucide-react';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-32 bg-surface-container-low">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto bg-surface-container-lowest rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-12 md:p-20 bg-primary text-on-primary">
            <h2 className="text-4xl font-headline font-bold mb-8 uppercase tracking-tight">Get In Touch</h2>
            <p className="text-lg mb-12 opacity-90">
              Have a question or need to schedule a service? Our team is ready to assist you with all your marine diesel needs.
            </p>
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="p-3 bg-on-primary/10 rounded-lg">
                  <PhoneCall size={24} />
                </div>
                <div>
                  <div className="font-headline font-bold uppercase tracking-wider text-sm mb-1">Phone</div>
                  <div className="text-xl">0461 366 615</div>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="p-3 bg-on-primary/10 rounded-lg">
                  <Wrench size={24} />
                </div>
                <div>
                  <div className="font-headline font-bold uppercase tracking-wider text-sm mb-1">Service Area</div>
                  <div className="text-xl">Sunshine Coast & Surrounding Regions</div>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="p-3 bg-on-primary/10 rounded-lg">
                  <Activity size={24} />
                </div>
                <div>
                  <div className="font-headline font-bold uppercase tracking-wider text-sm mb-1">Hours</div>
                  <div className="text-xl">Mon - Fri: 7am - 4pm</div>
                  <div className="text-sm opacity-70">24/7 Emergency Support Available</div>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 p-12 md:p-20">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Name</label>
                  <input type="text" className="w-full bg-surface-container p-4 rounded-lg border border-outline-variant/30 focus:border-primary outline-none transition-all" placeholder="Your Name" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Email</label>
                  <input type="email" className="w-full bg-surface-container p-4 rounded-lg border border-outline-variant/30 focus:border-primary outline-none transition-all" placeholder="Your Email" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Subject</label>
                <select className="w-full bg-surface-container p-4 rounded-lg border border-outline-variant/30 focus:border-primary outline-none transition-all appearance-none">
                  <option>General Enquiry</option>
                  <option>Service Request</option>
                  <option>Parts Inquiry</option>
                  <option>Emergency Support</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Message</label>
                <textarea rows={4} className="w-full bg-surface-container p-4 rounded-lg border border-outline-variant/30 focus:border-primary outline-none transition-all resize-none" placeholder="How can we help?"></textarea>
              </div>
              <button className="w-full bg-primary text-on-primary py-4 font-headline font-bold rounded-lg hover:bg-primary-fixed-dim transition-all shadow-lg active:scale-[0.98] uppercase tracking-widest">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
