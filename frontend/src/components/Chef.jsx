import React from 'react';
import { Quote, Award, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Chef = () => {
  return (
    <section id="chef" className="py-24 bg-luna-surface/60 relative border-y border-luna-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Chef Editorial Details */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-luna-card border border-luna-gold/20 text-luna-gold text-xs uppercase tracking-luxury mb-4">
              <Sparkles className="w-3.5 h-3.5 text-luna-gold" />
              <span>Culinary Leadership</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-luna-cream uppercase leading-tight">
              Meet Our Chef
            </h2>
            <p className="text-sm font-serif italic text-luna-gold mt-2">
              Chef Marco Rossi · Executive Culinary Director
            </p>
            <div className="w-12 h-0.5 bg-luna-gold my-5"></div>

            {/* Editorial Quote Box */}
            <div className="relative my-6 pl-6 border-l-2 border-luna-gold py-2">
              <Quote className="w-8 h-8 text-luna-gold/30 absolute -left-4 -top-3 -scale-x-100 pointer-events-none" />
              <p className="font-serif text-xl sm:text-2xl text-luna-cream italic leading-snug">
                "Every dish should tell a story."
              </p>
            </div>

            <p className="text-sm sm:text-base text-luna-creamMuted font-light leading-relaxed mb-4">
              With over 16 years honing craft across Michelin-starred kitchens in Florence, Lyon, and Tokyo, Chef Marco brings an uncompromising devotion to provenance, precision, and sensory balance.
            </p>

            <p className="text-xs sm:text-sm text-luna-mutedText leading-relaxed mb-8">
              At LUNA, Marco champions hyper-seasonal sourcing, transforming heritage grains, truffles, and coastal sea catches into evocative, memory-making culinary compositions that celebrate both Italian heritage and modern gastronomy.
            </p>

            {/* Credentials / Accolades */}
            <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-luna-border text-xs text-luna-creamMuted">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-luna-gold" />
                <span>Culinary Institute of Florence Alum</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-luna-gold" />
                <span>Gourmet Excellence Award 2024</span>
              </div>
            </div>
          </motion.div>

          {/* Chef Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 order-1 lg:order-2 flex justify-center"
          >
            <div className="relative w-full max-w-md">
              {/* Outer Glow & Border */}
              <div className="relative rounded-sm overflow-hidden border border-luna-border shadow-2xl bg-luna-card">
                <img
                  src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=900&q=80"
                  alt="Executive Chef Marco Rossi"
                  className="w-full h-[460px] object-cover object-top filter grayscale contrast-110 hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="font-serif text-xl font-bold text-luna-cream">
                    Chef Marco Rossi
                  </div>
                  <div className="text-xs text-luna-gold uppercase tracking-wider mt-0.5">
                    Executive Chef & Founder
                  </div>
                </div>
              </div>

              {/* Decorative Corner Accents */}
              <div className="absolute -top-3 -right-3 w-8 h-8 border-t-2 border-r-2 border-luna-gold"></div>
              <div className="absolute -bottom-3 -left-3 w-8 h-8 border-b-2 border-l-2 border-luna-gold"></div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Chef;
