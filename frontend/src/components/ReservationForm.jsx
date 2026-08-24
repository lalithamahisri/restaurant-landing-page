import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Clock,
  Users,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Sparkles,
  ArrowRight,
  User,
  Phone,
  MessageSquare,
  Loader2,
  CalendarDays,
  CreditCard,
  Lock,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { checkTableAvailability, createReservation } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';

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

const DEPOSIT_PER_GUEST = 100;

// Helper: Format a Date object to YYYY-MM-DD in local time
const formatLocalDate = (d) => {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getTodayStr = () => formatLocalDate(new Date());

const getTomorrowStr = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return formatLocalDate(d);
};

// Helper: Parse dateStr (YYYY-MM-DD) and timeStr (12h/24h) into exact local Date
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
  const trimmed = timeStr.trim();
  const match12 = trimmed.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (match12) {
    let h = parseInt(match12[1], 10);
    const m = parseInt(match12[2], 10);
    const meridian = match12[3].toUpperCase();
    if (meridian === 'PM' && h < 12) h += 12;
    if (meridian === 'AM' && h === 12) h = 0;
    hours = h;
    minutes = m;
  } else {
    const match24 = trimmed.match(/^(\d{1,2}):(\d{2})$/);
    if (match24) {
      hours = parseInt(match24[1], 10);
      minutes = parseInt(match24[2], 10);
    }
  }

  return new Date(year, monthIndex, day, hours, minutes, 0, 0);
};

// Helper: Check if slot time on dateStr is in the past
const isPastReservationTime = (dateStr, timeStr) => {
  const slotDate = parseReservationDateTime(dateStr, timeStr);
  if (isNaN(slotDate.getTime())) return true;
  return slotDate.getTime() <= Date.now();
};

// Helper: Get available time slots for a given date
const getAvailableTimeSlots = (dateStr) => {
  return ALL_TIME_SLOTS.filter((slot) => !isPastReservationTime(dateStr, slot));
};

// Helper: Validate both date and time
const validateReservationDateTime = (dateStr, timeStr) => {
  if (!dateStr || !timeStr) {
    return { isValid: false, message: 'Please select both date and time.' };
  }
  if (isPastReservationTime(dateStr, timeStr)) {
    return { isValid: false, message: 'Please select a future reservation time.' };
  }
  return { isValid: true };
};

// Helper: Format card number with spaces
const formatCardNumber = (value) => {
  const clean = value.replace(/\D/g, '').substring(0, 16);
  const parts = [];
  for (let i = 0; i < clean.length; i += 4) {
    parts.push(clean.substring(i, i + 4));
  }
  return parts.join(' ');
};

// Helper: Format expiry date MM/YY
const formatExpiry = (value) => {
  const clean = value.replace(/\D/g, '').substring(0, 4);
  if (clean.length > 2) {
    return `${clean.substring(0, 2)}/${clean.substring(2, 4)}`;
  }
  return clean;
};

// Helper: Detect card brand
const getCardBrand = (cardNumber) => {
  const clean = cardNumber.replace(/\D/g, '');
  if (/^4/.test(clean)) return 'Visa';
  if (/^(5[1-5]|2[2-7])/.test(clean)) return 'Mastercard';
  if (/^3[47]/.test(clean)) return 'American Express';
  if (/^(60|65|81|82|508)/.test(clean)) return 'RuPay';
  return 'Credit / Debit Card';
};

