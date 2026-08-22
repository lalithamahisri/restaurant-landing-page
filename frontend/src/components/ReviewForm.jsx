import React, { useState } from 'react';
import { Star, X, CheckCircle, AlertCircle, Send } from 'lucide-react';
import { createReview } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';

const ReviewForm = ({ isOpen, onClose, onReviewSubmitted }) => {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [tag, setTag] = useState('Verified Diner');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!comment.trim()) {
      setError('Please write a brief comment regarding your dining experience.');
      return;
    }
    if (rating < 1 || rating > 5) {
      setError('Please select a star rating between 1 and 5.');
      return;
    }

    try {
      setSubmitting(true);
      const res = await createReview({
        name: name.trim(),
        rating,
        comment: comment.trim(),
        tag: tag || 'Verified Diner',
      });

      if (res.success) {
        setSuccess(true);
        setTimeout(() => {
          setSuccess(false);
          setName('');
          setComment('');
          setRating(5);
          onReviewSubmitted();
          onClose();
        }, 1800);
      } else {
        setError(res.message || 'Failed to submit review.');
      }
    } catch (err) {
      console.error('Review submit error:', err);
      setError(err.response?.data?.message || 'Error submitting review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-luna-card border border-luna-border rounded-sm shadow-2xl p-6 sm:p-8"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-luna-gold transition-colors"
            aria-label="Close review dialog"
            id="close-review-modal-btn"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="text-center mb-6">
            <h3 className="font-serif text-2xl font-bold text-luna-cream uppercase tracking-wide">
              Share Your Experience
            </h3>
            <p className="text-xs text-luna-mutedText mt-1">
              Your feedback inspires our culinary artisans and hospitality team.
            </p>
          </div>

          {success ? (
            <div className="py-8 text-center space-y-3">
              <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
              <h4 className="font-serif text-xl text-luna-cream font-semibold">
                Thank You for Your Review!
              </h4>
              <p className="text-xs text-luna-creamMuted">
                Your feedback has been published to our guest reflections.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="flex items-center gap-2 p-3 text-xs text-rose-300 bg-rose-950/40 border border-rose-900/50 rounded">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Name */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-luxury text-luna-cream mb-1.5">
                  Your Full Name <span className="text-luna-gold">*</span>
                </label>
                <input
                  type="text"
                  required
                  id="review-name-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Siddharth Varma"
                  className="w-full bg-luna-surface border border-luna-border focus:border-luna-gold px-3.5 py-2.5 rounded-sm text-sm text-luna-cream placeholder-zinc-500 focus:outline-none transition-colors"
                />
              </div>

              {/* Star Rating Selector */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-luxury text-luna-cream mb-1.5">
                  Your Overall Rating <span className="text-luna-gold">*</span>
                </label>
                <div className="flex items-center gap-2 py-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                      className="p-1 text-amber-400 focus:outline-none hover:scale-125 transition-transform"
                      aria-label={`Rate ${star} Stars`}
                    >
                      <Star
                        className={`w-7 h-7 ${
                          (hoverRating || rating) >= star
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-zinc-600'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-3 text-xs font-serif text-luna-gold font-bold">
                    {rating} of 5 Stars
                  </span>
                </div>
              </div>

              {/* Dining Occasion / Tag */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-luxury text-luna-cream mb-1.5">
                  Dining Occasion (Optional)
                </label>
                <select
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                  className="w-full bg-luna-surface border border-luna-border focus:border-luna-gold px-3.5 py-2.5 rounded-sm text-xs text-luna-cream focus:outline-none"
                >
                  <option value="Verified Diner">Casual Fine Dining</option>
                  <option value="Celebrated Anniversary">Anniversary / Romance</option>
                  <option value="Birthday Dinner">Birthday Celebration</option>
                  <option value="Private Dining">Business / Private Gathering</option>
                  <option value="Weekend Gourmet">Weekend Tasting</option>
                </select>
              </div>

              {/* Review Comment */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-luxury text-luna-cream mb-1.5">
                  Review Details <span className="text-luna-gold">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  id="review-comment-input"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tell us about the flavors, service, ambience, or your favorite dish..."
                  className="w-full bg-luna-surface border border-luna-border focus:border-luna-gold px-3.5 py-2.5 rounded-sm text-xs sm:text-sm text-luna-cream placeholder-zinc-500 focus:outline-none transition-colors"
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  id="submit-review-btn"
                  className="w-full flex items-center justify-center gap-2 py-3 px-6 bg-luna-gold hover:bg-luna-goldHover disabled:opacity-50 text-luna-bg font-semibold text-xs uppercase tracking-luxury transition-all shadow-md"
                >
                  <Send className="w-3.5 h-3.5" />
                  {submitting ? 'Publishing Review...' : 'Submit Review'}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ReviewForm;
