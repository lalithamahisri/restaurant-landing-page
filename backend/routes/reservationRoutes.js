const express = require('express');
const router = express.Router();
const {
  checkAvailability,
  createReservation,
  getReservationById,
  lookupReservation,
  cancelReservation,
} = require('../controllers/reservationController');

router.get('/availability', checkAvailability);
router.post('/', createReservation);
router.post('/lookup', lookupReservation);
router.post('/:id/cancel', cancelReservation);
router.patch('/:id/cancel', cancelReservation);
router.get('/:id', getReservationById);

module.exports = router;
