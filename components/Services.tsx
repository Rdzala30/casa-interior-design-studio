'use client';

import { motion } from 'motion/react';
import { PenTool, Home, Grid3X3, Diamond } from 'lucide-react';

const services = [
  {
    title: 'Architecture Design',
    description: 'Structural brilliance combined with aesthetic fluidity, establishing the perfect foundation for luxury.',
    icon: <PenTool className="w-6 h-6 stroke-1" />,
  },
  {
    title: 'Interior Design',
    description: 'Transforming spaces into personalized sanctuaries with bespoke furniture, lighting, and textures.',
    icon: <Home className="w-6 h-6 stroke-1" />,
  },
  {
    title: 'Turnkey Solutions',
    description: 'End-to-end execution. From concept to handover, we manage every detail with precision.',
    icon: <Grid3X3 className="w-6 h-6 stroke-1" />,
  },
  {
    title: 'Luxury Custom Interiors',
    description: 'Exclusive, custom-crafted elements that elevate your space into a masterpiece of modern luxury.',
    icon: <Diamond className="w-6 h-6 stroke-1" />,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-casa-dark text-casa-primary overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-casa-gold tracking-[0.2em] text-sm uppercase mb-4"
          >
            Our Expertise
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl"
          >
            Comprehensive <span className="italic text-casa-gold">Design</span> Solutions
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group relative p-8 rounded-2xl bg-[#333333]/50 border border-white/5 hover:border-casa-gold/30 transition-colors duration-500 overflow-hidden"
            >
              {/* Soft glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-b from-casa-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-casa-gold mb-8 group-hover:bg-casa-gold group-hover:text-casa-dark transition-all duration-500">
                  {service.icon}
                </div>
                <h3 className="text-xl font-serif mb-4 text-white group-hover:text-casa-gold transition-colors duration-300">{service.title}</h3>
                <p className="text-casa-primary/60 font-light leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
