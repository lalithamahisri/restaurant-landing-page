import React from 'react';
import { CheckCircle2, Calendar, Clock, Users, Phone, Sparkles, Utensils, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';

const ReservationSuccess = ({ reservation, onReset }) => {
  if (!reservation) return null;

  const formatDate = (dateStr) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-luna-card border border-luna-gold/40 rounded-sm p-8 sm:p-12 shadow-2xl relative overflow-hidden"
    >
      {/* Decorative Top Accent Glow */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-luna-gold to-transparent"></div>

      {/* Confirmation Header */}
      <div className="text-center space-y-3 pb-8 border-b border-luna-border">
        <div className="w-16 h-16 rounded-full bg-luna-gold/20 text-luna-gold flex items-center justify-center mx-auto border border-luna-gold shadow-gold-glow animate-pulse">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div className="inline-flex items-center gap-1.5 text-xs text-luna-gold uppercase tracking-luxury font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Table Confirmed</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-bold text-luna-cream uppercase tracking-tight">
          Table Reserved
        </h3>
        <p className="text-xs sm:text-sm text-luna-creamMuted max-w-md mx-auto">
          We look forward to hosting you for an extraordinary gastronomic evening at LUNA.
        </p>
      </div>

      {/* Reservation Summary Details Box */}
      <div className="my-8 bg-luna-surface/90 border border-luna-border/80 p-6 sm:p-8 rounded-sm space-y-5">
        
        {/* Reservation ID */}
        <div className="flex items-center justify-between pb-4 border-b border-luna-border">
          <span className="text-xs uppercase tracking-luxury text-luna-mutedText font-semibold">
            Reservation ID
          </span>
          <span className="font-mono text-sm sm:text-base font-bold text-luna-gold bg-black/60 px-3 py-1 rounded border border-luna-gold/30">
            {reservation.reservationId || 'RS48291'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          {/* Guest Name */}
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-luna-card flex items-center justify-center text-luna-gold border border-luna-border flex-shrink-0">
              <Utensils className="w-4 h-4" />
            </span>
            <div>
              <p className="text-[11px] text-luna-mutedText uppercase">Guest Name</p>
              <p className="font-semibold text-luna-cream">{reservation.name}</p>
            </div>
          </div>

          {/* Contact */}
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-luna-card flex items-center justify-center text-luna-gold border border-luna-border flex-shrink-0">
              <Phone className="w-4 h-4" />
            </span>
            <div>
              <p className="text-[11px] text-luna-mutedText uppercase">Contact Phone</p>
              <p className="font-semibold text-luna-cream">{reservation.phone}</p>
            </div>
          </div>

          {/* Date */}
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-luna-card flex items-center justify-center text-luna-gold border border-luna-border flex-shrink-0">
              <Calendar className="w-4 h-4" />
            </span>
            <div>
              <p className="text-[11px] text-luna-mutedText uppercase">Date</p>
              <p className="font-semibold text-luna-cream">{formatDate(reservation.date)}</p>
            </div>
          </div>

          {/* Time & Guests */}
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-luna-card flex items-center justify-center text-luna-gold border border-luna-border flex-shrink-0">
              <Clock className="w-4 h-4" />
            </span>
            <div>
              <p className="text-[11px] text-luna-mutedText uppercase">Time & Party Size</p>
              <p className="font-semibold text-luna-cream">
                {reservation.time} · {reservation.guests} {reservation.guests === 1 ? 'Guest' : 'Guests'}
              </p>
            </div>
          </div>
        </div>

        {/* Special Requests if provided */}
        {reservation.specialRequest && (
          <div className="pt-3 border-t border-luna-border/60 text-xs">
            <span className="text-luna-mutedText uppercase tracking-wider block mb-1">Special Preferences:</span>
            <p className="text-luna-cream italic font-light">"{reservation.specialRequest}"</p>
          </div>
        )}
      </div>

        {/* Essential Dining Etiquette & Grace Period Note */}
      <div className="bg-black/40 border border-white/5 p-4 rounded-sm text-[11px] text-luna-mutedText leading-relaxed space-y-1">
        <p>• We maintain a 15-minute table grace period from your reservation time.</p>
        <p>• Smart casual attire is appreciated for the dinner service.</p>
        <p>• For any changes or dietary alerts, call our maître d' at <span className="text-luna-gold font-medium">+91 40 2345 6789</span>.</p>
      </div>

      {/* Done CTA */}
      <div className="mt-8 text-center">
        <button
          onClick={onReset}
          id="reservation-done-btn"
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-luna-gold hover:bg-luna-goldHover text-luna-bg font-semibold text-xs uppercase tracking-luxury transition-all shadow-md"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Done / Reserve Another</span>
        </button>
      </div>
    </motion.div>
  );
};

export default ReservationSuccess;
