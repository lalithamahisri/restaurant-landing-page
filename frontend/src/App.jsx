import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SignatureDishes from './components/SignatureDishes';
import Menu from './components/Menu';
import About from './components/About';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Reservation from './components/Reservation';
import Location from './components/Location';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-luna-bg text-luna-cream font-sans antialiased selection:bg-luna-gold selection:text-luna-bg flex flex-col">
      {/* Sticky Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Signature Dishes */}
        <SignatureDishes />

        {/* 3. Full A La Carte Dynamic Menu */}
        <Menu />

        {/* 4. Our Story / About */}
        <About />

        {/* 5. Asymmetric Visual Gallery */}
        <Gallery />

        {/* 7. Customer Reviews & Guest Reflections */}
        <Reviews />

        {/* 8. Table Reservation & Real-Time Availability */}
        <Reservation />

        {/* 9. Location, Hours & Contact */}
        <Location />

        {/* 10. Atmospheric Final CTA */}
        <FinalCTA />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
