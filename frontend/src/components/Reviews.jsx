import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, MessageSquarePlus, Quote, Sparkles, User } from 'lucide-react';
import { getReviews } from '../services/api';
import ReviewForm from './ReviewForm';
import { motion, AnimatePresence } from 'framer-motion';

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [stats, setStats] = useState({
    overall: 4.8,
    total: 0,
    categories: { food: 4.9, service: 4.8, ambience: 4.9, value: 4.7 },
  });
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchGuestReviews = async () => {
    try {
      setLoading(true);
      const res = await getReviews();
      if (res.success && res.data) {
        setReviews(res.data);
        if (res.stats) {
          setStats(res.stats);
        }
      }
    } catch (err) {
      console.error('Error fetching reviews:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGuestReviews();
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const currentReview = reviews[currentIndex] || null;

  return (
    <section id="reviews" className="py-24 bg-luna-surface/40 relative overflow-hidden">
      {/* Background accent blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-luna-gold/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-luna-card border border-luna-gold/20 text-luna-gold text-xs uppercase tracking-luxury mb-3">
            <Sparkles className="w-3.5 h-3.5 text-luna-gold" />
            <span>Guest Reflections</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-luna-cream uppercase">
            Words From Our Diners
          </h2>
          <p className="mt-4 text-sm sm:text-base text-luna-creamMuted font-light tracking-wide">
            Honored to craft timeless memories for every palate and celebration.
          </p>
          <div className="w-16 h-0.5 bg-luna-gold/60 mx-auto mt-6"></div>
        </div>

        {/* Rating Breakdown Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          
          {/* Overall Score Box */}
          <div className="lg:col-span-4 bg-luna-card/90 border border-luna-border p-8 rounded-sm text-center flex flex-col justify-center items-center shadow-xl">
            <span className="text-xs uppercase tracking-luxury text-luna-mutedText font-medium mb-1">
              Overall Experience
            </span>
            <div className="font-serif text-5xl sm:text-6xl font-bold text-luna-gold my-2">
              {stats.overall} <span className="text-2xl text-luna-creamMuted font-sans font-light">/ 5</span>
            </div>
            <div className="flex items-center gap-1.5 text-amber-400 my-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-xs text-luna-mutedText mt-2">
              Based on {stats.total || reviews.length} verified culinary guest experiences
            </p>

            <button
              onClick={() => setIsModalOpen(true)}
              id="open-write-review-btn"
              className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 bg-luna-surface hover:bg-luna-gold hover:text-luna-bg text-luna-cream border border-luna-gold/40 text-xs uppercase tracking-luxury transition-all duration-300 shadow-md group"
            >
              <MessageSquarePlus className="w-4 h-4 text-luna-gold group-hover:text-luna-bg" />
              <span>Write a Review</span>
            </button>
          </div>

          {/* Subcategory Scores */}
          <div className="lg:col-span-8 bg-luna-card/90 border border-luna-border p-8 rounded-sm shadow-xl flex flex-col justify-center">
            <h3 className="font-serif text-lg text-luna-cream font-bold mb-6">
              Category Breakdown
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Food */}
              <div>
                <div className="flex justify-between text-xs font-semibold uppercase tracking-wider mb-2">
                  <span className="text-luna-cream">Culinary Flavor & Plating</span>
                  <span className="text-luna-gold">4.9 / 5.0</span>
                </div>
                <div className="w-full bg-luna-surface h-2 rounded-full overflow-hidden border border-white/5">
                  <div className="bg-luna-gold h-full rounded-full" style={{ width: '98%' }}></div>
                </div>
              </div>

              {/* Service */}
              <div>
                <div className="flex justify-between text-xs font-semibold uppercase tracking-wider mb-2">
                  <span className="text-luna-cream">Hospitality & Attentiveness</span>
                  <span className="text-luna-gold">4.8 / 5.0</span>
                </div>
                <div className="w-full bg-luna-surface h-2 rounded-full overflow-hidden border border-white/5">
                  <div className="bg-luna-gold h-full rounded-full" style={{ width: '96%' }}></div>
                </div>
              </div>

              {/* Ambience */}
              <div>
                <div className="flex justify-between text-xs font-semibold uppercase tracking-wider mb-2">
                  <span className="text-luna-cream">Atmosphere & Aesthetics</span>
                  <span className="text-luna-gold">4.9 / 5.0</span>
                </div>
                <div className="w-full bg-luna-surface h-2 rounded-full overflow-hidden border border-white/5">
                  <div className="bg-luna-gold h-full rounded-full" style={{ width: '98%' }}></div>
                </div>
              </div>

              {/* Value */}
              <div>
                <div className="flex justify-between text-xs font-semibold uppercase tracking-wider mb-2">
                  <span className="text-luna-cream">Value & Exclusivity</span>
                  <span className="text-luna-gold">4.7 / 5.0</span>
                </div>
                <div className="w-full bg-luna-surface h-2 rounded-full overflow-hidden border border-white/5">
                  <div className="bg-luna-gold h-full rounded-full" style={{ width: '94%' }}></div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Dynamic Reviews Carousel */}
        {loading ? (
          <div className="max-w-4xl mx-auto bg-luna-card border border-luna-border p-10 rounded-sm h-72 flex flex-col justify-center items-center">
            <div className="w-10 h-10 border-2 border-luna-gold border-t-transparent rounded-full animate-spin"></div>
            <p className="text-xs text-luna-mutedText mt-4 uppercase tracking-widest">Loading reflections...</p>
          </div>
        ) : reviews.length > 0 && currentReview ? (
          <div className="max-w-4xl mx-auto relative">
            <div className="bg-luna-card border border-luna-border rounded-sm p-8 sm:p-12 relative shadow-2xl overflow-hidden min-h-[300px] flex flex-col justify-between">
              
              {/* Decorative Large Background Quote Icon */}
              <Quote className="w-28 h-28 text-white/[0.03] absolute right-6 bottom-4 pointer-events-none -scale-x-100" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentReview._id || currentIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  {/* Star Rating */}
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: currentReview.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="font-serif text-lg sm:text-2xl text-luna-cream italic leading-relaxed font-light">
                    "{currentReview.comment}"
                  </p>

                  {/* Reviewer Profile */}
                  <div className="flex items-center gap-4 pt-4 border-t border-luna-border/60">
                    <div className="w-11 h-11 rounded-full bg-luna-surface border border-luna-gold/40 flex items-center justify-center text-luna-gold font-serif font-bold text-sm tracking-wider shadow-inner shrink-0">
                      {currentReview.name
                        ? currentReview.name
                            .split(' ')
                            .map((n) => n[0])
                            .join('')
                            .substring(0, 2)
                            .toUpperCase()
                        : 'LU'}
                    </div>
                    <div>
                      <h4 className="font-serif text-base font-bold text-luna-cream">
                        {currentReview.name}
                      </h4>
                      <p className="text-xs text-luna-gold font-medium">
                        {currentReview.tag || 'Verified Diner'}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Carousel Controls & Dots */}
              <div className="flex items-center justify-between pt-8 mt-6 border-t border-luna-border/40">
                <div className="flex items-center gap-2">
                  {reviews.map((_, dotIdx) => (
                    <button
                      key={dotIdx}
                      onClick={() => setCurrentIndex(dotIdx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        currentIndex === dotIdx ? 'w-6 bg-luna-gold' : 'w-2 bg-zinc-700 hover:bg-zinc-500'
                      }`}
                      aria-label={`Go to review ${dotIdx + 1}`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handlePrev}
                    id="prev-review-btn"
                    className="p-2.5 rounded-full bg-luna-surface text-luna-cream hover:text-luna-gold border border-luna-border hover:border-luna-gold transition-all"
                    aria-label="Previous Review"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNext}
                    id="next-review-btn"
                    className="p-2.5 rounded-full bg-luna-surface text-luna-cream hover:text-luna-gold border border-luna-border hover:border-luna-gold transition-all"
                    aria-label="Next Review"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          </div>
        ) : (
          <div className="text-center py-12 text-luna-mutedText">
            <p>No reviews yet. Be the first to share your dining experience!</p>
          </div>
        )}

      </div>

      {/* Write a Review Modal */}
      <ReviewForm
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onReviewSubmitted={fetchGuestReviews}
      />
    </section>
  );
};

export default Reviews;
