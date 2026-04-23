'use client';

import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Mehta',
    role: 'Homeowner, Ahmedabad',
    quote: 'CASA Interior Studio completely transformed our duplex into a modern masterpiece. Their attention to detail and ability to understand our vision was truly exceptional.',
  },
  {
    name: 'Anjali Desai',
    role: 'Villa Owner, Gandhinagar',
    quote: 'The turnkey solution offered by CASA took all the stress away from us. The execution was flawless, and the final result exceeded our luxury expectations.',
  },
  {
    name: 'Vikram Patel',
    role: 'Luxury Apartment Owner',
    quote: 'From the bespoke furniture to the ambient lighting, every element feels perfectly curated. They truly design experiences, not just empty spaces.',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#FAF8F5] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <p className="text-casa-taupe tracking-[0.2em] text-sm uppercase mb-4">Client Stories</p>
          <h2 className="font-serif text-4xl md:text-5xl text-casa-dark mb-6">Words of <span className="italic text-casa-gold">Appreciation</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              className="bg-white border border-casa-dark/5 p-10 rounded-2xl"
            >
              <div className="flex gap-1 mb-6 text-casa-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-casa-dark/80 text-lg leading-relaxed mb-8 italic">
                &ldquo;{test.quote}&rdquo;
              </p>
              <div>
                <p className="font-bold text-casa-dark">{test.name}</p>
                <p className="text-sm text-casa-taupe">{test.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
