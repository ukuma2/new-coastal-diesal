import React from 'react';

const MarineStandard: React.FC = () => {
  const standards = [
    {
      num: "01",
      title: "Premium Workmanship",
      desc: "Our technicians follow rigorous industrial protocols ensuring every bolt and sensor meets manufacturer specifications."
    },
    {
      num: "02",
      title: "Clear, Honest Communication",
      desc: "Detailed reports and upfront costing. We keep you informed at every critical juncture of the service process."
    },
    {
      num: "03",
      title: "Reliable Turnaround & Support",
      desc: "Scheduled maintenance designed around your operational requirements to ensure maximum uptime."
    }
  ];

  return (
    <section className="py-32 bg-surface relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-headline font-bold tracking-tight uppercase mb-4">
            The <span className="text-primary">Marine</span> Standard
          </h2>
          <p className="text-on-surface-variant font-label tracking-widest uppercase text-sm">What to expect when you partner with us</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {standards.map((item) => (
            <div key={item.num} className="relative p-8 bg-surface-container-low border border-outline-variant/10 rounded-xl">
              <div className="text-primary font-headline font-black text-7xl opacity-10 absolute -top-8 -left-4">
                {item.num}
              </div>
              <h4 className="text-2xl font-headline font-bold mb-4 relative z-10 uppercase tracking-tight">{item.title}</h4>
              <p className="text-on-surface/70 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarineStandard;
