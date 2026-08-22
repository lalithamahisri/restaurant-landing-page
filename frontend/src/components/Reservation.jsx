import React, { useState } from 'react';
import { Calendar, ShieldCheck, Sparkles, Clock, Wine, Star } from 'lucide-react';
import ReservationForm from './ReservationForm';
import ReservationSuccess from './ReservationSuccess';
import { motion } from 'framer-motion';

const Reservation = () => {
  const [completedReservation, setCompletedReservation] = useState(null);

  const handleReservationSuccess = (reservationData) => {
    setCompletedReservation(reservationData);
  };

  const handleReset = () => {
    setCompletedReservation(null);
  };

  return (
    <section id="reservation" className="py-28 bg-luna-bg relative overflow-hidden">
      {/* Background Image with Dark Gradient for Luxury Depth */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1920&q=80"
          alt="LUNA Dining Atmosphere"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-luna-bg via-luna-bg/80 to-luna-bg"></div>
      </div>

      {/* Decorative center glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-luna-gold/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-luna-surface border border-luna-gold/20 text-luna-gold text-xs uppercase tracking-luxury mb-3">
            <Calendar className="w-3.5 h-3.5 text-luna-gold" />
            <span>Table Reservations</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-luna-cream uppercase">
            Reserve Your Table
          </h2>
          <p className="mt-4 text-sm sm:text-base text-luna-creamMuted font-light tracking-wide">
            Book in advance to secure your preferred dining time and intimate atmosphere.
          </p>
          <div className="w-16 h-0.5 bg-luna-gold/60 mx-auto mt-6"></div>
        </div>

        {/* Content Split: Left info points, Right Interactive Form/Confirmation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Hospitality Guarantee & Highlights */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-luna-card/80 border border-luna-border p-8 rounded-sm shadow-xl">
              <h3 className="font-serif text-2xl font-bold text-luna-cream mb-4">
                The LUNA Hospitality Promise
              </h3>
              <p className="text-xs sm:text-sm text-luna-creamMuted leading-relaxed mb-6 font-light">
                We craft each evening to be an intimate sanctuary. Whether celebrating an anniversary, entertaining clients, or savoring fine wine, our sommelier and culinary brigade ensure perfection.
              </p>

              <div className="space-y-4 text-xs text-luna-creamMuted">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-full bg-luna-surface text-luna-gold border border-luna-gold/30 flex-shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-luna-cream">Instant Real-Time Verification</h4>
                    <p className="text-zinc-400 mt-0.5">Availability is live-checked against confirmed seatings.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-full bg-luna-surface text-luna-gold border border-luna-gold/30 flex-shrink-0">
                    <Wine className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-luna-cream">Sommelier Wine Pairing</h4>
                    <p className="text-zinc-400 mt-0.5">Complimentary wine consultation available for table reservations.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-full bg-luna-surface text-luna-gold border border-luna-gold/30 flex-shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-luna-cream">No Account Required</h4>
                    <p className="text-zinc-400 mt-0.5">Instant booking confirmation code sent directly to your screen.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Phone Assistance */}
            <div className="bg-luna-surface/70 border border-luna-border/80 p-6 rounded-sm text-xs text-center space-y-2">
              <span className="text-luna-mutedText uppercase tracking-wider block">Private Events & Large Parties (20+ Guests)</span>
              <p className="text-sm font-serif font-bold text-luna-gold">
                Call Maître d': +91 40 2345 6789
              </p>
            </div>
          </div>

          {/* Right Column: Dynamic Form / Success View */}
          <div className="lg:col-span-7">
            {completedReservation ? (
              <ReservationSuccess
                reservation={completedReservation}
                onReset={handleReset}
              />
            ) : (
              <ReservationForm onReservationSuccess={handleReservationSuccess} />
            )}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Reservation;
