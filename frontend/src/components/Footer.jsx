import React, { useState } from 'react';
import { ArrowUp, Instagram, Facebook, Twitter, Send, Check } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 3000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#080809] border-t border-luna-border text-luna-cream pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-luna-border/60">
          
          {/* Column 1: Brand & Philosophy (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" className="flex items-center gap-2">
              <span className="font-serif text-3xl tracking-widest font-bold text-luna-cream">
                LUNA
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-luna-gold"></span>
            </a>
            <p className="text-xs sm:text-sm text-luna-mutedText leading-relaxed max-w-sm">
              A contemporary temple of Mediterranean gastronomy, hand-rolled pasta, and sensory fine dining in Jubilee Hills, Hyderabad.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-luna-surface border border-luna-border hover:border-luna-gold text-luna-creamMuted hover:text-luna-gold flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-luna-surface border border-luna-border hover:border-luna-gold text-luna-creamMuted hover:text-luna-gold flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-luna-surface border border-luna-border hover:border-luna-gold text-luna-creamMuted hover:text-luna-gold flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif text-sm font-bold uppercase tracking-luxury text-luna-gold">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-luna-creamMuted">
              <li><a href="#home" className="hover:text-luna-gold transition-colors">Home</a></li>
              <li><a href="#signatures" className="hover:text-luna-gold transition-colors">Our Signatures</a></li>
              <li><a href="#menu" className="hover:text-luna-gold transition-colors">A La Carte Menu</a></li>
              <li><a href="#about" className="hover:text-luna-gold transition-colors">Our Story</a></li>
              <li><a href="#gallery" className="hover:text-luna-gold transition-colors">Visual Gallery</a></li>
              <li><a href="#reviews" className="hover:text-luna-gold transition-colors">Guest Reviews</a></li>
            </ul>
          </div>

          {/* Column 3: Dining & Hours (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-sm font-bold uppercase tracking-luxury text-luna-gold">
              Dining Hours
            </h4>
            <div className="text-xs text-luna-mutedText space-y-2">
              <p><strong className="text-luna-cream">Lunch:</strong> 12:00 PM – 03:30 PM</p>
              <p><strong className="text-luna-cream">Dinner:</strong> 07:00 PM – 11:30 PM</p>
              <p className="pt-2 text-[11px] text-zinc-400">
                Plot 482, Road 36, Jubilee Hills,<br />
                Hyderabad 500033
              </p>
              <p className="text-luna-gold font-medium">+91 40 2345 6789</p>
            </div>
          </div>

          {/* Column 4: Newsletter & Exclusive Invitations (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-sm font-bold uppercase tracking-luxury text-luna-gold">
              Private Gastronomy Club
            </h4>
            <p className="text-xs text-luna-mutedText leading-relaxed">
              Subscribe for seasonal menu previews, sommelier wine tastings, and chef table invitations.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 p-2.5 bg-emerald-950/40 border border-emerald-500/40 rounded text-emerald-400 text-xs">
                <Check className="w-4 h-4" />
                <span>Thank you for subscribing!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email..."
                  className="w-full bg-luna-surface border border-luna-border focus:border-luna-gold pl-3 pr-10 py-2.5 rounded-sm text-xs text-luna-cream placeholder-zinc-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1/2 -translate-y-1/2 p-1.5 bg-luna-gold text-luna-bg hover:bg-luna-goldHover rounded-sm transition-colors"
                  aria-label="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-luna-mutedText">
          <p>© {new Date().getFullYear()} LUNA Restaurant & Fine Dining. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Crafted for culinary connoisseurs</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-luna-gold hover:text-luna-goldHover transition-colors uppercase tracking-widest text-[11px]"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
