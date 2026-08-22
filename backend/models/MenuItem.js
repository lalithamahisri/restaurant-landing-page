const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide dish name'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide dish description'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Please provide dish price'],
      min: [0, 'Price must be greater than or equal to 0'],
    },
    category: {
      type: String,
      required: [true, 'Please provide dish category'],
      enum: [
        'Starters',
        'Soups',
        'Salads',
        'Main Course',
        'Indian Gourmet',
        'Pizza',
        'Pasta',
        'Desserts',
        'Beverages',
      ],
    },
    image: {
      type: String,
      required: [true, 'Please provide dish image URL'],
    },
    isVeg: {
      type: Boolean,
      default: false,
    },
    isPopular: {
      type: Boolean,
      default: false,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    rating: {
      type: Number,
      default: 4.5,
      min: 1,
      max: 5,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('MenuItem', menuItemSchema);
