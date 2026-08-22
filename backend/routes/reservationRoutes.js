const express = require('express');
const router = express.Router();
const {
  checkAvailability,
  createReservation,
  getReservationById,
} = require('../controllers/reservationController');

router.get('/availability', checkAvailability);
router.post('/', createReservation);
router.get('/:id', getReservationById);

module.exports = router;
