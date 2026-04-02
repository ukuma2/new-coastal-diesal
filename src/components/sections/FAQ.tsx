import React from 'react';

const FAQ: React.FC = () => {
  const faqs = [
    { q: "How often should I service my marine diesel engine?", a: "Most manufacturers recommend a full service every 100 hours or annually, whichever comes first. However, heavy commercial use may require more frequent intervals." },
    { q: "Do you provide emergency breakdown support?", a: "Yes, we offer 24/7 emergency support for critical system failures to minimize downtime for our clients." },
    { q: "Are you an authorised Volvo Penta dealer?", a: "Yes, we are an authorised Volvo Penta dealer, providing genuine parts, factory-certified diagnostics, and warranty support." },
    { q: "Do you travel for mobile servicing?", a: "Absolutely. Our mobile fleet is fully equipped to handle most servicing and repairs dockside or at your location across the Sunshine Coast." }
  ];

  return (
    <section className="py-32 bg-background">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-4xl font-headline font-bold text-center mb-16 uppercase tracking-tight">
          Frequently Asked <span className="text-primary">Questions</span>
        </h2>
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/10">
              <h4 className="text-xl font-headline font-bold mb-4 uppercase tracking-tight text-primary">{faq.q}</h4>
              <p className="text-on-surface/70 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
