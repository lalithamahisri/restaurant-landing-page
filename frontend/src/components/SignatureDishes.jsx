import React, { useState, useEffect } from 'react';
import { Star, Sparkles, ArrowRight, Eye, Info } from 'lucide-react';
import { getMenu } from '../services/api';
import DishDetailModal from './DishDetailModal';
import { motion } from 'framer-motion';

const SignatureDishes = () => {
  const [signatures, setSignatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDish, setSelectedDish] = useState(null);

  useEffect(() => {
    const fetchSignatures = async () => {
      try {
        setLoading(true);
        const res = await getMenu({ isPopular: true });
        if (res.success && res.data) {
          // Take top 4 signature items
          setSignatures(res.data.slice(0, 4));
        }
      } catch (err) {
        console.error('Failed to load signature dishes:', err);
        setError('Unable to load signature selections.');
      } finally {
        setLoading(false);
      }
    };

    fetchSignatures();
  }, []);

  return (
    <section id="signatures" className="py-24 bg-luna-bg relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-luna-gold/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-luna-surface border border-luna-gold/20 text-luna-gold text-xs uppercase tracking-luxury mb-3">
            <Sparkles className="w-3 h-3 text-luna-gold" />
            <span>Chef's Masterpieces</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-luna-cream uppercase">
            Our Signatures
          </h2>
          <p className="mt-4 text-sm sm:text-base text-luna-creamMuted font-light tracking-wide italic">
            "A few of our guests' favorites."
          </p>
          <div className="w-16 h-0.5 bg-luna-gold/60 mx-auto mt-6"></div>
        </div>

        {/* Dynamic Cards Grid / Skeleton Loading */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="bg-luna-card rounded-sm border border-luna-border overflow-hidden h-[420px] flex flex-col"
              >
                <div className="h-56 skeleton-shimmer w-full"></div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="h-5 skeleton-shimmer rounded w-3/4"></div>
                  <div className="h-4 skeleton-shimmer rounded w-full"></div>
                  <div className="h-4 skeleton-shimmer rounded w-1/2"></div>
                  <div className="flex justify-between items-center pt-2">
                    <div className="h-6 skeleton-shimmer rounded w-16"></div>
                    <div className="h-6 skeleton-shimmer rounded w-12"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12 text-luna-mutedText bg-luna-card border border-luna-border rounded-sm">
            <p>{error}</p>
            <a href="#menu" className="mt-4 inline-block text-luna-gold text-xs uppercase tracking-widest underline">
              Browse Full Menu
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {signatures.map((dish, idx) => (
              <motion.div
                key={dish._id || idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onClick={() => setSelectedDish(dish)}
                className="group bg-luna-card rounded-sm border border-luna-border hover:border-luna-gold/60 transition-all duration-500 flex flex-col overflow-hidden shadow-lg hover:shadow-luxury hover:-translate-y-1.5 cursor-pointer"
              >
                {/* Image Container with Zoom & Badge */}
                <div className="relative h-60 w-full overflow-hidden bg-luna-surface">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80';
                    }}
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                  {/* Badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 bg-black/70 backdrop-blur-md border border-luna-gold/30 rounded text-[11px] font-semibold text-luna-gold uppercase tracking-wider">
                    <Sparkles className="w-3 h-3 text-luna-gold" />
                    <span>Signature</span>
                  </div>

                  {/* Veg / Non-Veg Indicator */}
                  <div className="absolute top-3 right-3 p-1 bg-black/70 backdrop-blur-md rounded border border-white/10">
                    {dish.isVeg ? (
                      <span className="flex items-center justify-center w-4 h-4 border border-emerald-500 rounded-sm">
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      </span>
                    ) : (
                      <span className="flex items-center justify-center w-4 h-4 border border-rose-500 rounded-sm">
                        <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                      </span>
                    )}
                  </div>

                  {/* Category Pill */}
                  <div className="absolute bottom-3 left-3 text-[11px] font-medium text-luna-creamMuted uppercase tracking-wider">
                    {dish.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-serif text-lg font-bold text-luna-cream group-hover:text-luna-gold transition-colors duration-300 line-clamp-1">
                        {dish.name}
                      </h3>
                    </div>
                    <p className="text-xs text-zinc-300 leading-relaxed line-clamp-3 mb-3">
                      {dish.description}
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedDish(dish);
                      }}
                      className="inline-flex items-center gap-1 text-[11px] text-luna-gold hover:text-luna-goldHover font-medium transition-colors"
                    >
                      <Info className="w-3 h-3" />
                      <span>View details & notes</span>
                    </button>
                  </div>

                  <div className="pt-4 border-t border-luna-border/60 flex items-center justify-between mt-4">
                    <span className="font-serif text-xl font-bold text-luna-gold">
                      ₹{dish.price.toLocaleString('en-IN')}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-amber-400 bg-black/40 px-2 py-1 rounded border border-amber-400/20">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{dish.rating ? dish.rating.toFixed(1) : '4.8'}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* View Full Menu CTA */}
        <div className="mt-16 text-center">
          <a
            href="#menu"
            id="view-full-menu-btn"
            className="inline-flex items-center gap-3 px-8 py-4 text-xs font-semibold uppercase tracking-luxury text-luna-cream bg-luna-surface hover:bg-luna-gold hover:text-luna-bg border border-luna-border hover:border-luna-gold transition-all duration-300 shadow-md group"
          >
            <span>View Full Menu</span>
            <ArrowRight className="w-4 h-4 text-luna-gold group-hover:text-luna-bg group-hover:translate-x-1 transition-all" />
          </a>
        </div>
      </div>

      {/* Signature Dish Detail Modal */}
      <DishDetailModal
        item={selectedDish}
        isOpen={Boolean(selectedDish)}
        onClose={() => setSelectedDish(null)}
      />
    </section>
  );
};

export default SignatureDishes;
