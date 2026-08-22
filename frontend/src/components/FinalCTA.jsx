import React from 'react';
import { Sparkles, Calendar, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const FinalCTA = () => {
  return (
    <section className="py-24 bg-luna-bg relative overflow-hidden">
      {/* Background Image with Dark Opacity */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1920&q=80"
          alt="LUNA Signature Table Setting"
          className="w-full h-full object-cover object-center opacity-25 filter brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-luna-bg via-luna-bg/90 to-luna-bg"></div>
      </div>

      {/* Decorative Gold Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-luna-gold/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-luna-surface/90 border border-luna-gold/30 text-luna-gold text-xs uppercase tracking-luxury mb-6 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-luna-gold" />
          <span>An Unforgettable Evening Awaits</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-luna-cream uppercase leading-tight">
          Experience Culinary Artistry <br />
          <span className="gold-gradient-text italic font-normal">at its Peak</span>
        </h2>

        <p className="mt-6 text-sm sm:text-base text-luna-creamMuted max-w-xl mx-auto font-light leading-relaxed">
          Tables fill swiftly for dinner and weekend tasting seatings. Reserve your table today and let us orchestrate your next unforgettable moment.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#reservation"
            id="final-cta-reserve-btn"
            className="w-full sm:w-auto px-8 py-4 text-xs font-semibold uppercase tracking-luxury text-luna-bg bg-luna-gold hover:bg-luna-goldHover transition-all duration-300 shadow-xl hover:shadow-gold-glow flex items-center justify-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Your Table Now</span>
          </a>

          <a
            href="#menu"
            id="final-cta-menu-btn"
            className="w-full sm:w-auto px-8 py-4 text-xs font-semibold uppercase tracking-luxury text-luna-cream bg-luna-surface hover:bg-luna-card border border-luna-border hover:border-luna-gold/50 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <span>Explore A La Carte</span>
            <ArrowRight className="w-4 h-4 text-luna-gold" />
          </a>
        </div>

      </div>
    </section>
  );
};

export default FinalCTA;
