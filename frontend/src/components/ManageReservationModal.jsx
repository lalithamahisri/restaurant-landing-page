import React, { useState, useEffect } from 'react';
import {
  Search,
  Calendar,
  Clock,
  Users,
  Phone,
  User,
  CreditCard,
  CheckCircle2,
  XCircle,
  AlertCircle,
  RotateCcw,
  Loader2,
  ShieldCheck,
  Receipt,
  ArrowRight,
  Info,
} from 'lucide-react';
import { lookupReservation, cancelReservation } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';

const ManageReservationModal = ({ initialReservationId = '', onCancelled }) => {
  const [reservationId, setReservationId] = useState(initialReservationId);
  const [phone, setPhone] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState('');

  const [reservation, setReservation] = useState(null);

  // Cancellation State
  const [showConfirmCancel, setShowConfirmCancel] = useState(false);
  const [cancelReason, setCancelReason] = useState('Change of plans');
  const [otherReasonText, setOtherReasonText] = useState('');
  const [cancelling, setCancelling] = useState(false);
  const [cancelError, setCancelError] = useState('');
  const [cancelSuccessMsg, setCancelSuccessMsg] = useState('');

  useEffect(() => {
    if (initialReservationId) {
      handleLookup(null, initialReservationId);
    }
  }, [initialReservationId]);

  const handleLookup = async (e, directId) => {
    if (e) e.preventDefault();
    const queryId = directId || reservationId;

    if (!queryId.trim() && !phone.trim()) {
      setSearchError('Please enter your Reservation ID (e.g. RS48291) or Phone Number.');
      return;
    }

    setSearching(true);
    setSearchError('');
    setCancelError('');
    setCancelSuccessMsg('');
    setShowConfirmCancel(false);

    try {
      const res = await lookupReservation({
        reservationId: queryId.trim(),
        phone: phone.trim(),
      });
      if (res.success && res.data) {
        setReservation(res.data);
      } else {
        setSearchError(res.message || 'No reservation found matching the details provided.');
        setReservation(null);
      }
    } catch (err) {
      console.error('Reservation lookup error:', err);
      setSearchError(err.response?.data?.message || 'Could not find reservation. Please verify your ID.');
      setReservation(null);
    } finally {
      setSearching(false);
    }
  };

  const handleCancelBooking = async () => {
    if (!reservation) return;

    setCancelling(true);
    setCancelError('');

    const finalReason = cancelReason === 'Other' && otherReasonText.trim()
      ? otherReasonText.trim()
      : cancelReason;

    try {
      const res = await cancelReservation(reservation.reservationId || reservation._id, {
        reason: finalReason,
        phone: phone.trim() || reservation.phone,
      });

      if (res.success && res.data) {
        setReservation(res.data);
        setCancelSuccessMsg(res.message || 'Reservation cancelled successfully.');
        setShowConfirmCancel(false);
        if (onCancelled) onCancelled(res.data);
      } else {
        setCancelError(res.message || 'Unable to cancel reservation.');
      }
    } catch (err) {
      console.error('Cancellation error:', err);
      setCancelError(err.response?.data?.message || 'Error processing cancellation. Please contact restaurant directly.');
    } finally {
      setCancelling(false);
    }
  };

  const formatDate = (dateStr) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  const formatTimePaid = (dateStr) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    } catch {
      return '';
    }
  };

  return (
    <div className="bg-luna-card border border-luna-border rounded-sm shadow-2xl p-6 sm:p-10 relative">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-luna-surface border border-luna-gold/20 text-luna-gold text-xs uppercase tracking-luxury mb-2">
          <Search className="w-3.5 h-3.5" />
          <span>Self-Service Portal</span>
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-luna-cream uppercase tracking-tight">
          Find & Cancel Reservation
        </h3>
        <p className="text-xs text-luna-mutedText mt-1.5 max-w-md mx-auto">
          Need to make changes? Enter your Reservation ID or registered phone number to view details or cancel your table.
        </p>
      </div>

      {/* Lookup Form */}
      <form onSubmit={(e) => handleLookup(e)} className="space-y-4 mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-luxury text-luna-cream mb-1.5">
              Reservation ID
            </label>
            <input
              type="text"
              id="lookup-reservation-id"
              value={reservationId}
              onChange={(e) => setReservationId(e.target.value.toUpperCase())}
              placeholder="e.g. RS48291"
              className="w-full bg-luna-surface border border-luna-border focus:border-luna-gold px-3.5 py-2.5 rounded-sm text-sm text-luna-cream font-mono placeholder-zinc-500 focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-luxury text-luna-cream mb-1.5">
              Registered Phone Number
            </label>
            <input
              type="tel"
              id="lookup-phone-input"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. +91 98765 43210"
              className="w-full bg-luna-surface border border-luna-border focus:border-luna-gold px-3.5 py-2.5 rounded-sm text-sm text-luna-cream placeholder-zinc-500 focus:outline-none transition-colors"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={searching}
          id="search-reservation-btn"
          className="w-full flex items-center justify-center gap-2 py-3 px-6 bg-luna-surface hover:bg-luna-gold border border-luna-gold/40 hover:text-luna-bg text-luna-gold font-semibold text-xs uppercase tracking-luxury transition-all shadow-md"
        >
          {searching ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Locating Booking...</span>
            </>
          ) : (
            <>
              <Search className="w-4 h-4" />
              <span>Search Reservation</span>
            </>
          )}
        </button>
      </form>

      {/* Search Error Alert */}
      {searchError && (
        <div className="flex items-center gap-2.5 p-4 text-xs text-rose-300 bg-rose-950/40 border border-rose-900/50 rounded-sm mb-6">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{searchError}</span>
        </div>
      )}

      {/* Search Result Display */}
      <AnimatePresence>
        {reservation && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="space-y-6 pt-4 border-t border-luna-border"
          >
            {/* Status Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-luna-surface border border-luna-border rounded-sm">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${
                  reservation.status === 'confirmed' ? 'bg-emerald-400 animate-pulse' : 'bg-rose-500'
                }`}></div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-luna-mutedText block">Status</span>
                  <span className={`text-sm font-bold uppercase tracking-wider ${
                    reservation.status === 'confirmed' ? 'text-emerald-400' : 'text-rose-400'
                  }`}>
                    {reservation.status === 'confirmed' ? '🟢 Confirmed Table' : '🔴 Cancelled Table'}
                  </span>
                </div>
              </div>

              <div className="text-left sm:text-right">
                <span className="text-[11px] uppercase tracking-wider text-luna-mutedText block">Reservation ID</span>
                <span className="font-mono font-bold text-luna-gold text-sm bg-black/50 px-2.5 py-1 rounded border border-luna-gold/30">
                  {reservation.reservationId}
                </span>
              </div>
            </div>

            {/* Success Cancellation Notice */}
            {cancelSuccessMsg && (
              <div className="p-4 bg-emerald-950/40 border border-emerald-500/50 rounded-sm text-left space-y-1">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  <span>Cancellation Confirmed</span>
                </div>
                <p className="text-xs text-emerald-200/90 leading-relaxed">
                  {cancelSuccessMsg}
                </p>
              </div>
            )}

            {/* Error Notification */}
            {cancelError && (
              <div className="p-4 bg-rose-950/40 border border-rose-900/50 rounded-sm text-left flex items-center gap-2 text-xs text-rose-300">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{cancelError}</span>
              </div>
            )}

            {/* Details Grid */}
            <div className="bg-luna-surface/70 border border-luna-border/80 p-5 rounded-sm space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="flex items-center gap-2.5">
                  <User className="w-4 h-4 text-luna-gold flex-shrink-0" />
                  <div>
                    <span className="text-[10px] uppercase text-luna-mutedText block">Guest Name</span>
                    <span className="font-semibold text-luna-cream">{reservation.name}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-luna-gold flex-shrink-0" />
                  <div>
                    <span className="text-[10px] uppercase text-luna-mutedText block">Contact</span>
                    <span className="font-semibold text-luna-cream">{reservation.phone}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Calendar className="w-4 h-4 text-luna-gold flex-shrink-0" />
                  <div>
                    <span className="text-[10px] uppercase text-luna-mutedText block">Date</span>
                    <span className="font-semibold text-luna-cream">{formatDate(reservation.date)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-luna-gold flex-shrink-0" />
                  <div>
                    <span className="text-[10px] uppercase text-luna-mutedText block">Time & Party Size</span>
                    <span className="font-semibold text-luna-cream">
                      {reservation.time} ({reservation.guests} {reservation.guests === 1 ? 'Guest' : 'Guests'})
                    </span>
                  </div>
                </div>
              </div>

              {/* Deposit Payment Box */}
              <div className="pt-3 border-t border-luna-border/60">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 bg-black/40 border border-white/5 rounded">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-luna-gold flex-shrink-0" />
                    <div>
                      <span className="text-[11px] font-semibold text-luna-cream">
                        Table Guarantee Deposit: ₹{Number(reservation.depositAmount || 0).toLocaleString('en-IN')}
                      </span>
                      <p className="text-[10px] text-luna-mutedText">
                        Paid via {reservation.paymentDetails?.cardBrand || 'Card'} ending in {reservation.paymentDetails?.cardLast4 || '••••'}
                      </p>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className={`text-[10px] uppercase px-2 py-0.5 rounded font-mono font-semibold ${
                      reservation.paymentStatus === 'refunded'
                        ? 'bg-amber-950/60 text-amber-300 border border-amber-500/40'
                        : 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/40'
                    }`}>
                      Payment {reservation.paymentStatus === 'refunded' ? 'Refunded' : 'Captured'}
                    </span>
                  </div>
                </div>
              </div>

              {/* If Cancelled, show refund details */}
              {reservation.status === 'cancelled' && reservation.refundDetails?.refundId && (
                <div className="p-3.5 bg-amber-950/30 border border-amber-500/30 rounded-sm text-xs text-amber-200/90 space-y-1">
                  <div className="flex items-center gap-1.5 font-semibold text-amber-400">
                    <Receipt className="w-3.5 h-3.5" />
                    <span>Refund Confirmation: {reservation.refundDetails.refundId}</span>
                  </div>
                  <p className="text-[11px]">
                    Refund of ₹{Number(reservation.refundDetails.refundAmount || 0).toLocaleString('en-IN')} has been returned to your original card ending in {reservation.paymentDetails?.cardLast4 || '••••'}.
                  </p>
                  <p className="text-[10px] text-amber-300/70">
                    Processed at: {formatDate(reservation.cancelledAt)} {formatTimePaid(reservation.cancelledAt)}
                  </p>
                </div>
              )}
            </div>

            {/* Action Area: Cancel Button or Cancellation Dialog */}
            {reservation.status === 'confirmed' && (
              <div className="pt-2">
                {!showConfirmCancel ? (
                  <button
                    type="button"
                    onClick={() => setShowConfirmCancel(true)}
                    id="initiate-cancel-btn"
                    className="w-full flex items-center justify-center gap-2 py-3 px-6 bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 border border-rose-800/60 hover:border-rose-600 font-semibold text-xs uppercase tracking-luxury transition-all rounded-sm"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Cancel This Reservation</span>
                  </button>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-5 bg-rose-950/40 border border-rose-600/60 rounded-sm space-y-4 text-left"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-rose-300 text-sm">
                          Confirm Cancellation & Full Refund
                        </h4>
                        <p className="text-xs text-rose-200/80 mt-1">
                          Cancelling your table will release your reservation slot and immediately trigger a <strong>100% refund of ₹{Number(reservation.depositAmount || 0).toLocaleString('en-IN')}</strong> back to your card ending in {reservation.paymentDetails?.cardLast4 || '••••'}.
                        </p>
                      </div>
                    </div>

                    {/* Cancellation Reason Selector */}
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-rose-200 font-semibold mb-1.5">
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
                        <option value="Other">Other reason</option>
                      </select>
                    </div>

                    {cancelReason === 'Other' && (
                      <input
                        type="text"
                        placeholder="Please specify..."
                        value={otherReasonText}
                        onChange={(e) => setOtherReasonText(e.target.value)}
                        className="w-full bg-luna-surface border border-rose-900/60 px-3 py-2 rounded text-xs text-luna-cream placeholder-zinc-500 focus:outline-none"
                      />
                    )}

                    {/* Action buttons */}
                    <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setShowConfirmCancel(false)}
                        className="w-full sm:w-1/2 py-2.5 bg-luna-surface border border-luna-border text-xs uppercase tracking-luxury text-luna-cream hover:bg-luna-card transition-colors"
                      >
                        Keep Reservation
                      </button>

                      <button
                        type="button"
                        disabled={cancelling}
                        onClick={handleCancelBooking}
                        id="confirm-cancel-reservation-btn"
                        className="w-full sm:w-1/2 flex items-center justify-center gap-2 py-2.5 bg-rose-700 hover:bg-rose-600 disabled:opacity-50 text-white text-xs uppercase tracking-luxury font-semibold transition-colors shadow-lg"
                      >
                        {cancelling ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Refunding & Cancelling...</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" />
                            <span>Confirm & Refund</span>
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ManageReservationModal;
