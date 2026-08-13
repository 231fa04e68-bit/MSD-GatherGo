const express = require('express');
const router = express.Router();

// Mock SMS service - In production, integrate with real SMS providers
// Indian SMS Services: MSG91, TextLocal, Twilio, AWS SNS, Firebase

const sendOrderConfirmationSMS = async (req, res) => {
  try {
    const { phoneNumber, message } = req.body;

    // Validate phone number
    if (!phoneNumber || !message) {
      return res.status(400).json({ 
        success: false, 
        message: 'Phone number and message are required' 
      });
    }

    // Validate Indian phone number format
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phoneNumber)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid Indian phone number format' 
      });
    }

    // Mock SMS sending - In production, replace with actual SMS API call
    console.log('=== SMS SERVICE ===');
    console.log('To:', phoneNumber);
    console.log('Message:', message);
    console.log('==================');

    // Example integration with MSG91 (popular Indian SMS service)
    /*
    const msg91Response = await fetch('https://api.msg91.com/api/v5/flow/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'authkey': process.env.MSG91_AUTH_KEY
      },
      body: JSON.stringify({
        flow_id: 'your_flow_id',
        mobiles: `91${phoneNumber}`,
        VAR1: message
      })
    });
    */

    // Example integration with Twilio
    /*
    const twilio = require('twilio')(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
    await twilio.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: `+91${phoneNumber}`
    });
    */

    // Mock successful response
    const mockResponse = {
      success: true,
      messageId: `MSG_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      sentAt: new Date().toISOString(),
      phoneNumber: phoneNumber,
      provider: 'mock_sms_service',
      deliveryStatus: 'sent'
    };

    // Simulate SMS delivery delay
    setTimeout(() => {
      console.log(`SMS delivered to ${phoneNumber} successfully`);
    }, 2000);

    res.status(200).json(mockResponse);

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
    providers: ['MSG91', 'Twilio', 'AWS SNS', 'TextLocal'],
    note: 'Configure SMS provider credentials in .env file'
  });
};

router.post('/send-sms', sendOrderConfirmationSMS);
router.get('/test', testSMS);

module.exports = router;
