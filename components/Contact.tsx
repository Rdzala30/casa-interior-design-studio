'use client';

import { motion } from 'motion/react';
import { Send, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-casa-dark text-white relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-casa-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-casa-gold tracking-[0.2em] text-sm uppercase mb-4">Start Your Project</p>
            <h2 className="font-serif text-4xl md:text-5xl mb-6">Let&apos;s Design Your <span className="italic text-casa-gold">Dream Space</span></h2>
            <p className="text-white/70 text-lg font-light mb-10 max-w-md leading-relaxed">
              Book your complimentary design consultation. Our lead architects are ready to discuss your vision.
            </p>

            <a 
              href="https://wa.me/911234567890" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-none text-xs uppercase tracking-[0.1em] font-semibold hover:bg-[#20bd5a] transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass p-8 md:p-12 rounded-2xl"
          >
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="block text-xs uppercase tracking-widest text-white/50 mb-2">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full bg-transparent border-b border-white/20 pb-2 text-white outline-none focus:border-casa-gold transition-colors"
                  placeholder="e.g. Ananya Sharma"
                />
              </div>
              
              <div>
                <label htmlFor="phone" className="block text-xs uppercase tracking-widest text-white/50 mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  className="w-full bg-transparent border-b border-white/20 pb-2 text-white outline-none focus:border-casa-gold transition-colors"
                  placeholder="+91"
                />
              </div>

              <div>
                <label htmlFor="project" className="block text-xs uppercase tracking-widest text-white/50 mb-2">Project Type</label>
                <select 
                  id="project" 
                  className="w-full bg-transparent border-b border-white/20 pb-2 text-white outline-none focus:border-casa-gold transition-colors appearance-none"
                  defaultValue=""
                >
                  <option value="" disabled className="text-casa-dark">Select Project Type</option>
                  <option value="living" className="text-casa-dark">Living Room Design</option>
                  <option value="bedroom" className="text-casa-dark">Bedroom Design</option>
                  <option value="kitchen" className="text-casa-dark">Modular Kitchen</option>
                  <option value="turnkey" className="text-casa-dark">Full Turnkey Solution</option>
                  <option value="architecture" className="text-casa-dark">Architecture Planning</option>
                </select>
              </div>

              <button 
                type="submit"
                className="cta-btn !bg-casa-gold/90 hover:!bg-casa-gold !text-casa-dark w-full mt-6"
              >
                Request Consultation <Send className="w-4 h-4 ml-2" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
