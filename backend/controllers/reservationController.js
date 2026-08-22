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

// @desc    Create a new table reservation
// @route   POST /api/reservations
// @access  Public
exports.createReservation = async (req, res) => {
  try {
    const { name, phone, date, time, guests, specialRequest } = req.body;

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

    const reservation = await Reservation.create({
      reservationId,
      name: name.trim(),
      phone: phone.trim(),
      date: new Date(date),
      time: time.trim(),
      guests: guestCount,
      specialRequest: specialRequest ? specialRequest.trim() : '',
      status: 'confirmed',
    });

    return res.status(201).json({
      success: true,
      message: 'Table reserved successfully at LUNA.',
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

// @desc    Get reservation by ID
// @route   GET /api/reservations/:id
// @access  Public
exports.getReservationById = async (req, res) => {
  try {
    const { id } = req.params;
    const reservation = await Reservation.findOne({
      $or: [{ reservationId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }],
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
