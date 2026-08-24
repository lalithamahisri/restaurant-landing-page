import React from 'react';
import { Award, Wine, UtensilsCrossed, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  const stats = [
    { value: '10+', label: 'Years in Jubilee Hills', icon: Award },
    { value: '25+', label: 'Signature Dishes', icon: UtensilsCrossed },
    { value: '300+', label: 'Rare Cellar Vintages', icon: Wine },
  ];

  return (
    <section id="about" className="py-28 bg-luna-bg relative overflow-hidden border-t border-luna-border">
      {/* Background ambient depth */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-luna-burgundy/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Dining Salon Atmosphere & Plated Food Artistry (NO CHEF PICTURE) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative z-10 rounded-sm overflow-hidden border border-luna-border shadow-2xl bg-luna-surface">
              <img
                src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1000&q=80"
                alt="LUNA Dining Room Atmosphere"
                className="w-full h-[460px] sm:h-[520px] object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
            </div>

            {/* Overlapping Plated Food Dish Card (Herb-Crusted Lamb Artistry) */}
            <div className="hidden sm:block absolute -bottom-6 -right-6 z-20 w-56 h-56 rounded-sm overflow-hidden border-2 border-luna-burgundy/60 shadow-2xl bg-luna-surface p-1.5">
              <img
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
                alt="Artisanal Culinary Food Plating"
                className="w-full h-full object-cover rounded-sm"
              />
            </div>

            {/* Decorative champagne background offset frame */}
            <div className="absolute -top-3 -left-3 w-full h-full border border-luna-champagne/20 rounded-sm pointer-events-none -z-0"></div>
          </motion.div>

          {/* Right Side: Editorial Content & Restaurant Story */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 lg:pl-4"
          >
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-luna-mutedText mb-3">
              <span className="text-luna-champagne font-mono">03 /</span>
              <span>Heritage & Gastronomy</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-luna-ivory uppercase leading-tight">
              Our Philosophy
            </h2>
            <div className="w-12 h-0.5 bg-luna-burgundy my-5"></div>

            <p className="text-base text-luna-ivoryMuted leading-relaxed font-light mb-4">
              Founded on the belief that dining should be an art form of sensory memory, <strong className="text-luna-ivory font-medium">LUNA</strong> brings a refined synthesis of timeless Mediterranean craft and Royal Awadhi culinary richness to Jubilee Hills, Hyderabad.
            </p>

            <p className="text-xs sm:text-sm text-luna-mutedText leading-relaxed mb-8 font-light">
              Each dish is orchestrated from organic seasonal harvests, artisanal egg pasta rolled fresh at sunrise, 72-hour cold-fermented sourdoughs, and heirloom botanicals from regenerative local growers. In our candlelit dining room, warm hospitality and quiet luxury converge into an unforgettable evening.
            </p>

            {/* Key Value Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10 text-xs text-luna-ivory/90 font-medium">
              <div className="flex items-center gap-2.5">
                <span className="flex items-center justify-center w-4 h-4 rounded-full bg-luna-burgundy/40 text-luna-champagne border border-luna-burgundy/60">
                  <Check className="w-2.5 h-2.5" />
                </span>
                <span>Farm-to-Table Seasonal Produce</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="flex items-center justify-center w-4 h-4 rounded-full bg-luna-burgundy/40 text-luna-champagne border border-luna-burgundy/60">
                  <Check className="w-2.5 h-2.5" />
                </span>
                <span>72-Hour Fermented Doughs</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="flex items-center justify-center w-4 h-4 rounded-full bg-luna-burgundy/40 text-luna-champagne border border-luna-burgundy/60">
                  <Check className="w-2.5 h-2.5" />
                </span>
                <span>Curated Global Cellar & Sommelier</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="flex items-center justify-center w-4 h-4 rounded-full bg-luna-burgundy/40 text-luna-champagne border border-luna-burgundy/60">
                  <Check className="w-2.5 h-2.5" />
                </span>
                <span>Bespoke Intimate Dining</span>
              </div>
            </div>

            {/* Statistics Counters */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-luna-border">
              {stats.map((item, idx) => (
                <div key={idx} className="text-left">
                  <div className="font-serif text-2xl sm:text-3xl font-bold text-luna-champagne">
                    {item.value}
                  </div>
                  <div className="text-[11px] sm:text-xs text-luna-mutedText mt-1 font-medium leading-snug">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Button in Deep Burgundy */}
            <div className="mt-8">
              <a
                href="#reservation"
                className="inline-flex items-center justify-center px-8 py-3.5 text-xs font-semibold uppercase tracking-luxury text-luna-ivory bg-luna-burgundy hover:bg-luna-burgundyHover border border-luna-burgundy/80 transition-all duration-300 shadow-lg rounded-sm"
              >
                Reserve Your Table
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;