const ReservationForm = ({ onReservationSuccess }) => {
  // Step 1: Availability Check State
  const [date, setDate] = useState(getTomorrowStr());
  const [time, setTime] = useState('07:30 PM');
  const [guests, setGuests] = useState(2);

  const [checking, setChecking] = useState(false);
  const [availabilityResult, setAvailabilityResult] = useState(null);
  const [availabilityError, setAvailabilityError] = useState('');

  // Step 2: Guest Details State
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequest, setSpecialRequest] = useState('');

  // Step 3: Card Payment State
  const [cardHolder, setCardHolder] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState('');

  const depositAmount = guests * DEPOSIT_PER_GUEST;
  const cardBrand = getCardBrand(cardNumber);

  // Calculate available future slots for currently selected date
  const availableSlots = getAvailableTimeSlots(date);
  const hasNoSlotsToday = date === getTodayStr() && availableSlots.length === 0;

  // Auto-adjust time if currently selected slot has already passed
  useEffect(() => {
    if (isPastReservationTime(date, time)) {
      if (availableSlots.length > 0) {
        setTime(availableSlots[0]);
      }
    }
  }, [date]);

  // Sync Cardholder Name with Guest Name initially
  useEffect(() => {
    if (name && !cardHolder) {
      setCardHolder(name);
    }
  }, [name]);

  // Handle Availability Check
  const handleCheckAvailability = async (e) => {
    if (e) e.preventDefault();
    setChecking(true);
    setAvailabilityError('');
    setAvailabilityResult(null);

    // Frontend validation
    const validation = validateReservationDateTime(date, time);
    if (!validation.isValid) {
      setAvailabilityError(validation.message);
      setChecking(false);
      return;
    }

    try {
      const res = await checkTableAvailability(date, time, guests);
      if (res.success && res.data) {
        setAvailabilityResult(res.data);
      } else {
        setAvailabilityError(res.message || 'Unable to check availability.');
      }
    } catch (err) {
      console.error('Availability check failed:', err);
      setAvailabilityError(err.response?.data?.message || 'Server error checking table availability.');
    } finally {
      setChecking(false);
    }
  };

  // Handle slot switch from suggested nearby slots
  const handleSelectAlternativeSlot = (slotTime) => {
    if (isPastReservationTime(date, slotTime)) return;
    setTime(slotTime);
    setAvailabilityResult(null);
    setTimeout(() => {
      checkTableAvailability(date, slotTime, guests)
        .then((res) => {
          if (res.success && res.data) setAvailabilityResult(res.data);
        })
        .catch(() => {});
    }, 100);
  };

  // Handle switching to tomorrow
  const handleSwitchToTomorrow = () => {
    const tomorrow = getTomorrowStr();
    setDate(tomorrow);
    setTime('07:30 PM');
    setAvailabilityResult(null);
    setAvailabilityError('');
  };

  // Validate Guest Details Step 2
  const handleProceedToPayment = (e) => {
    e.preventDefault();
    setBookingError('');

    if (!name.trim()) {
      setBookingError('Please provide your full name.');
      return;
    }
    if (!phone.trim()) {
      setBookingError('Please provide a contact phone number.');
      return;
    }

    const cleanedPhone = phone.trim().replace(/[\s\-\(\)]/g, '');
    const isPhoneValid = /^(?:\+91|91|0)?[6-9]\d{9}$/.test(cleanedPhone);
    if (!isPhoneValid) {
      setBookingError('Please enter a valid 10-digit Indian phone number (e.g. 98765 43210 or +91 98765 43210).');
      return;
    }

    setStep(3);
  };

  // Quick Mock Card Autofill for hassle-free testing
  const handleAutofillMockCard = () => {
    setCardHolder(name || 'Vikramaditya Roy');
    setCardNumber('4532 8765 2341 9081');
    setCardExpiry('08/28');
    setCardCvv('789');
  };

  // Handle Final Reservation Booking & Card Charge
  const handleConfirmReservation = async (e) => {
    e.preventDefault();
    setBookingError('');

    if (!cardHolder.trim()) {
      setBookingError('Please enter the name on the card.');
      return;
    }
    const cleanCard = cardNumber.replace(/\s+/g, '');
    if (cleanCard.length < 15) {
      setBookingError('Please enter a valid 16-digit card number.');
      return;
    }
    if (!/^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(cardExpiry.trim())) {
      setBookingError('Please enter a valid expiry date (MM/YY).');
      return;
    }
    if (cardCvv.trim().length < 3) {
      setBookingError('Please enter a valid 3 or 4-digit CVV code.');
      return;
    }

    try {
      setSubmitting(true);
      const res = await createReservation({
        name: name.trim(),
        phone: phone.trim(),
        date,
        time,
        guests: Number(guests),
        specialRequest: specialRequest.trim(),
        payment: {
          cardHolder: cardHolder.trim(),
          cardNumber: cleanCard,
          cardExpiry: cardExpiry.trim(),
          cardCvv: cardCvv.trim(),
        },
      });

      if (res.success && res.data) {
        onReservationSuccess(res.data);
      } else {
        setBookingError(res.message || 'Could not complete reservation.');
      }
    } catch (err) {
      console.error('Booking creation error:', err);
      setBookingError(err.response?.data?.message || 'Failed to submit reservation. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Filter slots for Lunch and Dinner categories
  const lunchSlots = ALL_TIME_SLOTS.slice(0, 6);
  const dinnerSlots = ALL_TIME_SLOTS.slice(6);

  return (
    <div className="bg-luna-card border border-luna-border rounded-sm shadow-2xl p-6 sm:p-10 relative">
      
      {/* 3-Step Progress Indicators */}
      <div className="flex items-center justify-between max-w-md mx-auto mb-8 text-[11px] font-semibold uppercase tracking-wider">
        <div className={`flex items-center gap-1.5 ${
          step === 1 ? 'text-luna-gold' : 'text-emerald-400'
        }`}>
          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
            step === 1 ? 'bg-luna-gold text-luna-bg font-bold' : 'bg-emerald-600 text-white'
          }`}>
            1
          </span>
          <span className="hidden sm:inline">Table & Time</span>
        </div>

        <div className="w-6 sm:w-10 h-0.5 bg-luna-border"></div>

        <div className={`flex items-center gap-1.5 ${
          step === 2 ? 'text-luna-gold' : step > 2 ? 'text-emerald-400' : 'text-zinc-500'
        }`}>
          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
            step === 2 ? 'bg-luna-gold text-luna-bg font-bold' : step > 2 ? 'bg-emerald-600 text-white' : 'bg-zinc-800 text-zinc-400'
          }`}>
            2
          </span>
          <span className="hidden sm:inline">Guest Info</span>
        </div>

        <div className="w-6 sm:w-10 h-0.5 bg-luna-border"></div>

        <div className={`flex items-center gap-1.5 ${
          step === 3 ? 'text-luna-gold' : 'text-zinc-500'
        }`}>
          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
            step === 3 ? 'bg-luna-gold text-luna-bg font-bold' : 'bg-zinc-800 text-zinc-400'
          }`}>
            3
          </span>
          <span className="hidden sm:inline">Card Deposit</span>
        </div>
      </div>

      {step === 1 && (
        /* STEP 1: Select Date, Time, Guests & Check Availability */
        <form onSubmit={handleCheckAvailability} className="space-y-6">
          <div className="text-center mb-6">
            <h3 className="font-serif text-2xl font-bold text-luna-cream uppercase">
              Check Table Availability
            </h3>
            <p className="text-xs text-luna-mutedText mt-1">
              Select your intended date, dining time, and guest count to view live availability.
            </p>
          </div>

          {availabilityError && (
            <div className="flex items-center gap-2 p-3.5 text-xs text-rose-300 bg-rose-950/40 border border-rose-900/50 rounded">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{availabilityError}</span>
            </div>
          )}

          {hasNoSlotsToday && (
            <div className="p-4 bg-amber-950/40 border border-amber-500/40 rounded-sm text-left">
              <div className="flex items-center gap-2 text-amber-400 font-semibold text-xs sm:text-sm">
                <Clock className="w-4 h-4 flex-shrink-0" />
                <span>No more reservation slots are available today.</span>
              </div>
              <p className="text-xs text-amber-200/80 mt-1">
                All dining seatings for today have concluded. You can reserve for tomorrow or any upcoming date.
              </p>
              <button
                type="button"
                onClick={handleSwitchToTomorrow}
                className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-luna-gold hover:bg-luna-goldHover text-luna-bg text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors"
              >
                <CalendarDays className="w-3.5 h-3.5" />
                <span>Select Tomorrow</span>
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            {/* Date Input */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-luxury text-luna-cream mb-2 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-luna-gold" />
                <span>Date</span>
              </label>
              <input
                type="date"
                required
                min={getTodayStr()}
                id="reservation-date-input"
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  setAvailabilityResult(null);
                }}
                className="w-full bg-luna-surface border border-luna-border focus:border-luna-gold px-3.5 py-3 rounded-sm text-xs sm:text-sm text-luna-cream focus:outline-none transition-colors"
              />
            </div>

            {/* Time Slot Select */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-luxury text-luna-cream mb-2 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-luna-gold" />
                <span>Time Slot</span>
              </label>
              <select
                id="reservation-time-select"
                value={time}
                disabled={hasNoSlotsToday}
                onChange={(e) => {
                  setTime(e.target.value);
                  setAvailabilityResult(null);
                }}
                className="w-full bg-luna-surface border border-luna-border focus:border-luna-gold disabled:opacity-50 px-3.5 py-3 rounded-sm text-xs sm:text-sm text-luna-cream focus:outline-none transition-colors cursor-pointer"
              >
                <optgroup label="Lunch Service">
                  {lunchSlots.map((slot) => {
                    const passed = isPastReservationTime(date, slot);
                    return (
                      <option key={slot} value={slot} disabled={passed}>
                        {slot} {passed ? '(Passed)' : ''}
                      </option>
                    );
                  })}
                </optgroup>
                <optgroup label="Dinner Service">
                  {dinnerSlots.map((slot) => {
                    const passed = isPastReservationTime(date, slot);
                    return (
                      <option key={slot} value={slot} disabled={passed}>
                        {slot} {passed ? '(Passed)' : ''}
                      </option>
                    );
                  })}
                </optgroup>
              </select>
            </div>

            {/* Number of Guests */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-luxury text-luna-cream mb-2 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-luna-gold" />
                <span>Guests</span>
              </label>
              <select
                id="reservation-guests-select"
                value={guests}
                onChange={(e) => {
                  setGuests(Number(e.target.value));
                  setAvailabilityResult(null);
                }}
                className="w-full bg-luna-surface border border-luna-border focus:border-luna-gold px-3.5 py-3 rounded-sm text-xs sm:text-sm text-luna-cream focus:outline-none transition-colors cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 16].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? 'Guest' : 'Guests'} (₹{(num * DEPOSIT_PER_GUEST).toLocaleString('en-IN')} Deposit)
                  </option>
                ))}
              </select>
            </div>

          </div>

          {/* Primary Action: Check Availability */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={checking || hasNoSlotsToday}
              id="check-availability-btn"
              className="w-full flex items-center justify-center gap-2 py-3.5 px-6 bg-luna-gold hover:bg-luna-goldHover disabled:opacity-50 text-luna-bg font-semibold text-xs uppercase tracking-luxury transition-all shadow-md"
            >
              {checking ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying Capacity...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Check Table Availability</span>
                </>
              )}
            </button>
          </div>

          {/* Real Availability Result Feedback */}
          <AnimatePresence>
            {availabilityResult && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="mt-6 pt-6 border-t border-luna-border space-y-4"
              >
                {availabilityResult.isAvailable ? (
                  /* AVAILABLE STATE */
                  <div className="p-4 bg-emerald-950/40 border border-emerald-500/50 rounded-sm text-left">
                    <div className="flex items-center gap-2.5 text-emerald-400 font-bold text-sm sm:text-base">
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                      <span>🟢 TABLES AVAILABLE</span>
                    </div>
                    <p className="text-xs text-emerald-200/90 mt-1">
                      Tables are available for your selected time ({time} on {date} for {guests} {guests === 1 ? 'guest' : 'guests'}).
                    </p>

                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      id="continue-to-reservation-btn"
                      className="mt-4 w-full flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs uppercase tracking-luxury font-semibold transition-colors shadow-lg"
                    >
                      <span>Continue to Guest Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  /* UNAVAILABLE STATE */
                  <div className="p-4 bg-rose-950/40 border border-rose-600/50 rounded-sm text-left">
                    <div className="flex items-center gap-2.5 text-rose-400 font-bold text-sm sm:text-base">
                      <XCircle className="w-5 h-5 flex-shrink-0" />
                      <span>🔴 NO TABLES AVAILABLE</span>
                    </div>
                    <p className="text-xs text-rose-200/90 mt-1">
                      Sorry, we're fully booked at {time} on this date.
                    </p>

                    {availabilityResult.nearbySlots && availabilityResult.nearbySlots.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-rose-900/40">
                        <p className="text-[11px] uppercase tracking-wider text-luna-cream font-semibold mb-2">
                          Available Nearby Time Slots:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {availabilityResult.nearbySlots.map((slot) => (
                            <button
                              key={slot.time}
                              type="button"
                              disabled={!slot.available || slot.isPast}
                              onClick={() => handleSelectAlternativeSlot(slot.time)}
                              className={`px-3 py-1.5 rounded text-xs font-mono transition-all ${
                                slot.available && !slot.isPast
                                  ? 'bg-luna-surface text-emerald-300 border border-emerald-500/40 hover:bg-emerald-950/60 cursor-pointer'
                                  : 'bg-black/40 text-zinc-600 border border-white/5 cursor-not-allowed opacity-60 line-through'
                              }`}
                            >
                              {slot.time} {slot.available && !slot.isPast ? '🟢' : '🔴'}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      )}

      {step === 2 && (
        /* STEP 2: Enter Guest Information */
        <motion.form
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          onSubmit={handleProceedToPayment}
          className="space-y-5"
        >
          <div className="text-center mb-6">
            <h3 className="font-serif text-2xl font-bold text-luna-cream uppercase">
              Guest & Contact Details
            </h3>
            <p className="text-xs text-luna-mutedText mt-1">
              Confirmed Slot: <strong className="text-luna-gold">{date}</strong> at <strong className="text-luna-gold">{time}</strong> for <strong className="text-luna-gold">{guests} Guests</strong>
            </p>
          </div>

          {bookingError && (
            <div className="flex items-center gap-2 p-3.5 text-xs text-rose-300 bg-rose-950/40 border border-rose-900/50 rounded">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{bookingError}</span>
            </div>
          )}

          {/* Full Name */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-luxury text-luna-cream mb-1.5 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-luna-gold" />
              <span>Full Name <span className="text-luna-gold">*</span></span>
            </label>
            <input
              type="text"
              required
              id="reservation-name-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Vikramaditya Roy"
              className="w-full bg-luna-surface border border-luna-border focus:border-luna-gold px-3.5 py-2.5 rounded-sm text-sm text-luna-cream placeholder-zinc-500 focus:outline-none transition-colors"
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-luxury text-luna-cream mb-1.5 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-luna-gold" />
              <span>Contact Phone Number <span className="text-luna-gold">*</span></span>
            </label>
            <input
              type="tel"
              required
              id="reservation-phone-input"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. +91 98765 43210"
              className="w-full bg-luna-surface border border-luna-border focus:border-luna-gold px-3.5 py-2.5 rounded-sm text-sm text-luna-cream placeholder-zinc-500 focus:outline-none transition-colors"
            />
          </div>

          {/* Special Requests */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-luxury text-luna-cream mb-1.5 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-luna-gold" />
              <span>Special Requests / Dietary Notes (Optional)</span>
            </label>
            <textarea
              rows={3}
              id="reservation-notes-input"
              value={specialRequest}
              onChange={(e) => setSpecialRequest(e.target.value)}
              placeholder="e.g. Quiet corner table, anniversary arrangement, gluten-free diner..."
              className="w-full bg-luna-surface border border-luna-border focus:border-luna-gold px-3.5 py-2.5 rounded-sm text-xs sm:text-sm text-luna-cream placeholder-zinc-500 focus:outline-none transition-colors"
            ></textarea>
          </div>

          {/* Buttons: Back & Continue to Payment */}
          <div className="pt-3 flex flex-col sm:flex-row items-center gap-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="w-full sm:w-1/3 py-3 px-4 bg-luna-surface border border-luna-border text-luna-creamMuted hover:text-luna-cream text-xs uppercase tracking-luxury font-semibold transition-colors"
            >
              Back
            </button>

            <button
              type="submit"
              id="proceed-to-payment-btn"
              className="w-full sm:w-2/3 flex items-center justify-center gap-2 py-3 px-6 bg-luna-gold hover:bg-luna-goldHover text-luna-bg font-semibold text-xs uppercase tracking-luxury transition-all shadow-md"
            >
              <span>Proceed to Deposit (₹{depositAmount.toLocaleString('en-IN')})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.form>
      )}

      {step === 3 && (
        /* STEP 3: Secure Card Payment & Table Guarantee Deposit */
        <motion.form
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          onSubmit={handleConfirmReservation}
          className="space-y-6"
        >
          <div className="text-center mb-4">
            <h3 className="font-serif text-2xl font-bold text-luna-cream uppercase">
              Table Guarantee Deposit
            </h3>
            <p className="text-xs text-luna-mutedText mt-1">
              A deposit of <strong className="text-luna-gold">₹{depositAmount.toLocaleString('en-IN')}</strong> (₹{DEPOSIT_PER_GUEST} × {guests} {guests === 1 ? 'Guest' : 'Guests'}) is required to secure your table reservation.
            </p>
          </div>

          {/* Interactive Luxury Card Preview */}
          <div className="relative w-full max-w-sm mx-auto p-5 rounded-xl bg-gradient-to-tr from-zinc-900 via-[#1e1b18] to-[#2c2419] border border-luna-gold/40 shadow-gold-glow text-luna-cream space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-6 rounded bg-amber-400/80 border border-amber-300"></div>
                <span className="text-[10px] font-mono tracking-widest text-luna-gold uppercase">LUNA PRIVILEGE</span>
              </div>
              <span className="font-serif font-bold text-xs uppercase tracking-wider text-luna-gold">
                {cardBrand}
              </span>
            </div>

            <div className="py-2">
              <p className="font-mono text-base tracking-widest text-luna-cream font-bold">
                {cardNumber || '•••• •••• •••• ••••'}
              </p>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider">
              <div>
                <span className="text-zinc-400 block text-[8px]">Cardholder</span>
                <span className="font-semibold text-luna-cream">{cardHolder || name || 'YOUR NAME'}</span>
              </div>
              <div>
                <span className="text-zinc-400 block text-[8px]">Expires</span>
                <span className="font-semibold text-luna-cream">{cardExpiry || 'MM/YY'}</span>
              </div>
            </div>
          </div>

          {/* Quick Mock Card Autofill helper button */}
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleAutofillMockCard}
              className="inline-flex items-center gap-1.5 text-[11px] text-luna-gold hover:text-luna-goldHover underline transition-colors"
            >
              <Zap className="w-3 h-3" />
              <span>Fill Demo Test Card</span>
            </button>
          </div>

          {bookingError && (
            <div className="flex items-center gap-2 p-3.5 text-xs text-rose-300 bg-rose-950/40 border border-rose-900/50 rounded">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{bookingError}</span>
            </div>
          )}

          {/* Card Inputs */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-luxury text-luna-cream mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-luna-gold" />
                <span>Name on Card <span className="text-luna-gold">*</span></span>
              </label>
              <input
                type="text"
                required
                id="card-holder-input"
                value={cardHolder}
                onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
                placeholder="e.g. VIKRAMADITYA ROY"
                className="w-full bg-luna-surface border border-luna-border focus:border-luna-gold px-3.5 py-2.5 rounded-sm text-sm text-luna-cream placeholder-zinc-500 focus:outline-none transition-colors uppercase font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-luxury text-luna-cream mb-1.5 flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-luna-gold" />
                <span>Card Number <span className="text-luna-gold">*</span></span>
              </label>
              <input
                type="text"
                required
                id="card-number-input"
                maxLength={19}
                value={cardNumber}
                onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                placeholder="4532 8765 2341 9081"
                className="w-full bg-luna-surface border border-luna-border focus:border-luna-gold px-3.5 py-2.5 rounded-sm text-sm text-luna-cream font-mono placeholder-zinc-500 focus:outline-none transition-colors"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-luxury text-luna-cream mb-1.5">
                  Expiry (MM/YY) <span className="text-luna-gold">*</span>
                </label>
                <input
                  type="text"
                  required
                  id="card-expiry-input"
                  maxLength={5}
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                  placeholder="08/28"
                  className="w-full bg-luna-surface border border-luna-border focus:border-luna-gold px-3.5 py-2.5 rounded-sm text-sm text-luna-cream font-mono placeholder-zinc-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-luxury text-luna-cream mb-1.5 flex items-center gap-1">
                  <Lock className="w-3 h-3 text-luna-gold" />
                  <span>CVV / CVC <span className="text-luna-gold">*</span></span>
                </label>
                <input
                  type="password"
                  required
                  id="card-cvv-input"
                  maxLength={4}
                  value={cardCvv}
                  onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                  placeholder="789"
                  className="w-full bg-luna-surface border border-luna-border focus:border-luna-gold px-3.5 py-2.5 rounded-sm text-sm text-luna-cream font-mono placeholder-zinc-500 focus:outline-none transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Refund policy & security notice */}
          <div className="p-3 bg-black/40 border border-white/5 rounded-sm text-[11px] text-zinc-400 space-y-1">
            <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>100% Refundable Guarantee</span>
            </div>
            <p>
              Your ₹{depositAmount.toLocaleString('en-IN')} deposit will be fully credited against your dining bill. If you cancel, your deposit is instantly refunded.
            </p>
          </div>

          {/* Buttons: Back & Pay */}
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="w-full sm:w-1/3 py-3 px-4 bg-luna-surface border border-luna-border text-luna-creamMuted hover:text-luna-cream text-xs uppercase tracking-luxury font-semibold transition-colors"
            >
              Back
            </button>

            <button
              type="submit"
              disabled={submitting}
              id="pay-and-confirm-btn"
              className="w-full sm:w-2/3 flex items-center justify-center gap-2 py-3 px-6 bg-luna-gold hover:bg-luna-goldHover disabled:opacity-50 text-luna-bg font-semibold text-xs uppercase tracking-luxury transition-all shadow-md"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Processing Card & Reserving...</span>
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5" />
                  <span>Pay ₹{depositAmount.toLocaleString('en-IN')} & Confirm Table</span>
                </>
              )}
            </button>
          </div>
        </motion.form>
      )}

    </div>
  );
};

export default ReservationForm;
