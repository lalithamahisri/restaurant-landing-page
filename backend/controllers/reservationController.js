const Reservation = require('../models/Reservation');

const ALL_TIME_SLOTS = [
  '12:00 PM',
  '12:30 PM',
  '01:00 PM',
  '01:30 PM',
  '02:00 PM',
  '02:30 PM',
  '07:00 PM',
  '07:30 PM',
  '08:00 PM',
  '08:30 PM',
  '09:00 PM',
  '09:30 PM',
  '10:00 PM',
];

// Maximum reservations permitted per time slot
const getCapacityPerSlot = () => {
  return parseInt(process.env.MAX_RESERVATIONS_PER_SLOT || process.env.RESTAURANT_CAPACITY_PER_SLOT, 10) || 8;
};

// Helper: Parse date and 12h/24h time string into exact local Date object
const parseReservationDateTime = (dateStr, timeStr) => {
  if (!dateStr || !timeStr) return new Date(NaN);

  let year, monthIndex, day;
  if (typeof dateStr === 'string' && /^\d{4}-\d{2}-\d{2}/.test(dateStr)) {
    const parts = dateStr.split('T')[0].split('-');
    year = parseInt(parts[0], 10);
    monthIndex = parseInt(parts[1], 10) - 1;
    day = parseInt(parts[2], 10);
  } else {
    const d = new Date(dateStr);
    year = d.getFullYear();
    monthIndex = d.getMonth();
    day = d.getDate();
  }

  let hours = 0;
  let minutes = 0;
  const trimmedTime = timeStr.trim();
  const match12 = trimmedTime.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (match12) {
    let h = parseInt(match12[1], 10);
    const m = parseInt(match12[2], 10);
    const meridian = match12[3].toUpperCase();
    if (meridian === 'PM' && h < 12) h += 12;
    if (meridian === 'AM' && h === 12) h = 0;
    hours = h;
    minutes = m;
  } else {
    const match24 = trimmedTime.match(/^(\d{1,2}):(\d{2})$/);
    if (match24) {
      hours = parseInt(match24[1], 10);
      minutes = parseInt(match24[2], 10);
    }
  }

  return new Date(year, monthIndex, day, hours, minutes, 0, 0);
};

// Helper: Check if requested reservation time is in the past
const isPastReservationTime = (dateStr, timeStr) => {
  const targetDate = parseReservationDateTime(dateStr, timeStr);
  if (isNaN(targetDate.getTime())) return true;
  return targetDate.getTime() < Date.now();
};

// Helper: Validate reservation date and time
const validateReservationDateTime = (dateStr, timeStr) => {
  if (!dateStr || !timeStr) {
    return { isValid: false, message: 'Date and time are required.' };
  }
  if (isPastReservationTime(dateStr, timeStr)) {
    return { isValid: false, message: 'Please select a future reservation time.' };
  }
  return { isValid: true, dateTime: parseReservationDateTime(dateStr, timeStr) };
};

// Helper: Normalize date to midnight local day boundary for day query
const getDateRange = (dateStr) => {
  let year, monthIndex, day;
  if (typeof dateStr === 'string' && /^\d{4}-\d{2}-\d{2}/.test(dateStr)) {
    const parts = dateStr.split('T')[0].split('-');
    year = parseInt(parts[0], 10);
    monthIndex = parseInt(parts[1], 10) - 1;
    day = parseInt(parts[2], 10);
  } else {
    const d = new Date(dateStr);
    year = d.getFullYear();
    monthIndex = d.getMonth();
    day = d.getDate();
  }

  const startOfDay = new Date(year, monthIndex, day, 0, 0, 0, 0);
  const endOfDay = new Date(year, monthIndex, day, 23, 59, 59, 999);
  return { startOfDay, endOfDay };
};

// Helper: Generate unique reservation ID e.g. RS48291
const generateReservationId = () => {
  const randomNum = Math.floor(10000 + Math.random() * 90000);
  return `RS${randomNum}`;
};

// Helper: Detect card brand
const getCardBrand = (cardNumber) => {
  const clean = cardNumber.replace(/\D/g, '');
  if (/^4/.test(clean)) return 'Visa';
  if (/^(5[1-5]|2[2-7])/.test(clean)) return 'Mastercard';
  if (/^3[47]/.test(clean)) return 'American Express';
  if (/^(60|65|81|82|508)/.test(clean)) return 'RuPay';
  return 'Card';
};

// Helper: Generate transaction and refund IDs
const generateTxnId = () => {
  return `TXN_LUNA_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}`;
};

const generateRefundId = () => {
  return `REF_LUNA_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}`;
};

// Deposit amount per guest in INR (Nominal reservation guarantee)
const DEPOSIT_PER_GUEST = 100;

