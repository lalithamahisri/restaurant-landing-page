import React from 'react';
import { Sparkles, Award, Users, UtensilsCrossed, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  const stats = [
    { value: '10+', label: 'Years of Experience', icon: Award },
    { value: '25+', label: 'Signature Dishes', icon: UtensilsCrossed },
    { value: '15K+', label: 'Happy Guests', icon: Users },
  ];

  return (
    <section id="about" className="py-28 bg-luna-bg relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-luna-gold/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Cinematic Split Photo Mosaic */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative z-10 rounded-sm overflow-hidden border border-luna-border shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1000&q=80"
                alt="LUNA Intimate Dining Experience"
                className="w-full h-[480px] sm:h-[540px] object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            </div>

            {/* Overlapping Floating Small Image Card */}
            <div className="hidden sm:block absolute -bottom-8 -right-8 z-20 w-64 h-64 rounded-sm overflow-hidden border-2 border-luna-gold/40 shadow-2xl bg-luna-surface p-2">
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=80"
                alt="Master Chef Plating Artistry"
                className="w-full h-full object-cover rounded-sm"
              />
            </div>

            {/* Decorative gold background border frame */}
            <div className="absolute -top-4 -left-4 w-full h-full border border-luna-gold/30 rounded-sm pointer-events-none -z-0"></div>
          </motion.div>

          {/* Right Side: Editorial Content & Story */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 lg:pl-4"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-luna-surface border border-luna-gold/20 text-luna-gold text-xs uppercase tracking-luxury mb-4">
              <Sparkles className="w-3.5 h-3.5 text-luna-gold" />
              <span>Heritage & Vision</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-luna-cream uppercase leading-tight">
              Our Story
            </h2>
            <div className="w-12 h-0.5 bg-luna-gold my-5"></div>

            <p className="text-base text-luna-creamMuted leading-relaxed font-light mb-4">
              Founded under the philosophy that dining should transcend mere sustenance, <strong className="text-luna-gold font-medium">LUNA</strong> was born to harmonize classical Mediterranean culinary traditions with contemporary artistic plating.
            </p>

            <p className="text-sm text-luna-mutedText leading-relaxed mb-8">
              Every dish is an orchestrated symphony of sustainably harvested sea treasures, artisanal pasta hand-rolled each dawn, slow-fermented sourdoughs, and heirloom botanicals sourced directly from regenerative micro-farms. In our candlelit dining room, warm hospitality and quiet luxury converge to turn every evening into an unforgettable memory.
            </p>

            {/* Key Value Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10 text-xs text-luna-cream/90 font-medium">
              <div className="flex items-center gap-2.5">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-luna-gold/20 text-luna-gold">
                  <Check className="w-3 h-3" />
                </span>
                <span>Farm-to-Table Fresh Produce</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-luna-gold/20 text-luna-gold">
                  <Check className="w-3 h-3" />
                </span>
                <span>72-Hour Fermented Doughs</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-luna-gold/20 text-luna-gold">
                  <Check className="w-3 h-3" />
                </span>
                <span>Curated Global Cellar</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-luna-gold/20 text-luna-gold">
                  <Check className="w-3 h-3" />
                </span>
                <span>Bespoke Private Dining</span>
              </div>
            </div>

            {/* Statistics Counters */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-luna-border">
              {stats.map((item, idx) => (
                <div key={idx} className="text-left">
                  <div className="font-serif text-2xl sm:text-3xl font-bold text-luna-gold">
                    {item.value}
                  </div>
                  <div className="text-[11px] sm:text-xs text-luna-mutedText mt-1 font-medium leading-snug">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="mt-8">
              <a
                href="#reservation"
                className="inline-flex items-center justify-center px-8 py-3.5 text-xs font-semibold uppercase tracking-luxury text-luna-bg bg-luna-gold hover:bg-luna-goldHover transition-all duration-300 shadow-lg hover:shadow-gold-glow"
              >
                Reserve Your Experience
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
