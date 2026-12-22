const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { authenticate } = require('../middleware/auth');
const { sendSMS } = require('../utils/smsService');

const sendOrderConfirmationSMS = async (req, res) => {
  try {
    const { message } = req.body;
    const user = await User.findById(req.user.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    if (!user.phone || !message) {
      return res.status(400).json({ 
        success: false, 
        message: 'A registered phone number and message are required'
      });
    }

    const result = await sendSMS(user.phone, message);
    res.status(200).json({
      success: true,
      phoneNumber: user.phone,
      provider: 'twilio',
      delivery: result.response
    });

  } catch (error) {
    console.error('SMS sending failed:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to send SMS',
      error: error.message 
    });
  }
};

// Test SMS endpoint
const testSMS = (req, res) => {
  res.json({
    message: 'SMS service is running',
    provider: 'Twilio',
    requiredEnvironmentVariables: [
      'TWILIO_ACCOUNT_SID',
      'TWILIO_AUTH_TOKEN',
      'TWILIO_PHONE_NUMBER'
    ]
  });
};

router.post('/send-sms', authenticate, sendOrderConfirmationSMS);
router.get('/test', testSMS);

module.exports = router;
