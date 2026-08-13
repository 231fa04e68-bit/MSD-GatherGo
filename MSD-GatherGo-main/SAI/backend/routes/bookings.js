const express = require('express');
const router = express.Router();
const {
  createBooking,
  getUserBookings,
  getBooking,
  updateBookingStatus,
  cancelBooking,
  getAllBookings
} = require('../controllers/bookingController');
const { authenticate, isAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/', authenticate, createBooking);
router.get('/my-bookings', authenticate, getUserBookings);
router.get('/all', authenticate, isAdmin, getAllBookings);
router.get('/:id', authenticate, getBooking);
router.patch('/:id/status', authenticate, isAdmin, updateBookingStatus);
router.patch('/:id/cancel', authenticate, cancelBooking);

module.exports = router;

