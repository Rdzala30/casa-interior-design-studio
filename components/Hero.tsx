'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative h-screen w-full bg-casa-dark p-4 md:p-6 overflow-hidden">
      <div className="relative w-full h-full border border-white/20 overflow-hidden flex flex-col justify-end">
        {/* Background Image with slow zoom */}
        <motion.div 
          className="absolute inset-0 z-0 origin-center"
          animate={{ scale: [1.1, 1] }}
          transition={{ duration: 15, ease: "easeOut" }}
        >
          <Image
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2800&auto=format&fit=crop"
            alt="Luxury Architectured Interior"
            fill
            priority
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        {/* Dark Cinematic Overlay & Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-casa-dark via-casa-dark/20 to-casa-dark/40 z-0" />
        <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(43,43,43,0.8)] z-0 pointer-events-none" />

        {/* Content Container */}
        <div className="relative z-10 w-full px-6 md:px-12 pb-12 md:pb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          
          {/* Bottom Left: Main Headline */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex-shrink-0"
          >
            <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[0.9] tracking-tight uppercase font-bold m-0 p-0"
  style={{ color: '#D4C5A9' }}
>
  A Bold Vision<br />
  Of Luxury
</h1>
          </motion.div>

          {/* Bottom Right: Supporting Text */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[280px] md:max-w-[320px] md:pb-4 lg:pb-8"
          >
            <p className="text-[#F5F1EC]/80 text-sm md:text-base leading-relaxed font-light font-sans text-left md:text-right">
              We craft refined interiors that reflect sophistication, elegance, and individuality — tailored to your lifestyle.
            </p>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
