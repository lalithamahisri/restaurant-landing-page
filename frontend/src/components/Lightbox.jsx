import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Lightbox = ({ isOpen, currentIndex, images, onClose, onPrev, onNext }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || !images || images.length === 0) return null;

  const currentImage = images[currentIndex] || images[0];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 sm:p-8"
        onClick={onClose}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-50 p-2.5 rounded-full bg-luna-surface/80 text-luna-cream hover:text-luna-gold border border-luna-border hover:border-luna-gold transition-all"
          aria-label="Close Lightbox"
          id="lightbox-close-btn"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Counter & Title Info */}
        <div className="absolute top-6 left-6 z-50 text-xs text-luna-creamMuted uppercase tracking-luxury bg-luna-surface/80 px-4 py-2 rounded-full border border-luna-border">
          <span>{currentIndex + 1}</span> / <span>{images.length}</span> · <span className="text-luna-gold font-medium">{currentImage.title}</span>
        </div>

        {/* Previous Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          className="absolute left-4 sm:left-8 z-50 p-3 rounded-full bg-luna-surface/80 text-luna-cream hover:text-luna-gold border border-luna-border hover:border-luna-gold transition-all hover:scale-110"
          aria-label="Previous Image"
          id="lightbox-prev-btn"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Center Image Container */}
        <div
          className="relative max-w-5xl max-h-[80vh] w-full flex flex-col items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          <motion.img
            key={currentImage.src}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            src={currentImage.src}
            alt={currentImage.title}
            className="max-h-[75vh] w-auto max-w-full object-contain rounded-sm shadow-2xl border border-luna-border"
          />

          {/* Caption */}
          <div className="mt-4 text-center">
            <h4 className="font-serif text-lg text-luna-cream font-bold">{currentImage.title}</h4>
            <p className="text-xs text-luna-mutedText mt-1">{currentImage.caption}</p>
          </div>
        </div>

        {/* Next Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="absolute right-4 sm:right-8 z-50 p-3 rounded-full bg-luna-surface/80 text-luna-cream hover:text-luna-gold border border-luna-border hover:border-luna-gold transition-all hover:scale-110"
          aria-label="Next Image"
          id="lightbox-next-btn"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
};

export default Lightbox;
