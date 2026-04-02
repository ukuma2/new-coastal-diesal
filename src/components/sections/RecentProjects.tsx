import React from 'react';
import { ExternalLink } from 'lucide-react';

const RecentProjects: React.FC = () => {
  const projects = [
    { 
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDzp1RBvxMeti-L0IZKAUb3ikiGQPwkFTl6vnWoNhI-YcczZR1wd8FQu3LpE49gWrVA_pgbhOK3k1OvtceKHPcMo7Qpo2ctDQeT62zdSQC6rusSobL4_TAseIcbdd7k8VNPvVo-ScENhBiGah9dy4Hi4z6lpZGL5jVup7qJG4UfpoQZM6wOlYuEX2siT65hS0giaKyKS7vGciM69hPl2e5C-5DcASWMOiYypg1jVAzZ-9HenimFX9D96WbEpfdw_lFlozSfVkP7zF2W",
      title: "Engine Overhaul"
    },
    { 
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWd9qA1M9La-VFZp6AlmJNpmVsN9ItnpoN0IENxpPRDBCEHehM_uW6f_hlHvEfmfuD8UH1d-KGevtrYWd3EuRaH8R9eL_rWWrmWRU3o8FMTLU1hTXBo6EN_D9VYP9Hf9wPytzOdMoS0SrntLsNVWfHXTAiier2ynOq18rfhrhqgHe7PzxuqHvOtLuABitryJcgxQ9Wv4KCA4NioC8D62dFiA29XP9x6Tf2LEL1CkWmCnlTfOJkKkUMbGsd_EEg2G_AjZ07lovbIz7e",
      title: "Fleet Contract"
    },
    { 
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBzHYll8VCxdLs3W5QcpREh_p2bB0YDCN7DhtX9STM12E4csdcHH6CAlLRU4u06Gyi0zZAfCNGaJuvyGt7MQwA_oRQCpzhHfD96m8mTmPN2Y1w7xoDOkSh67HE-0jjQqGN_y9FS2HvVWi2g6ODBWQoBLlRQ0IIJcnZu9BbDASCcd8eeogx5--6lcQ1qz2S9RirYgC66DLNxcbwrRlx9-3igEyarBsVdoUg-kmuuLC9JXDBRN7S_Ulmdw_hgCTY01ydtRof0n1ZiQ3IU",
      title: "Diagnostics"
    },
    { 
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA3dtHrasDDpgAIXUnk0vS6Yi4RuJpgO7Mjd7xT0r4X4lzwgyomQNawyyUfVEHGeMrF6frDTiiJlQwOnQO6Ek2Rn4BN0d3UoaXR-QST1ggErIj-AHG0MLNSq0Yio8tgluyHOb-RLhGEYMeqyKeXDjZZGNSxQX3eHSdMUoYcXfdL_Ng7l057tK2t9cEZnPytx-QOqr_2KnXtCkKd2r9AKCFZy5MKRSmg_j68EUik305nx-B2pd_8aq72Hn0redphMe4fP4JCW398qg_r",
      title: "Propulsion Test"
    }
  ];

  return (
    <section className="py-32 bg-surface-container-lowest">
      <div className="container mx-auto px-6 mb-16">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-headline font-bold uppercase tracking-tight">Recent Projects</h2>
          <a className="text-primary font-label uppercase tracking-widest text-sm hover:underline flex items-center gap-2" href="#">
            View Archive <ExternalLink size={14} />
          </a>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4">
        {projects.map((p, i) => (
          <div key={i} className="aspect-square relative overflow-hidden group">
            <img 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" 
              src={p.img}
              alt={p.title}
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
              <span className="text-white font-headline font-bold uppercase tracking-widest text-center px-4">{p.title}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecentProjects;
