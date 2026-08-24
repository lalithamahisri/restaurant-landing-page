const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema(
  {
    reservationId: {
      type: String,
      unique: true,
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, 'Guest name is required'],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Contact phone number is required'],
      trim: true,
      validate: {
        validator: function (v) {
          if (!v) return false;
          const cleaned = v.trim().replace(/[\s\-\(\)]/g, '');
          return /^(?:\+91|91|0)?[6-9]\d{9}$/.test(cleaned);
        },
        message: 'Please provide a valid 10-digit Indian phone number (with optional +91 prefix)',
      },
    },
    date: {
      type: Date,
      required: [true, 'Reservation date is required'],
    },
    time: {
      type: String,
      required: [true, 'Reservation time is required'],
      trim: true,
    },
    guests: {
      type: Number,
      required: [true, 'Number of guests is required'],
      min: [1, 'At least 1 guest required'],
      max: [20, 'For groups larger than 20, please contact restaurant directly'],
    },
    specialRequest: {
      type: String,
      trim: true,
      default: '',
    },
    depositAmount: {
      type: Number,
      default: 0,
    },
    currency: {
      type: String,
      default: 'INR',
    },
    paymentStatus: {
      type: String,
      enum: ['paid', 'refunded', 'pending', 'waived'],
      default: 'paid',
    },
    paymentMethod: {
      type: String,
      enum: ['card', 'upi', 'cash'],
      default: 'card',
    },
    paymentDetails: {
      transactionId: { type: String },
      cardBrand: { type: String }, // 'Visa', 'Mastercard', 'Amex', 'RuPay', 'Card'
      cardLast4: { type: String },
      cardHolder: { type: String },
      paidAt: { type: Date },
    },
    cancellationReason: {
      type: String,
      trim: true,
      default: '',
    },
    cancelledAt: {
      type: Date,
    },
    refundDetails: {
      refundId: { type: String },
      refundAmount: { type: Number },
      refundStatus: { type: String, enum: ['processed', 'initiated', 'none'], default: 'none' },
      refundedAt: { type: Date },
    },
    status: {
      type: String,
      enum: ['confirmed', 'cancelled'],
      default: 'confirmed',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Reservation', reservationSchema);
