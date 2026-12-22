const Payment = require('../models/Payment');
const Booking = require('../models/Booking');
const Order = require('../models/Order');
const User = require('../models/User');
const mongoose = require('mongoose');
const { sendUserNotification } = require('../utils/notificationService');

// Create payment
exports.createPayment = async (req, res) => {
  try {
    const {
      bookingId,
      orderId,
      amount,
      paymentMethod,
      gateway,
      gatewayTransactionId,
      paymentStatus,
      notes
    } = req.body;

    const allowedMethods = ['cash', 'card', 'upi', 'netbanking', 'cheque', 'wallet'];
    if (!allowedMethods.includes(paymentMethod)) {
      return res.status(400).json({ success: false, error: 'Invalid payment method' });
    }

    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      return res.status(400).json({ success: false, error: 'A valid payment amount is required' });
    }

    if (!bookingId && !orderId) {
      return res.status(400).json({ success: false, error: 'bookingId or orderId is required' });
    }

    if (bookingId) {
      const booking = await Booking.findById(bookingId);
      if (!booking) {
        return res.status(404).json({ success: false, error: 'Booking not found' });
      }
      if (booking.user.toString() !== req.user.userId) {
        return res.status(403).json({ success: false, error: 'Access denied' });
      }
      const existingPayment = await Payment.findOne({
        booking: bookingId,
        paymentStatus: { $in: ['completed', 'pending', 'processing'] }
      }).sort({ createdAt: -1 });
      if (existingPayment) {
        return res.status(200).json({
          success: true,
          alreadyRecorded: true,
          payment: existingPayment
        });
      }
    }

    if (orderId) {
      const order = await Order.findById(orderId);
      if (!order) {
        return res.status(404).json({ success: false, error: 'Order not found' });
      }
      if (order.user.toString() !== req.user.userId) {
        return res.status(403).json({ success: false, error: 'Access denied' });
      }
      const existingPayment = await Payment.findOne({
        order: orderId,
        paymentStatus: { $in: ['completed', 'pending', 'processing'] }
      }).sort({ createdAt: -1 });
      if (existingPayment) {
        return res.status(200).json({
          success: true,
          alreadyRecorded: true,
          payment: existingPayment
        });
      }
    }

    const status = paymentMethod === 'cash'
      ? 'pending'
      : (paymentStatus || 'completed');
    const payment = await Payment.create({
      user: req.user.userId,
      booking: bookingId || undefined,
      order: orderId || undefined,
      paymentNumber: Payment.generatePaymentNumber(),
      amount: numericAmount,
      paymentMethod,
      gateway: paymentMethod === 'cash' ? 'manual' : (gateway || 'razorpay'),
      gatewayTransactionId: paymentMethod === 'cash'
        ? undefined
        : (gatewayTransactionId || `TXN${Date.now()}`),
      paymentStatus: status,
      paymentDate: new Date(),
      notes
    });

    if (bookingId && status === 'completed') {
      await Booking.findByIdAndUpdate(bookingId, {
        status: 'confirmed',
        paymentStatus: 'paid',
        updatedAt: Date.now()
      });
    }

    if (orderId) {
      await Order.findByIdAndUpdate(orderId, {
        paymentStatus: status,
        status: status === 'completed' ? 'confirmed' : 'pending',
        updatedAt: Date.now()
      });
    }

    if (status === 'completed') {
      await User.findByIdAndUpdate(req.user.userId, {
        $inc: { totalSpent: numericAmount }
      });
    }

    const user = await User.findById(req.user.userId);
    const booking = bookingId ? await Booking.findById(bookingId) : null;
    const order = orderId ? await Order.findById(orderId) : null;
    const relatedDetails = booking
      ? `Booking: ${booking.bookingNumber} at ${booking.venueName}`
      : `Order: ${order.orderNumber} - ${order.item}`;
    const paymentDate = payment.paymentDate.toLocaleDateString();

    await sendUserNotification(user, {
      subject: `Payment ${status} - ${payment.paymentNumber}`,
      message: `Hi ${user ? user.name : 'there'}, your GatherGO payment has been recorded.\nPayment number: ${payment.paymentNumber}\n${relatedDetails}\nAmount: INR ${payment.amount.toLocaleString('en-IN')}\nMethod: ${payment.paymentMethod}\nStatus: ${payment.paymentStatus}\nDate: ${paymentDate}\n${payment.gatewayTransactionId ? `Transaction ID: ${payment.gatewayTransactionId}\n` : ''}\nThank you for choosing GatherGO!`,
      smsMessage: `GatherGO payment ${payment.paymentNumber}: ${relatedDetails}. INR ${payment.amount.toLocaleString('en-IN')} by ${payment.paymentMethod}; status ${payment.paymentStatus}; ${paymentDate}.${payment.gatewayTransactionId ? ` Txn ${payment.gatewayTransactionId}.` : ''}`
    });

    res.status(201).json({ success: true, payment });
  } catch (error) {
    console.error('Error creating payment:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get user's payments
exports.getUserPayments = async (req, res) => {
  try {
    const payments = await Payment.find({ user: req.user.userId })
      .populate('booking', 'venueName eventType eventDate totalAmount status')
      .populate('order', 'item totalAmount status orderNumber')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: payments.length, payments });
  } catch (error) {
    console.error('Error fetching user payments:', error);
    res.status(500).json({ error: 'Failed to fetch payments' });
  }
};

