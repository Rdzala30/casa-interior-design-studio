'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

export default function USP() {
  return (
    <section className="relative py-32 bg-casa-dark flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax feel */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=2800&auto=format&fit=crop"
          alt="Luxury Abstract Background"
          fill
          className="object-cover opacity-30 grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-casa-dark/80" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-casa-gold tracking-[0.3em] text-xs sm:text-sm uppercase mb-8"
        >
          Bespoke Premium & Luxury Interiors
        </motion.p>
        
        <motion.h2
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-white leading-[1.1]"
        >
          &ldquo;We don&apos;t design spaces. <br className="hidden md:block"/>
          <span className="italic text-casa-gold">We design experiences.</span>&rdquo;
        </motion.h2>
      </div>
    </section>
  );
}
