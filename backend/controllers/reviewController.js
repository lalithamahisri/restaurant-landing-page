const Review = require('../models/Review');

// @desc    Get all reviews with aggregate statistics
// @route   GET /api/reviews
// @access  Public
exports.getReviews = async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });

    const totalReviews = reviews.length;
    const averageRating = totalReviews > 0
      ? (reviews.reduce((acc, r) => acc + r.rating, 0) / totalReviews).toFixed(1)
      : '4.8';

    // Rating breakdown distribution
    const breakdown = {
      5: reviews.filter((r) => r.rating === 5).length,
      4: reviews.filter((r) => r.rating === 4).length,
      3: reviews.filter((r) => r.rating === 3).length,
      2: reviews.filter((r) => r.rating === 2).length,
      1: reviews.filter((r) => r.rating === 1).length,
    };

    const categories = {
      food: 4.9,
      service: 4.8,
      ambience: 4.9,
      value: 4.7,
    };

    return res.status(200).json({
      success: true,
      count: totalReviews,
      stats: {
        overall: parseFloat(averageRating),
        total: totalReviews,
        breakdown,
        categories,
      },
      data: reviews,
    });
  } catch (error) {
    console.error('Error in getReviews:', error);
    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve guest reviews.',
      error: error.message,
    });
  }
};

// @desc    Create a new guest review
// @route   POST /api/reviews
// @access  Public
exports.createReview = async (req, res) => {
  try {
    const { name, rating, comment, image, tag } = req.body;

    if (!name || !rating || !comment) {
      return res.status(400).json({
        success: false,
        message: 'Name, star rating, and review comment are required.',
      });
    }

    const numericRating = Number(rating);
    if (isNaN(numericRating) || numericRating < 1 || numericRating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be a number between 1 and 5.',
      });
    }

    const newReview = await Review.create({
      name: name.trim(),
      rating: numericRating,
      comment: comment.trim(),
      image: image ? image.trim() : '',
      tag: tag || 'Verified Guest',
    });

    return res.status(201).json({
      success: true,
      message: 'Thank you for sharing your experience at LUNA!',
      data: newReview,
    });
  } catch (error) {
    console.error('Error in createReview:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to submit review.',
      error: error.message,
    });
  }
};
