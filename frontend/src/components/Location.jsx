import React from 'react';
import { MapPin, Phone, Mail, Clock, Car, Sparkles, Navigation } from 'lucide-react';
import { motion } from 'framer-motion';

const Location = () => {
  return (
    <section id="contact" className="py-24 bg-luna-surface/60 relative border-t border-luna-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-luna-card border border-luna-gold/20 text-luna-gold text-xs uppercase tracking-luxury mb-3">
            <MapPin className="w-3.5 h-3.5 text-luna-gold" />
            <span>Visit Us</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-luna-cream uppercase">
            Location & Hours
          </h2>
          <p className="mt-4 text-sm sm:text-base text-luna-creamMuted font-light tracking-wide">
            Situated in the heart of Jubilee Hills, Hyderabad.
          </p>
          <div className="w-16 h-0.5 bg-luna-gold/60 mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Information Cards Column */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            
            {/* Address */}
            <div className="bg-luna-card border border-luna-border p-6 rounded-sm">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded bg-luna-surface border border-luna-gold/30 text-luna-gold">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-luna-cream">Restaurant Address</h4>
                  <p className="text-xs sm:text-sm text-luna-creamMuted mt-1 leading-relaxed">
                    Plot 482, Road No. 36, Jubilee Hills,<br />
                    Hyderabad, Telangana 500033, India
                  </p>
                </div>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="bg-luna-card border border-luna-border p-6 rounded-sm">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded bg-luna-surface border border-luna-gold/30 text-luna-gold">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="w-full">
                  <h4 className="font-serif text-lg font-bold text-luna-cream">Hours of Service</h4>
                  <div className="mt-2 space-y-1.5 text-xs text-luna-creamMuted">
                    <div className="flex justify-between pb-1 border-b border-luna-border/40">
                      <span>Monday – Thursday:</span>
                      <span className="font-medium text-luna-cream">11:30 AM – 11:00 PM</span>
                    </div>
                    <div className="flex justify-between pb-1 border-b border-luna-border/40">
                      <span>Friday – Sunday:</span>
                      <span className="font-medium text-luna-gold">11:30 AM – 11:30 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Lunch Service:</span>
                      <span className="font-medium text-luna-cream">12:00 PM – 03:30 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Dinner Service:</span>
                      <span className="font-medium text-luna-cream">07:00 PM – 11:30 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Contact & Valet */}
            <div className="bg-luna-card border border-luna-border p-6 rounded-sm space-y-4">
              <div className="flex items-center gap-4">
                <div className="p-2.5 rounded bg-luna-surface border border-luna-gold/30 text-luna-gold">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-luna-cream">Direct Phone</h4>
                  <p className="text-xs text-luna-gold font-medium">+91 40 2345 6789 / +91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-3 border-t border-luna-border/50">
                <div className="p-2.5 rounded bg-luna-surface border border-luna-gold/30 text-luna-gold">
                  <Car className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-luna-cream">Valet Parking</h4>
                  <p className="text-xs text-luna-creamMuted">Complimentary valet parking available at restaurant entrance.</p>
                </div>
              </div>
            </div>

          </div>

          {/* Interactive Dark Map Mockup Column */}
          <div className="lg:col-span-7 bg-luna-card border border-luna-border rounded-sm overflow-hidden relative min-h-[380px] flex flex-col">
            
            {/* Map Frame / Realistic Dark Cartography Design */}
            <div className="relative flex-1 w-full bg-[#151518] overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80"
                alt="Map of Jubilee Hills Hyderabad"
                className="w-full h-full object-cover opacity-35 filter contrast-125 saturate-50 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luna-card via-black/40 to-transparent"></div>

              {/* Pin Marker Pinpoint */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-luna-gold/30 animate-ping absolute -top-1 -left-1"></div>
                  <div className="w-10 h-10 rounded-full bg-luna-gold text-luna-bg flex items-center justify-center font-serif font-bold text-lg shadow-gold-glow relative z-10">
                    L
                  </div>
                </div>
                <div className="mt-2 bg-black/90 backdrop-blur-md px-3 py-1 rounded border border-luna-gold/40 text-center shadow-xl">
                  <span className="font-serif text-xs font-bold text-luna-gold block">LUNA Hyderabad</span>
                  <span className="text-[10px] text-luna-creamMuted">Jubilee Hills</span>
                </div>
              </div>

              {/* Get Directions Floating CTA */}
              <div className="absolute bottom-6 right-6">
                <a
                  href="https://maps.google.com/?q=Jubilee+Hills+Hyderabad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-luna-gold hover:bg-luna-goldHover text-luna-bg font-semibold text-xs uppercase tracking-luxury shadow-xl transition-all"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Location;
