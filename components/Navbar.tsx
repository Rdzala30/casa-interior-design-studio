'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-casa-primary/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Text Logo for now */}
        <a href="#" className="flex flex-col items-center">
          <span className={`font-serif text-2xl tracking-widest ${isScrolled ? 'text-casa-dark' : 'text-white'}`}>CASA</span>
          <span className={`text-[10px] tracking-[0.2em] font-medium ${isScrolled ? 'text-casa-taupe' : 'text-white/80'}`}>INTERIOR STUDIO</span>
        </a>

        {/* Desktop Links */}
        <div className={`hidden md:flex items-center space-x-10 text-sm tracking-widest uppercase ${isScrolled ? 'text-casa-dark' : 'text-white'}`}>
          <a href="#about" className="hover:text-casa-gold transition-colors">About</a>
          <a href="#services" className="hover:text-casa-gold transition-colors">Services</a>
          <a href="#portfolio" className="hover:text-casa-gold transition-colors">Portfolio</a>
          <a href="#contact" className="cta-btn-outline !py-2 !px-6 !text-[10px]">
            Consultation
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={`md:hidden ${isScrolled ? 'text-casa-dark' : 'text-white'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-casa-primary shadow-lg py-6 px-6 flex flex-col space-y-6 text-center text-casa-dark">
          <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="uppercase tracking-widest text-sm py-2">About</a>
          <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="uppercase tracking-widest text-sm py-2">Services</a>
          <a href="#portfolio" onClick={() => setIsMobileMenuOpen(false)} className="uppercase tracking-widest text-sm py-2">Portfolio</a>
          <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="uppercase tracking-widest text-sm py-2 bg-casa-dark text-white rounded-full">Consultation</a>
        </div>
      )}
    </motion.nav>
  );
}
