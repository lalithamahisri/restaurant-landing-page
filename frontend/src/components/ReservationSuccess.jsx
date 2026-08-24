import React, { useState } from 'react';
import {
  CheckCircle2,
  Calendar,
  Clock,
  Users,
  Phone,
  Sparkles,
  Utensils,
  RotateCcw,
  CreditCard,
  XCircle,
  AlertCircle,
  Receipt,
  Loader2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cancelReservation } from '../services/api';

const ReservationSuccess = ({ reservation: initialReservation, onReset }) => {
  const [reservation, setReservation] = useState(initialReservation);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelReason, setCancelReason] = useState('Change of plans');
  const [cancelling, setCancelling] = useState(false);
  const [cancelError, setCancelError] = useState('');
  const [cancelSuccessMsg, setCancelSuccessMsg] = useState('');

  if (!reservation) return null;

  const formatDate = (dateStr) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  const handleCancel = async () => {
    setCancelling(true);
    setCancelError('');

    try {
      const res = await cancelReservation(reservation.reservationId || reservation._id, {
        reason: cancelReason,
        phone: reservation.phone,
      });

      if (res.success && res.data) {
        setReservation(res.data);
        setCancelSuccessMsg(res.message || 'Reservation cancelled and refund processed.');
        setShowCancelModal(false);
      } else {
        setCancelError(res.message || 'Unable to cancel reservation.');
      }
    } catch (err) {
      console.error('Cancellation error:', err);
      setCancelError(err.response?.data?.message || 'Error cancelling reservation. Please contact the restaurant.');
    } finally {
      setCancelling(false);
    }
  };

  const isCancelled = reservation.status === 'cancelled';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-luna-card border border-luna-gold/40 rounded-sm p-8 sm:p-12 shadow-2xl relative overflow-hidden"
    >
      {/* Decorative Top Accent Glow */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-luna-gold to-transparent"></div>

      {/* Confirmation Header */}
      <div className="text-center space-y-3 pb-8 border-b border-luna-border">
        <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto border ${
          isCancelled
            ? 'bg-rose-950/40 text-rose-400 border-rose-500'
            : 'bg-luna-gold/20 text-luna-gold border-luna-gold shadow-gold-glow animate-pulse'
        }`}>
          {isCancelled ? <XCircle className="w-8 h-8" /> : <CheckCircle2 className="w-8 h-8" />}
        </div>
        <div className={`inline-flex items-center gap-1.5 text-xs uppercase tracking-luxury font-semibold ${
          isCancelled ? 'text-rose-400' : 'text-luna-gold'
        }`}>
          <Sparkles className="w-3.5 h-3.5" />
          <span>{isCancelled ? 'Reservation Cancelled' : 'Table Confirmed & Deposit Paid'}</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-bold text-luna-cream uppercase tracking-tight">
          {isCancelled ? 'Booking Cancelled' : 'Table Reserved'}
        </h3>
        <p className="text-xs sm:text-sm text-luna-creamMuted max-w-md mx-auto">
          {isCancelled
            ? 'Your table reservation has been successfully cancelled and your deposit refunded.'
            : 'We look forward to hosting you for an extraordinary gastronomic evening at LUNA.'}
        </p>
      </div>

      {/* Cancellation Notice if already cancelled */}
      {cancelSuccessMsg && (
        <div className="my-6 p-4 bg-emerald-950/40 border border-emerald-500/50 rounded-sm text-left">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs sm:text-sm">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
            <span>{cancelSuccessMsg}</span>
          </div>
        </div>
      )}

      {/* Reservation Summary Details Box */}
      <div className="my-8 bg-luna-surface/90 border border-luna-border/80 p-6 sm:p-8 rounded-sm space-y-5">
        
        {/* Reservation ID & Status */}
        <div className="flex items-center justify-between pb-4 border-b border-luna-border">
          <div>
            <span className="text-[10px] uppercase tracking-luxury text-luna-mutedText font-semibold block">
              Reservation ID
            </span>
            <span className="font-mono text-sm sm:text-base font-bold text-luna-gold bg-black/60 px-3 py-1 rounded border border-luna-gold/30 inline-block mt-0.5">
              {reservation.reservationId || 'RS48291'}
            </span>
          </div>

          <div className="text-right">
            <span className="text-[10px] uppercase tracking-luxury text-luna-mutedText font-semibold block">
              Status
            </span>
            <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded inline-block mt-0.5 ${
              isCancelled
                ? 'bg-rose-950/60 text-rose-300 border border-rose-500/40'
                : 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/40'
            }`}>
              {isCancelled ? '🔴 Cancelled' : '🟢 Confirmed'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          {/* Guest Name */}
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-luna-card flex items-center justify-center text-luna-gold border border-luna-border flex-shrink-0">
              <Utensils className="w-4 h-4" />
            </span>
            <div>
              <p className="text-[11px] text-luna-mutedText uppercase">Guest Name</p>
              <p className="font-semibold text-luna-cream">{reservation.name}</p>
            </div>
          </div>

          {/* Contact */}
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-luna-card flex items-center justify-center text-luna-gold border border-luna-border flex-shrink-0">
              <Phone className="w-4 h-4" />
            </span>
            <div>
              <p className="text-[11px] text-luna-mutedText uppercase">Contact Phone</p>
              <p className="font-semibold text-luna-cream">{reservation.phone}</p>
            </div>
          </div>

          {/* Date */}
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-luna-card flex items-center justify-center text-luna-gold border border-luna-border flex-shrink-0">
              <Calendar className="w-4 h-4" />
            </span>
            <div>
              <p className="text-[11px] text-luna-mutedText uppercase">Date</p>
              <p className="font-semibold text-luna-cream">{formatDate(reservation.date)}</p>
            </div>
          </div>

          {/* Time & Guests */}
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-luna-card flex items-center justify-center text-luna-gold border border-luna-border flex-shrink-0">
              <Clock className="w-4 h-4" />
            </span>
            <div>
              <p className="text-[11px] text-luna-mutedText uppercase">Time & Party Size</p>
              <p className="font-semibold text-luna-cream">
                {reservation.time} · {reservation.guests} {reservation.guests === 1 ? 'Guest' : 'Guests'}
              </p>
            </div>
          </div>
        </div>

        {/* Deposit Payment & Card Breakdown */}
        <div className="pt-4 border-t border-luna-border/80 bg-black/30 p-4 rounded-sm space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-2 text-luna-cream font-semibold">
              <CreditCard className="w-4 h-4 text-luna-gold" />
              <span>Table Guarantee Deposit Paid:</span>
            </span>
            <span className="font-mono font-bold text-luna-gold text-sm">
              ₹{Number(reservation.depositAmount || 0).toLocaleString('en-IN')}
            </span>
          </div>

          <div className="flex items-center justify-between text-[11px] text-luna-mutedText font-mono">
            <span>Card: {reservation.paymentDetails?.cardBrand || 'Card'} ending in {reservation.paymentDetails?.cardLast4 || '••••'}</span>
            <span>Ref: {reservation.paymentDetails?.transactionId || 'TXN_LUNA'}</span>
          </div>

          {isCancelled && reservation.refundDetails?.refundId && (
            <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] text-amber-300 font-mono">
              <span className="flex items-center gap-1.5">
                <Receipt className="w-3.5 h-3.5" />
                <span>Refund Processed ({reservation.refundDetails.refundId}):</span>
              </span>
              <span className="font-bold text-emerald-400">
                +₹{Number(reservation.refundDetails.refundAmount || reservation.depositAmount || 0).toLocaleString('en-IN')}
              </span>
            </div>
          )}

          {!isCancelled && (
            <p className="text-[10px] text-zinc-400 italic pt-1">
              * Note: This deposit will be credited in full toward your final dinner bill at the table.
            </p>
          )}
        </div>

        {/* Special Requests if provided */}
        {reservation.specialRequest && (
          <div className="pt-3 border-t border-luna-border/60 text-xs">
            <span className="text-luna-mutedText uppercase tracking-wider block mb-1">Special Preferences:</span>
            <p className="text-luna-cream italic font-light">"{reservation.specialRequest}"</p>
          </div>
        )}
      </div>

      {/* Cancel Reservation Modal / Confirmation trigger */}
      <AnimatePresence>
        {showCancelModal && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-8 p-5 bg-rose-950/40 border border-rose-600/60 rounded-sm space-y-4 text-left"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-rose-300 text-sm">
                  Cancel Table Reservation & Request Refund
                </h4>
                <p className="text-xs text-rose-200/80 mt-1">
                  Are you sure you want to cancel? Your reservation for {reservation.time} on {formatDate(reservation.date)} will be released, and your full deposit of ₹{Number(reservation.depositAmount || 0).toLocaleString('en-IN')} will be immediately refunded to your card ending in {reservation.paymentDetails?.cardLast4 || '••••'}.
                </p>
              </div>
            </div>

            {cancelError && (
              <div className="p-3 bg-rose-900/60 border border-rose-500 rounded text-xs text-rose-200">
                {cancelError}
              </div>
            )}

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-rose-200 font-semibold mb-1">
                Reason for Cancellation:
              </label>
              <select
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="w-full bg-luna-surface border border-rose-900/60 focus:border-rose-500 px-3 py-2 rounded text-xs text-luna-cream focus:outline-none cursor-pointer"
              >
                <option value="Change of plans">Change of plans</option>
                <option value="Schedule conflict">Schedule conflict</option>
                <option value="Health / emergency">Health / Personal emergency</option>
                <option value="Booked wrong date or time">Booked wrong date or time</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowCancelModal(false)}
                className="w-full sm:w-1/2 py-2.5 bg-luna-surface border border-luna-border text-xs uppercase tracking-luxury text-luna-cream hover:bg-luna-card transition-colors"
              >
                Keep Table
              </button>

              <button
                type="button"
                disabled={cancelling}
                onClick={handleCancel}
                id="modal-confirm-cancel-btn"
                className="w-full sm:w-1/2 flex items-center justify-center gap-2 py-2.5 bg-rose-700 hover:bg-rose-600 disabled:opacity-50 text-white text-xs uppercase tracking-luxury font-semibold transition-colors shadow-lg"
              >
                {cancelling ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing Refund...</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4" />
                    <span>Confirm & Cancel</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Action Buttons: Done / Reserve Another & Cancel Reservation */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          onClick={onReset}
          id="reservation-done-btn"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-luna-gold hover:bg-luna-goldHover text-luna-bg font-semibold text-xs uppercase tracking-luxury transition-all shadow-md"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{isCancelled ? 'Book Another Table' : 'Done / Reserve Another'}</span>
        </button>

        {!isCancelled && !showCancelModal && (
          <button
            type="button"
            onClick={() => setShowCancelModal(true)}
            id="success-cancel-reservation-btn"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-luna-surface hover:bg-rose-950/40 text-rose-400 border border-rose-900/60 hover:border-rose-600 text-xs uppercase tracking-luxury font-semibold transition-all"
          >
            <XCircle className="w-3.5 h-3.5" />
            <span>Cancel Reservation</span>
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default ReservationSuccess;
