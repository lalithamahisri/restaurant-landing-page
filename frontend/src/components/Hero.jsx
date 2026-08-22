import React from 'react';
import { Star, MapPin, Clock, ArrowDown, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16"
    >
      {/* Background Image with Cinematic Darkness & Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=2000&q=85"
          alt="LUNA Fine Dining Restaurant Atmosphere"
          className="w-full h-full object-cover object-center scale-105 animate-pulse duration-[10000ms]"
        />
        {/* Radial Dark Vignette and Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-luna-bg via-luna-bg/70 to-black/60"></div>
        <div className="absolute inset-0 bg-radial-vignette opacity-80 pointer-events-none"></div>
      </div>

      {/* Decorative subtle gold light beam */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-luna-gold/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Sub-badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-luna-surface/80 border border-luna-gold/30 text-luna-gold text-xs uppercase tracking-luxury mb-6 backdrop-blur-md shadow-lg"
        >
          <Sparkles className="w-3.5 h-3.5 text-luna-gold" />
          <span>Contemporary Culinary Artistry</span>
        </motion.div>

        {/* Main Editorial Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-luna-cream uppercase leading-[1.08] max-w-4xl"
        >
          Where Every Bite <br className="hidden sm:inline" />
          <span className="gold-gradient-text italic font-normal">Becomes a Memory</span>
        </motion.h1>

        {/* Supporting text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 text-lg sm:text-xl text-luna-creamMuted max-w-2xl font-light tracking-wide leading-relaxed"
        >
          Crafted with passion. Served with warmth.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto"
        >
          <a
            href="#reservation"
            id="hero-reserve-btn"
            className="w-full sm:w-auto px-8 py-4 text-xs font-semibold uppercase tracking-luxury text-luna-bg bg-luna-gold hover:bg-luna-goldHover transition-all duration-300 shadow-xl hover:shadow-gold-glow border border-luna-gold"
          >
            Reserve a Table
          </a>
          <a
            href="#menu"
            id="hero-menu-btn"
            className="w-full sm:w-auto px-8 py-4 text-xs font-semibold uppercase tracking-luxury text-luna-cream bg-luna-surface/60 hover:bg-luna-surface border border-luna-border hover:border-luna-gold/50 transition-all duration-300 backdrop-blur-md"
          >
            Explore Menu
          </a>
        </motion.div>

        {/* Restaurant Quick Badges Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-14 inline-flex flex-wrap items-center justify-center gap-6 sm:gap-8 px-6 py-3 rounded-full bg-luna-surface/70 border border-luna-border/80 backdrop-blur-md text-xs text-luna-creamMuted shadow-2xl"
        >
          <div className="flex items-center gap-2">
            <div className="flex items-center text-amber-400">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            </div>
            <span className="font-semibold text-luna-cream">4.8/5</span>
            <span className="text-zinc-500">(1,200+ Reviews)</span>
          </div>

          <span className="hidden sm:inline w-1 h-1 rounded-full bg-luna-border"></span>

          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-luna-gold" />
            <span>Jubilee Hills, Hyderabad</span>
          </div>

          <span className="hidden sm:inline w-1 h-1 rounded-full bg-luna-border"></span>

          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-luna-gold" />
            <span>Open Today · 11 AM – 11 PM</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#signatures"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-luna-mutedText hover:text-luna-gold transition-colors duration-300 group"
        aria-label="Scroll to Signatures"
      >
        <span className="text-[10px] uppercase tracking-widest font-mono">Scroll</span>
        <ArrowDown className="w-4 h-4 animate-bounce text-luna-gold group-hover:translate-y-1 transition-transform" />
      </a>
    </section>
  );
};

export default Hero;