// @desc    Check table availability for a date/time/guests
// @route   GET /api/reservations/availability
// @access  Public
exports.checkAvailability = async (req, res) => {
  try {
    const { date, time, guests } = req.query;

    if (!date || !time) {
      return res.status(400).json({
        success: false,
        message: 'Date and time are required to check table availability.',
      });
    }

    // Backend validation: reject past dates/times
    const validation = validateReservationDateTime(date, time);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: validation.message,
      });
    }

    const guestCount = parseInt(guests, 10) || 2;
    const capacity = getCapacityPerSlot();
    const { startOfDay, endOfDay } = getDateRange(date);

    // Find all confirmed reservations on that day
    const dayReservations = await Reservation.find({
      date: { $gte: startOfDay, $lte: endOfDay },
      status: 'confirmed',
    });

    // Count reservations for the requested time
    const countForRequestedTime = dayReservations.filter(
      (r) => r.time.toLowerCase() === time.trim().toLowerCase()
    ).length;

    const isAvailable = countForRequestedTime < capacity;
    const remainingTables = Math.max(0, capacity - countForRequestedTime);

    // Calculate status for standard time slots, marking past slots as unavailable
    const slotSuggestions = ALL_TIME_SLOTS.map((slot) => {
      const isPast = isPastReservationTime(date, slot);
      const slotBookings = dayReservations.filter(
        (r) => r.time.toLowerCase() === slot.toLowerCase()
      ).length;
      const slotAvailable = !isPast && slotBookings < capacity;

      return {
        time: slot,
        available: slotAvailable,
        isPast,
        remainingTables: isPast ? 0 : Math.max(0, capacity - slotBookings),
      };
    });

    return res.status(200).json({
      success: true,
      data: {
        isAvailable,
        remainingTables,
        requestedSlot: {
          date,
          time,
          guests: guestCount,
        },
        nearbySlots: slotSuggestions,
      },
    });
  } catch (error) {
    console.error('Error in checkAvailability:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to verify table availability.',
      error: error.message,
    });
  }
};

// @desc    Create a new table reservation with card deposit payment
// @route   POST /api/reservations
// @access  Public
exports.createReservation = async (req, res) => {
  try {
    const {
      name,
      phone,
      date,
      time,
      guests,
      specialRequest,
      payment,
    } = req.body;

    if (!name || !phone || !date || !time || !guests) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required reservation details: name, phone, date, time, guests.',
      });
    }

    // Backend validation: Indian mobile phone number (10 digits with optional +91 prefix)
    const cleanedPhone = phone.trim().replace(/[\s\-\(\)]/g, '');
    const isPhoneValid = /^(?:\+91|91|0)?[6-9]\d{9}$/.test(cleanedPhone);
    if (!isPhoneValid) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid 10-digit Indian phone number (e.g. 98765 43210 or +91 98765 43210).',
      });
    }

    // Backend validation: reject past dates/times
    const validation = validateReservationDateTime(date, time);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: validation.message,
      });
    }

    const guestCount = parseInt(guests, 10);
    if (isNaN(guestCount) || guestCount < 1 || guestCount > 20) {
      return res.status(400).json({
        success: false,
        message: 'Number of guests must be between 1 and 20.',
      });
    }

    // Card Payment Validation
    if (!payment || !payment.cardNumber || !payment.cardHolder || !payment.cardExpiry || !payment.cardCvv) {
      return res.status(400).json({
        success: false,
        message: 'Card payment details are required to secure table reservation deposit.',
      });
    }

    const cleanCardNumber = payment.cardNumber.replace(/\s+/g, '');
    if (!/^\d{13,19}$/.test(cleanCardNumber)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid 16-digit credit or debit card number.',
      });
    }

    if (!/^\d{3,4}$/.test(payment.cardCvv.trim())) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid 3 or 4 digit CVV/CVC security code.',
      });
    }

    if (!/^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(payment.cardExpiry.trim())) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid card expiry date in MM/YY format.',
      });
    }

    const capacity = getCapacityPerSlot();
    const { startOfDay, endOfDay } = getDateRange(date);

    // Verify slot capacity is not exceeded at point of booking
    const existingBookings = await Reservation.countDocuments({
      date: { $gte: startOfDay, $lte: endOfDay },
      time: time.trim(),
      status: 'confirmed',
    });

    if (existingBookings >= capacity) {
      return res.status(409).json({
        success: false,
        message: 'Sorry, this time slot has just reached full capacity. Please select an alternative time.',
      });
    }

    // Generate unique reservation ID
    let reservationId = generateReservationId();
    let isUnique = false;
    while (!isUnique) {
      const existing = await Reservation.findOne({ reservationId });
      if (!existing) {
        isUnique = true;
      } else {
        reservationId = generateReservationId();
      }
    }

    const depositAmount = guestCount * DEPOSIT_PER_GUEST;
    const cardBrand = getCardBrand(cleanCardNumber);
    const cardLast4 = cleanCardNumber.slice(-4);
    const transactionId = generateTxnId();

    const reservation = await Reservation.create({
      reservationId,
      name: name.trim(),
      phone: phone.trim(),
      date: new Date(date),
      time: time.trim(),
      guests: guestCount,
      specialRequest: specialRequest ? specialRequest.trim() : '',
      depositAmount,
      currency: 'INR',
      paymentStatus: 'paid',
      paymentMethod: 'card',
      paymentDetails: {
        transactionId,
        cardBrand,
        cardLast4,
        cardHolder: payment.cardHolder.trim(),
        paidAt: new Date(),
      },
      status: 'confirmed',
    });

    return res.status(201).json({
      success: true,
      message: `Table reserved successfully at LUNA. ₹${depositAmount.toLocaleString('en-IN')} deposit charged to card ending in ${cardLast4}.`,
      data: reservation,
    });
  } catch (error) {
    console.error('Error in createReservation:', error);
    return res.status(500).json({
      success: false,
      message: 'Unable to complete reservation.',
      error: error.message,
    });
  }
};

