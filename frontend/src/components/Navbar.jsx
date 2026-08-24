import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar, UtensilsCrossed } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Determine active section
      const sections = ['home', 'signatures', 'menu', 'about', 'gallery', 'reviews', 'reservation', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Signatures', href: '#signatures', id: 'signatures' },
    { name: 'Menu', href: '#menu', id: 'menu' },
    { name: 'Story', href: '#about', id: 'about' },
    { name: 'Gallery', href: '#gallery', id: 'gallery' },
    { name: 'Reviews', href: '#reviews', id: 'reviews' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-luna-bg/90 backdrop-blur-md border-b border-luna-border/60 py-3 shadow-xl'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="group flex items-center gap-2">
            <span className="font-serif text-2xl sm:text-3xl tracking-widest font-bold text-luna-cream group-hover:text-luna-gold transition-colors duration-300">
              LUNA
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-luna-gold animate-pulse"></span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-xs uppercase tracking-luxury font-medium transition-all duration-300 relative py-1 ${
                  activeSection === link.id
                    ? 'text-luna-gold font-semibold'
                    : 'text-luna-creamMuted hover:text-luna-gold'
                }`}
              >
                {link.name}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-luna-gold transition-all duration-300"></span>
                )}
              </a>
            ))}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#reservation"
              onClick={() => {
                const manageTab = document.getElementById('tab-manage-booking');
                if (manageTab) manageTab.click();
              }}
              id="nav-manage-btn"
              className="px-4 py-2 text-xs uppercase tracking-luxury text-luna-cream hover:text-luna-gold border border-luna-border hover:border-luna-gold/40 transition-colors rounded-sm"
            >
              Cancel / Find Booking
            </a>

            <a
              href="#reservation"
              onClick={() => {
                const bookTab = document.getElementById('tab-book-table');
                if (bookTab) bookTab.click();
              }}
              id="nav-reserve-btn"
              className="relative inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-luxury text-luna-bg bg-luna-gold hover:bg-luna-goldHover transition-all duration-300 shadow-md hover:shadow-gold-glow group overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5" />
                Reserve a Table
              </span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-3 lg:hidden">
            <a
              href="#reservation"
              className="sm:hidden px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-luna-bg bg-luna-gold rounded-sm"
            >
              Reserve
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-luna-cream hover:text-luna-gold focus:outline-none transition-colors"
              aria-label="Toggle navigation menu"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-full bg-luna-surface/95 backdrop-blur-xl border-b border-luna-border shadow-2xl transition-all duration-300">
          <div className="px-6 py-8 space-y-4 max-w-md mx-auto">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2 text-sm uppercase tracking-luxury ${
                  activeSection === link.id
                    ? 'text-luna-gold font-semibold pl-2 border-l-2 border-luna-gold'
                    : 'text-luna-cream/80 hover:text-luna-gold pl-2'
                }`}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 border-t border-luna-border space-y-2">
              <a
                href="#reservation"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setTimeout(() => {
                    const bookTab = document.getElementById('tab-book-table');
                    if (bookTab) bookTab.click();
                  }, 100);
                }}
                className="w-full flex items-center justify-center gap-2 py-3 text-xs uppercase tracking-widest font-semibold text-luna-bg bg-luna-gold hover:bg-luna-goldHover transition-colors"
              >
                <Calendar className="w-4 h-4" />
                Reserve a Table
              </a>

              <a
                href="#reservation"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setTimeout(() => {
                    const manageTab = document.getElementById('tab-manage-booking');
                    if (manageTab) manageTab.click();
                  }, 100);
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 text-xs uppercase tracking-widest text-luna-cream hover:text-luna-gold border border-luna-border transition-colors"
              >
                Cancel / Find Booking
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