// Get single payment
exports.getPayment = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id)
      .populate('booking', 'venueName eventType eventDate totalAmount status')
      .populate('order', 'item totalAmount status orderNumber')
      .populate('user', 'name email');

    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    if (payment.user._id.toString() !== req.user.userId && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' });
    }

    res.json({ success: true, payment });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update payment status
exports.updatePaymentStatus = async (req, res) => {
  try {
    const { status, gatewayResponse } = req.body;

    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      {
        paymentStatus: status,
        gatewayResponse,
        updatedAt: Date.now()
      },
      { new: true       }
    ).populate('booking', 'venueName eventType eventDate totalAmount status')
     .populate('order', 'item totalAmount status orderNumber');

    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    if (status === 'completed' && payment.booking) {
      await Booking.findByIdAndUpdate(payment.booking._id, {
        status: 'confirmed',
        paymentStatus: 'paid',
        updatedAt: Date.now()
      });
    }

    if (payment.order) {
      await Order.findByIdAndUpdate(payment.order._id, {
        paymentStatus: status,
        status: status === 'completed' ? 'confirmed' : 'pending',
        updatedAt: Date.now()
      });
    }

    res.json({ success: true, payment });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Process refund
exports.processRefund = async (req, res) => {
  try {
    const { refundAmount, refundReason } = req.body;

    const payment = await Payment.findById(req.params.id);
    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    if (payment.paymentStatus !== 'completed') {
      return res.status(400).json({ error: 'Only completed payments can be refunded' });
    }

    if (refundAmount > payment.amount) {
      return res.status(400).json({ error: 'Refund amount cannot exceed payment amount' });
    }

    const updatedPayment = await Payment.findByIdAndUpdate(
      req.params.id,
      {
        refundAmount,
        refundReason,
        paymentStatus: 'refunded',
        refundDate: Date.now(),
        updatedAt: Date.now()
      },
      { new: true }
    );

    await User.findByIdAndUpdate(payment.user, {
      $inc: { totalSpent: -refundAmount }
    });

    res.json({ success: true, payment: updatedPayment });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get payment statistics
exports.getPaymentStats = async (req, res) => {
  try {
    const userId = req.user.userId;

    const stats = await Payment.aggregate([
      { $match: { user: new mongoose.Types.ObjectId(userId) } },
      {
        $group: {
          _id: null,
          totalPayments: { $sum: 1 },
          totalAmount: { $sum: '$amount' },
          completedPayments: {
            $sum: { $cond: [{ $eq: ['$paymentStatus', 'completed'] }, 1, 0] }
          },
          pendingPayments: {
            $sum: { $cond: [{ $eq: ['$paymentStatus', 'pending'] }, 1, 0] }
          },
          refundedAmount: { $sum: '$refundAmount' }
        }
      }
    ]);

    const result = stats[0] || {
      totalPayments: 0,
      totalAmount: 0,
      completedPayments: 0,
      pendingPayments: 0,
      refundedAmount: 0
    };

    res.json({ success: true, stats: result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
