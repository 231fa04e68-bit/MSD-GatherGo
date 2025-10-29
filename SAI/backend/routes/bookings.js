const express = require('express');
const router = express.Router();
const {
  createBooking,
  getUserBookings,
  getBooking,
  updateBookingStatus,
  getAllBookings
} = require('../controllers/bookingController');
const { authenticate, isAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/', authenticate, upload.array('documents', 5), createBooking);
router.get('/my-bookings', authenticate, getUserBookings);
router.get('/all', authenticate, isAdmin, getAllBookings);
router.get('/:id', authenticate, getBooking);
router.patch('/:id/status', authenticate, isAdmin, updateBookingStatus);

module.exports = router;

