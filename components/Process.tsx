'use client';

import { motion } from 'motion/react';

const steps = [
  { num: '01', title: 'Consultation', desc: 'Understanding your vision, lifestyle, and spatial requirements in depth.' },
  { num: '02', title: 'Design Planning', desc: 'Crafting bespoke layouts, 3D visualizations, and material curation.' },
  { num: '03', title: 'Execution', desc: 'Meticulous on-site management and artisanal craftsmanship.' },
  { num: '04', title: 'Delivery', desc: 'Handover of your pristine, perfectly styled luxury space.' },
];

export default function Process() {
  return (
    <section className="py-24 bg-casa-primary border-t border-casa-dark/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <p className="text-casa-taupe tracking-[0.2em] text-sm uppercase mb-4">Our Methodology</p>
          <h2 className="font-serif text-4xl md:text-5xl text-casa-dark">The Journey to <span className="italic text-casa-gold">Perfection</span></h2>
        </div>

        <div className="relative mt-16">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-[40px] left-[10%] right-[10%] h-[1px] bg-casa-dark/10" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Step Circle */}
                <div className="w-20 h-20 rounded-full bg-casa-primary border border-casa-gold/50 flex items-center justify-center mb-6 z-10 transition-colors">
                   <span className="font-serif text-2xl text-casa-gold font-light">{step.num}</span>
                </div>
                
                <h3 className="font-serif text-2xl text-casa-dark mb-4">{step.title}</h3>
                <p className="text-sm text-casa-dark/70 leading-relaxed font-light px-4">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
