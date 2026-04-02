import React from 'react';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-surface-container-lowest">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-headline font-bold tracking-tight mb-8 uppercase">About Coastal Diesel & Marine</h2>
            <div className="h-1 w-24 bg-primary mb-8"></div>
            <div className="space-y-6 text-on-surface/80 text-lg leading-relaxed">
              <p>
                Coastal Diesel & Marine is a premier provider of industrial marine services, specializing in high-performance diesel engines and Volvo Penta systems. Based in Australia, we deliver precision engineering and dedicated maritime support for commercial and luxury vessels.
              </p>
              <p>
                Our team of factory-trained technicians is committed to excellence, ensuring every project is handled with the highest level of professionalism and technical expertise. We understand the critical nature of marine operations and strive to provide reliable solutions that maximize uptime and performance.
              </p>
              <p>
                Whether it's routine maintenance, complex engine overhauls, or emergency breakdown support, Coastal Diesel & Marine is your trusted partner on the water.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <div className="text-3xl font-headline font-bold text-primary mb-2">15+</div>
                <div className="text-sm font-label uppercase tracking-widest text-on-surface-variant">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-headline font-bold text-primary mb-2">500+</div>
                <div className="text-sm font-label uppercase tracking-widest text-on-surface-variant">Vessels Serviced</div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzp1RBvxMeti-L0IZKAUb3ikiGQPwkFTl6vnWoNhI-YcczZR1wd8FQu3LpE49gWrVA_pgbhOK3k1OvtceKHPcMo7Qpo2ctDQeT62zdSQC6rusSobL4_TAseIcbdd7k8VNPvVo-ScENhBiGah9dy4Hi4z6lpZGL5jVup7qJG4UfpoQZM6wOlYuEX2siT65hS0giaKyKS7vGciM69hPl2e5C-5DcASWMOiYypg1jVAzZ-9HenimFX9D96WbEpfdw_lFlozSfVkP7zF2W" 
                alt="Coastal Diesel & Marine Workshop" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-primary p-8 rounded-xl shadow-xl hidden md:block">
              <div className="text-on-primary font-headline font-bold text-xl mb-2">Quality Guaranteed</div>
              <div className="text-on-primary/80 text-sm">Certified Volvo Penta Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