// @desc    Lookup a reservation by reservationId and/or phone
// @route   POST /api/reservations/lookup
// @access  Public
exports.lookupReservation = async (req, res) => {
  try {
    const { reservationId, phone } = req.body;

    if (!reservationId && !phone) {
      return res.status(400).json({
        success: false,
        message: 'Please provide either a Reservation ID or contact Phone number to find your booking.',
      });
    }

    const query = {};
    if (reservationId) {
      query.reservationId = reservationId.trim().toUpperCase();
    }
    if (phone) {
      const cleaned = phone.trim().replace(/[\s\-\(\)]/g, '');
      const last10 = cleaned.slice(-10);
      query.phone = { $regex: last10, $options: 'i' };
    }

    const reservation = await Reservation.findOne(query).sort({ createdAt: -1 });

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: 'No reservation found matching the provided details. Please check your reservation ID or phone number.',
      });
    }

    return res.status(200).json({
      success: true,
      data: reservation,
    });
  } catch (error) {
    console.error('Error in lookupReservation:', error);
    return res.status(500).json({
      success: false,
      message: 'Error looking up reservation details.',
      error: error.message,
    });
  }
};

// @desc    Cancel an existing reservation and process refund
// @route   POST /api/reservations/:id/cancel
// @access  Public
exports.cancelReservation = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason, phone } = req.body;

    // Support both custom reservationId (e.g. RS48291) or mongo _id
    const query = {
      $or: [{ reservationId: id.toUpperCase() }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }],
    };

    const reservation = await Reservation.findOne(query);

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: `Reservation '${id}' not found. Please verify your reservation ID.`,
      });
    }

    // Optional phone security verification if phone is provided
    if (phone) {
      const cleanedInput = phone.trim().replace(/[\s\-\(\)]/g, '').slice(-10);
      const cleanedStored = reservation.phone.replace(/[\s\-\(\)]/g, '').slice(-10);
      if (cleanedInput !== cleanedStored) {
        return res.status(403).json({
          success: false,
          message: 'Phone number does not match the reservation contact on file.',
        });
      }
    }

    if (reservation.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'This reservation has already been cancelled.',
        data: reservation,
      });
    }

    const refundAmount = reservation.depositAmount || 0;
    const refundId = generateRefundId();
    const refundedAt = new Date();

    reservation.status = 'cancelled';
    reservation.cancelledAt = refundedAt;
    reservation.cancellationReason = reason ? reason.trim() : 'Guest requested cancellation online';

    if (reservation.depositAmount > 0) {
      reservation.paymentStatus = 'refunded';
      reservation.refundDetails = {
        refundId,
        refundAmount,
        refundStatus: 'processed',
        refundedAt,
      };
    }

    await reservation.save();

    const refundMsg =
      refundAmount > 0
        ? ` Your deposit of ₹${refundAmount.toLocaleString('en-IN')} has been refunded (Ref: ${refundId}) to your card ending in ${reservation.paymentDetails?.cardLast4 || '****'}.`
        : '';

    return res.status(200).json({
      success: true,
      message: `Reservation ${reservation.reservationId} has been successfully cancelled.${refundMsg}`,
      data: reservation,
    });
  } catch (error) {
    console.error('Error in cancelReservation:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to cancel reservation.',
      error: error.message,
    });
  }
};

// @desc    Get reservation by ID
// @route   GET /api/reservations/:id
// @access  Public
exports.getReservationById = async (req, res) => {
  try {
    const { id } = req.params;
    const reservation = await Reservation.findOne({
      $or: [{ reservationId: id.toUpperCase() }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }],
    });

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: 'Reservation not found with given ID.',
      });
    }

    return res.status(200).json({
      success: true,
      data: reservation,
    });
  } catch (error) {
    console.error('Error in getReservationById:', error);
    return res.status(500).json({
      success: false,
      message: 'Error retrieving reservation details.',
      error: error.message,
    });
  }
};

