import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const Parts: React.FC = () => {
  const parts = [
    { name: "Engine Components", category: "Mechanical", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBbV7FzEVbOrVw7Lt5V59SB_HlDNIQylHn8Gk3K8fGTYTixFRaVXU2fD_IGNTrU_Tf3DZDiLkIpY6wgDI4s_Q-4S3ynbSTGueubYjl96qdRzOSnQUVvzJnWYeVPrLj8dsWwM1WiTBF0a9XisKdZVa1k9fBJtFQKkPmBB3D4PsXSdm8RixxJ0wLagbnVEIc9nx5YKjm0r420giX5CaUpeUl9wNU-yM9i74PUO9VMc3ocvBzqWXP7d9sWScNFvF6ZSrKPQ_seI9o4ca_p" },
    { name: "Cooling Systems", category: "Maintenance", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDs-_QuhIYwwWDNGzJ7AU-P5BkgPyeQSezE45z-fBecWincZmPRw4WwivoBNTzVGSorwZOOQr5rEY6gNafvmT9grVvty1KpIbHZDaPxCAl9m5AesV65W2-QXHdWlY9i8tC-AepObkEeais5sItuH8Inv5etlWKRpwldxbg0toYyfcPWImGYYUZ7cbbEcLnqFzdPNXp2W_cMOWyOCrkN6yRWjYTaMi-cl83DAtanNVmlEz5ZkuvbtZ2BSyNJg4x5LetIfqw0HUv8F8K0" },
    { name: "Fuel Systems", category: "Performance", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBnjG7jzu6vWnernmBQY1u9ezdmIFIgRRhiUX5H_cJ0Z3OQOpK-CPFj_lbg2S274cLaHSMPdj9_RTVQyXDrCvjSMuAP4xq4ihHkYgs_hTTdptHlWU3NTw8SwxosU8eEUbmnqU_rsEDMRonxAxC8SEBM0_k1PoKS7XxLa_qnsaL7bygjqxOMiehilvt_K3tO4tX0WMdAK_t22u3AGem0ydMRalHZHJVQAEBvNxVSo9MZG5DJiU9VnawaRoQF1XgL2r8cOPEQlw_b-ytc" },
    { name: "Electrical Parts", category: "Electronics", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA3dtHrasDDpgAIXUnk0vS6Yi4RuJpgO7Mjd7xT0r4X4lzwgyomQNawyyUfVEHGeMrF6frDTiiJlQwOnQO6Ek2Rn4BN0d3UoaXR-QST1ggErIj-AHG0MLNSq0Yio8tgluyHOb-RLhGEYMeqyKeXDjZZGNSxQX3eHSdMUoYcXfdL_Ng7l057tK2t9cEZnPytx-QOqr_2KnXtCkKd2r9AKCFZy5MKRSmg_j68EUik305nx-B2pd_8aq72Hn0redphMe4fP4JCW398qg_r" },
  ];

  return (
    <section id="parts" className="py-32 bg-surface">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-headline font-bold tracking-tight text-on-surface mb-6 uppercase">Genuine Parts & Sales</h2>
            <div className="h-1 w-24 bg-primary mb-6"></div>
            <p className="text-on-surface-variant text-lg leading-relaxed">We supply a comprehensive range of genuine OEM parts for Volvo Penta and other major marine diesel brands, ensuring reliability and longevity for your equipment.</p>
          </div>
          <div className="hidden md:block text-right">
            <span className="font-headline font-bold text-6xl text-surface-container-highest tracking-tighter opacity-50 uppercase">02—PARTS</span>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {parts.map((part, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group bg-surface-container p-4 rounded-xl hover:bg-surface-container-high transition-all"
            >
              <div className="aspect-square rounded-lg overflow-hidden mb-6">
                <img 
                  src={part.img} 
                  alt={part.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="text-xs font-label uppercase tracking-widest text-primary mb-2">{part.category}</div>
              <h3 className="text-xl font-headline font-bold text-on-surface mb-4 uppercase tracking-tight">{part.name}</h3>
              <button className="text-sm font-headline font-bold uppercase tracking-wider flex items-center gap-2 text-on-surface/60 group-hover:text-primary transition-colors">
                Enquire Now <ArrowRight size={16} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Parts;
