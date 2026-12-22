const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const User = require('../models/User');
const Payment = require('../models/Payment');
const { authenticate } = require('../middleware/auth');
const { sendEmail } = require('../utils/emailService');

// Create a new order
const createOrder = async (req, res) => {
  try {
    const allowedPaymentMethods = ['cash', 'cod', 'card', 'upi', 'netbanking'];
    const requestedPaymentMethod = req.body.paymentMethod;

    if (!allowedPaymentMethods.includes(requestedPaymentMethod)) {
      return res.status(400).json({
        success: false,
        message: 'Payment method must be cash on delivery or an online payment method'
      });
    }

    const paymentMethod = requestedPaymentMethod === 'cod' ? 'cash' : requestedPaymentMethod;
    const isCashOnDelivery = paymentMethod === 'cash';

    const orderData = {
      ...req.body,
      paymentMethod,
      paymentStatus: isCashOnDelivery ? 'pending' : 'completed',
      user: req.user.userId
    };

    // Generate order number
    orderData.orderNumber = Order.generateOrderNumber();

    // Clean phone number to remove any formatting
    if (orderData.eventDetails && orderData.eventDetails.phoneNumber) {
      orderData.eventDetails.phoneNumber = orderData.eventDetails.phoneNumber.replace(/\D/g, '');
    }

    const order = await Order.create(orderData);

    let payment;
    try {
      payment = await Payment.create({
        user: req.user.userId,
        order: order._id,
        paymentNumber: Payment.generatePaymentNumber(),
        amount: order.totalAmount,
        currency: 'INR',
        paymentMethod,
        paymentStatus: isCashOnDelivery ? 'pending' : 'completed',
        gateway: isCashOnDelivery ? 'manual' : 'razorpay',
        gatewayTransactionId: isCashOnDelivery
          ? undefined
          : (req.body.gatewayTransactionId || `TXN${Date.now()}`),
        gatewayResponse: isCashOnDelivery
          ? { mode: 'cash_on_delivery' }
          : { mode: 'online', transactionId: req.body.gatewayTransactionId },
        cardDetails: paymentMethod === 'card' && req.body.paymentDetails?.cardLast4
          ? {
              cardLast4: req.body.paymentDetails.cardLast4,
              cardholderName: req.body.paymentDetails.cardName
            }
          : undefined,
        upiDetails: paymentMethod === 'upi' && req.body.paymentDetails?.upiId
          ? { upiId: req.body.paymentDetails.upiId, vpa: req.body.paymentDetails.upiId }
          : undefined,
        netBankingDetails: paymentMethod === 'netbanking' && req.body.paymentDetails?.bankName
          ? { bankName: req.body.paymentDetails.bankName }
          : undefined,
        source: 'web',
        notes: `Catering order ${order.orderNumber}`
      });
    } catch (paymentError) {
      await Order.findByIdAndDelete(order._id);
      throw paymentError;
    }

    if (!isCashOnDelivery) {
      await User.findByIdAndUpdate(req.user.userId, {
        $inc: { totalSpent: order.totalAmount }
      });
    }

    // Send order confirmation email
    const user = await User.findById(req.user.userId);
    if (user) {
      await sendEmail({
        email: user.email,
        subject: `Order Placed - ${order.orderNumber}`,
        message: `Hi ${user.name},\n\nYour catering order for ${order.item} has been successfully placed!\nOrder Number: ${order.orderNumber}\nTotal Amount: ₹${order.totalAmount.toLocaleString()}\n\nThank you for choosing GatherGO!`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
            <h2 style="color: #db2777;">Order Placed Successfully!</h2>
            <p>Hi <strong>${user.name}</strong>,</p>
            <p>Your catering order for <strong>${order.item}</strong> has been successfully placed.</p>
            <div style="background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <p style="margin: 5px 0;"><strong>Order Number:</strong> ${order.orderNumber}</p>
              <p style="margin: 5px 0;"><strong>Item:</strong> ${order.item}</p>
              <p style="margin: 5px 0;"><strong>Number of Plates:</strong> ${order.numberOfPlates}</p>
              <p style="margin: 5px 0;"><strong>Total Amount:</strong> ₹${order.totalAmount.toLocaleString()}</p>
            </div>
            <p>We are preparing your order and will contact you soon!</p>
            <p>Best regards,<br><strong>The GatherGO Team</strong></p>
          </div>
        `
      });
    }

    res.status(201).json({
      success: true,
      message: 'Order created successfully. Confirmation email sent.',
      order,
      payment
    });

  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create order',
      error: error.message
    });
  }
};

// Get user's orders
const getUserOrders = async (req, res) => {
  try {
    const userOrders = await Order.find({ user: req.user.userId })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      orders: userOrders
    });

  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders',
      error: error.message
    });
  }
};

// Get order by ID
const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await Order.findById(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check if user owns the order
    if (order.user.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    res.status(200).json({
      success: true,
      order
    });

  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch order',
      error: error.message
    });
  }
};

// Cancel order (user can cancel pending or confirmed orders)
const cancelOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await Order.findById(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    if (order.user.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    const cancellableStatuses = ['pending', 'confirmed'];
    if (!cancellableStatuses.includes(order.status)) {
      return res.status(400).json({
        success: false,
        message: 'This order can no longer be cancelled'
      });
    }

    order.status = 'cancelled';
    order.updatedAt = new Date();
    if (!order.tracking) order.tracking = {};
    order.tracking.cancelled = {
      at: new Date(),
      reason: 'Cancelled by user'
    };
    await order.save();

    res.status(200).json({
      success: true,
      message: 'Order cancelled successfully',
      order
    });
  } catch (error) {
    console.error('Error cancelling order:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to cancel order',
      error: error.message
    });
  }
};

// Update order status
const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await Order.findById(id);
    
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check if user owns the order
    if (order.user.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    order.status = status;
    order.updatedAt = new Date();
    await order.save();

    res.status(200).json({
      success: true,
      message: 'Order status updated successfully',
      order
    });

  } catch (error) {
    console.error('Error updating order:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update order',
      error: error.message
    });
  }
};

// Test endpoint
const testOrders = (req, res) => {
  res.json({
    message: 'Orders API is working',
    endpoints: [
      'POST /api/orders/create',
      'GET /api/orders/my-orders',
      'GET /api/orders/:id',
      'PUT /api/orders/:id/status'
    ]
  });
};

router.post('/create', authenticate, createOrder);
router.get('/my-orders', authenticate, getUserOrders);
router.patch('/:id/cancel', authenticate, cancelOrder);
router.get('/:id', authenticate, getOrderById);
router.put('/:id/status', authenticate, updateOrderStatus);
router.get('/test', testOrders);

module.exports = router;
