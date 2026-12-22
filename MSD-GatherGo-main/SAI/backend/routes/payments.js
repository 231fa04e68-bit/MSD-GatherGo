const express = require('express');
const router = express.Router();
const Payment = require('../models/Payment');
const {
  createPayment,
  getUserPayments,
  getPayment,
  updatePaymentStatus,
  processRefund,
  getPaymentStats
} = require('../controllers/paymentController');
const { authenticate, isAdmin } = require('../middleware/auth');

router.post('/', authenticate, createPayment);
router.get('/my-payments', authenticate, getUserPayments);
router.get('/stats', authenticate, getPaymentStats);
router.get('/:id', authenticate, getPayment);
router.patch('/:id/status', authenticate, updatePaymentStatus);
router.patch('/:id/refund', authenticate, processRefund);

// Admin routes
router.get('/all', authenticate, isAdmin, async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate('user', 'name email')
      .populate('booking', 'venueName eventType eventDate')
      .sort({ createdAt: -1 });
    res.json({ success: true, count: payments.length, payments });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
