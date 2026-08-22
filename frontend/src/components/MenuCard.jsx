import React, { useState } from 'react';
import { Star, Sparkles, CheckCircle2, Eye, Info } from 'lucide-react';
import { motion } from 'framer-motion';

const MenuCard = ({ item, onSelectDish }) => {
  const [imgSrc, setImgSrc] = useState(item.image);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35 }}
      onClick={() => onSelectDish && onSelectDish(item)}
      className="group bg-luna-card/95 rounded-sm border border-luna-border/80 hover:border-luna-gold/60 transition-all duration-300 flex flex-col justify-between overflow-hidden hover:shadow-luxury hover:-translate-y-1 cursor-pointer"
    >
      <div>
        {/* Card Image */}
        <div className="relative h-52 w-full overflow-hidden bg-luna-surface">
          <img
            src={imgSrc}
            alt={item.name}
            onError={() => {
              setImgSrc('https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80');
            }}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

          {/* Quick View Hover Button */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30 pointer-events-none">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/80 text-luna-gold text-xs font-semibold uppercase tracking-wider rounded border border-luna-gold/50 shadow-lg backdrop-blur-md">
              <Eye className="w-3.5 h-3.5" />
              View Full Details
            </span>
          </div>

          {/* Badges Overlay */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-2 pointer-events-none">
            {item.isPopular && (
              <span className="flex items-center gap-1 px-2 py-0.5 bg-black/85 backdrop-blur-md border border-luna-gold/50 rounded text-[10px] font-semibold text-luna-gold uppercase tracking-wider">
                <Sparkles className="w-3 h-3 text-luna-gold" />
                Popular
              </span>
            )}
            <span className="px-2 py-0.5 bg-black/75 backdrop-blur-md rounded text-[10px] font-medium text-luna-creamMuted uppercase tracking-wider border border-white/10">
              {item.category}
            </span>
          </div>

          {/* Veg / Non-Veg Indicator */}
          <div className="absolute top-3 right-3 p-1.5 bg-black/85 backdrop-blur-md rounded border border-white/10 pointer-events-none">
            {item.isVeg ? (
              <span
                className="flex items-center justify-center w-3.5 h-3.5 border border-emerald-500 rounded-sm"
                title="Vegetarian"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              </span>
            ) : (
              <span
                className="flex items-center justify-center w-3.5 h-3.5 border border-rose-500 rounded-sm"
                title="Non-Vegetarian"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
              </span>
            )}
          </div>

          {/* Availability badge */}
          {item.isAvailable && (
            <div className="absolute bottom-2.5 right-3 flex items-center gap-1 text-[10px] text-emerald-400 font-medium bg-black/70 px-2 py-0.5 rounded backdrop-blur-sm">
              <CheckCircle2 className="w-3 h-3" />
              <span>Available</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-baseline justify-between gap-2 mb-2">
            <h3 className="font-serif text-base sm:text-lg font-bold text-luna-cream group-hover:text-luna-gold transition-colors duration-300 line-clamp-1">
              {item.name}
            </h3>
          </div>

          {/* Clear & legible description */}
          <p className="text-xs text-zinc-300/90 leading-relaxed line-clamp-3 min-h-[50px]">
            {item.description}
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectDish && onSelectDish(item);
            }}
            className="mt-2 inline-flex items-center gap-1 text-[11px] text-luna-gold hover:text-luna-goldHover font-medium transition-colors"
          >
            <Info className="w-3 h-3" />
            <span>Read full description & notes</span>
          </button>
        </div>
      </div>

      {/* Footer / Price & Rating */}
      <div className="p-5 pt-0">
        <div className="pt-3 border-t border-luna-border/60 flex items-center justify-between">
          <div className="flex items-baseline gap-1">
            <span className="font-serif text-lg sm:text-xl font-bold text-luna-gold">
              ₹{item.price.toLocaleString('en-IN')}
            </span>
          </div>

          <div className="flex items-center gap-1 text-xs text-amber-400">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="font-medium text-luna-cream">{item.rating ? item.rating.toFixed(1) : '4.8'}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MenuCard;
