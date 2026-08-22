import React, { useState } from 'react';
import { Eye, Sparkles, Camera } from 'lucide-react';
import Lightbox from './Lightbox';
import { motion } from 'framer-motion';

const GALLERY_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85',
    title: 'Herb-Crusted Lamb Rack',
    category: 'Cuisine',
    caption: 'Truffled fondant potatoes with infused rosemary jus.',
    span: 'col-span-1 md:col-span-2 md:row-span-2',
    height: 'h-80 md:h-[480px]',
  },
  {
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    title: 'The Main Dining Room',
    category: 'Ambience',
    caption: 'Warm ambient illumination and tailored acoustic design.',
    span: 'col-span-1',
    height: 'h-64 md:h-[228px]',
  },
  {
    src: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80',
    title: 'Lobster Ravioli Saffron Bisque',
    category: 'Handmade Pasta',
    caption: 'Squid ink parcels in decadent saffron cognac reduction.',
    span: 'col-span-1',
    height: 'h-64 md:h-[228px]',
  },
  {
    src: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80',
    title: 'Smoked Rosemary Cocktail',
    category: 'Mixology',
    caption: 'Ignited rosemary cloche with Sicilian blood orange.',
    span: 'col-span-1',
    height: 'h-64 md:h-[228px]',
  },
  {
    src: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    title: '24K Gold Chocolate Fondant',
    category: 'Desserts',
    caption: 'Valrhona Guanaja lava cake with Madagascar vanilla bean.',
    span: 'col-span-1',
    height: 'h-64 md:h-[228px]',
  },
  {
    src: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=1200&q=80',
    title: 'The Sommelier Wine Cellar',
    category: 'Experience',
    caption: 'Over 300 rare vintage bottles from Bordeaux, Tuscany, and Rioja.',
    span: 'col-span-1 md:col-span-2',
    height: 'h-64 md:h-[260px]',
  },
];

const Gallery = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const openLightbox = (index) => {
    setActiveImageIndex(index);
    setLightboxOpen(true);
  };

  const handlePrev = () => {
    setActiveImageIndex((prev) => (prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveImageIndex((prev) => (prev === GALLERY_IMAGES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="gallery" className="py-24 bg-luna-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-luna-surface border border-luna-gold/20 text-luna-gold text-xs uppercase tracking-luxury mb-3">
            <Camera className="w-3.5 h-3.5 text-luna-gold" />
            <span>Visual Journey</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-luna-cream uppercase">
            The LUNA Experience
          </h2>
          <p className="mt-4 text-sm sm:text-base text-luna-creamMuted font-light tracking-wide">
            A glimpse into our cuisine, ambience, and intimate dining atmospheres.
          </p>
          <div className="w-16 h-0.5 bg-luna-gold/60 mx-auto mt-6"></div>
        </div>

        {/* Asymmetric / Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-6">
          {GALLERY_IMAGES.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`group relative rounded-sm overflow-hidden border border-luna-border cursor-pointer ${img.span} ${img.height}`}
              onClick={() => openLightbox(index)}
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                loading="lazy"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300"></div>

              {/* Hover Center Eye Icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="w-12 h-12 rounded-full bg-luna-gold/90 text-luna-bg flex items-center justify-center shadow-gold-glow transform scale-75 group-hover:scale-100 transition-transform duration-300">
                  <Eye className="w-5 h-5" />
                </div>
              </div>

              {/* Bottom Details */}
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-[10px] uppercase tracking-luxury text-luna-gold font-semibold">
                  {img.category}
                </span>
                <h4 className="font-serif text-base sm:text-lg font-bold text-luna-cream mt-0.5">
                  {img.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <Lightbox
        isOpen={lightboxOpen}
        currentIndex={activeImageIndex}
        images={GALLERY_IMAGES}
        onClose={() => setLightboxOpen(false)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
};

export default Gallery;
