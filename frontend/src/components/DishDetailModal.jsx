import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, Sparkles, Utensils, Wine, CheckCircle2, ArrowRight } from 'lucide-react';

const DishDetailModal = ({ item, isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !item) return null;

  const handleReserveClick = () => {
    onClose();
    const reservationSection = document.getElementById('reservation');
    if (reservationSection) {
      reservationSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Curated pairing suggestions based on category
  const getPairingSuggestion = (category, isVeg) => {
    if (category === 'Indian Gourmet') {
      return isVeg
        ? 'Paired best with Royal Saffron Lassi or a crisp dry Riesling'
        : 'Pairs exquisitely with full-bodied Shiraz or Old World Pinot Noir';
    }
    if (category === 'Pasta' || category === 'Pizza') {
      return 'Pairs naturally with Brunello di Montalcino or Chianti Classico';
    }
    if (category === 'Desserts') {
      return 'Accompanied wonderfully by aged Tawny Port or French Espresso';
    }
    if (category === 'Starters' || category === 'Salads') {
      return 'Recommended with Sparkling Franciacorta or Sicilian Blood Orange Elixir';
    }
    return 'Recommended with Sommelier selection vintage Cabernet or Artisanal Mocktails';
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-2xl bg-luna-card border border-luna-gold/40 shadow-2xl rounded-sm overflow-hidden z-10 max-h-[90vh] flex flex-col"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/70 hover:bg-black/90 text-zinc-300 hover:text-white border border-white/20 flex items-center justify-center transition-all cursor-pointer backdrop-blur-md"
            aria-label="Close dish details"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Dish Image Banner */}
          <div className="relative h-64 sm:h-72 w-full bg-luna-surface overflow-hidden shrink-0">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover object-center"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src =
                  'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-luna-card via-black/40 to-transparent"></div>

            {/* Badges on Image */}
            <div className="absolute bottom-4 left-6 flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 bg-black/80 backdrop-blur-md border border-luna-gold/40 rounded text-xs font-semibold text-luna-gold uppercase tracking-wider">
                {item.category}
              </span>
              {item.isPopular && (
                <span className="flex items-center gap-1.5 px-3 py-1 bg-luna-gold/90 text-luna-bg rounded text-xs font-bold uppercase tracking-wider shadow-md">
                  <Sparkles className="w-3.5 h-3.5" />
                  Chef's Signature
                </span>
              )}
            </div>

            {/* Veg / Non-Veg Indicator */}
            <div className="absolute top-4 left-4 p-2 bg-black/80 backdrop-blur-md rounded border border-white/10 flex items-center gap-2">
              {item.isVeg ? (
                <>
                  <span className="flex items-center justify-center w-4 h-4 border border-emerald-500 rounded-sm">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  </span>
                  <span className="text-xs font-medium text-emerald-400">Pure Vegetarian</span>
                </>
              ) : (
                <>
                  <span className="flex items-center justify-center w-4 h-4 border border-rose-500 rounded-sm">
                    <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                  </span>
                  <span className="text-xs font-medium text-rose-400">Non-Vegetarian</span>
                </>
              )}
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1 custom-scrollbar">
            {/* Title & Price Row */}
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 border-b border-luna-border/60 pb-5">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-luna-cream">
                  {item.name}
                </h3>
                <div className="flex items-center gap-2 mt-1.5">
                  <div className="flex items-center gap-1 text-amber-400 text-sm">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="font-bold text-luna-cream">{item.rating ? item.rating.toFixed(1) : '4.9'}</span>
                  </div>
                  <span className="text-zinc-500">•</span>
                  <span className="text-xs text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Freshly Prepared to Order
                  </span>
                </div>
              </div>

              <div className="sm:text-right">
                <span className="text-xs text-luna-creamMuted uppercase tracking-wider block">Price</span>
                <span className="font-serif text-2xl sm:text-3xl font-bold text-luna-gold">
                  ₹{item.price.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Detailed Description */}
            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-luna-gold uppercase tracking-luxury flex items-center gap-2">
                <Utensils className="w-3.5 h-3.5" />
                Culinary Description & Notes
              </h4>
              <p className="text-sm sm:text-base text-zinc-200 leading-relaxed font-normal bg-luna-surface/60 p-4 rounded border border-luna-border/50">
                {item.description}
              </p>
            </div>

            {/* Sommelier & Beverage Pairing */}
            <div className="bg-luna-surface/40 p-4 rounded border border-luna-border/40 flex items-start gap-3">
              <div className="p-2 bg-luna-card rounded text-luna-gold border border-luna-gold/20 shrink-0">
                <Wine className="w-4 h-4" />
              </div>
              <div>
                <h5 className="text-xs font-semibold uppercase tracking-wider text-luna-cream">
                  Beverage & Pairing Recommendation
                </h5>
                <p className="text-xs text-luna-creamMuted mt-1 leading-relaxed">
                  {getPairingSuggestion(item.category, item.isVeg)}
                </p>
              </div>
            </div>
          </div>

          {/* Modal Footer CTA */}
          <div className="p-5 sm:p-6 bg-luna-surface/90 border-t border-luna-border flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
            <p className="text-xs text-luna-mutedText hidden sm:block">
              Experience this masterpiece prepared live by our master chefs.
            </p>
            <button
              onClick={handleReserveClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-luna-gold hover:bg-luna-goldHover text-luna-bg font-semibold text-xs uppercase tracking-luxury rounded-sm shadow-gold-glow transition-all cursor-pointer"
            >
              <span>Reserve a Table to Savor</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default DishDetailModal;
