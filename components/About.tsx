'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-casa-primary overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl text-casa-dark mb-6 leading-tight">
              Crafting <span className="text-casa-gold italic">Exquisite</span> Environments Since 2012
            </h2>
            <p className="text-casa-dark/70 text-lg leading-relaxed mb-8 font-light">
              Located in the heart of Ahmedabad and Gandhinagar, CASA Interior Studio represents the pinnacle of luxury design. We merge architectural precision with sophisticated aesthetics to create bespoke living spaces that reflect your unique identity.
            </p>
            
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-casa-dark/10">
              <div>
                <p className="text-4xl font-serif text-casa-dark mb-2">200<span className="text-casa-gold">+</span></p>
                <p className="text-sm tracking-widest uppercase text-casa-taupe">Projects Completed</p>
              </div>
              <div>
                <p className="text-4xl font-serif text-casa-dark mb-2">25<span className="text-casa-gold">+</span></p>
                <p className="text-sm tracking-widest uppercase text-casa-taupe">Ongoing Projects</p>
              </div>
            </div>
            
            <div className="mt-12">
               <a href="#about-detailed" className="inline-flex items-center gap-3 text-casa-dark uppercase tracking-widest text-sm font-medium group">
                  <span className="border-b border-casa-dark pb-1 group-hover:border-casa-gold transition-colors">Discover Our Story</span>
               </a>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] w-full"
          >
            <div className="absolute inset-0 rounded-[40px] overflow-hidden">
               <Image
                 src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop"
                 alt="CASA Interior Studio Design"
                 fill
                 className="object-cover"
                 referrerPolicy="no-referrer"
               />
            </div>
            {/* Decorative Offset Element */}
            <div className="absolute -inset-4 border border-casa-gold/30 rounded-[48px] -z-10" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
