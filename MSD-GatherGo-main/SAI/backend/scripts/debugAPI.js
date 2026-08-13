const mongoose = require('mongoose');
const User = require('../models/User');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const debugAPI = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/gathergo');

    console.log('🔗 Connected to MongoDB for API debugging');

    // Get your user
    const user = await User.findOne({ email: 'saikrishna@gmail.com' });
    
    if (!user) {
      console.log('❌ User not found. Please run: npm run seed-user');
      return;
    }

    console.log('👤 USER DETAILS:');
    console.log(`   Name: ${user.name}`);
    console.log(`   Email: ${user.email}`);
    console.log(`   ID: ${user._id}`);
    console.log(`   ID Type: ${typeof user._id}`);
    console.log(`   ID String: ${user._id.toString()}`);
    console.log('');

    // Generate JWT token like the frontend would
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || 'your-secret-key', {
      expiresIn: '7d'
    });

    console.log('🔑 TOKEN DETAILS:');
    console.log(`   Token: ${token.substring(0, 50)}...`);
    
    // Decode token to verify
    const decoded = jwt.decode(token);
    console.log(`   Decoded userId: ${decoded.userId}`);
    console.log(`   Decoded Type: ${typeof decoded.userId}`);
    console.log('');

    // Test the API with detailed logging
    console.log('🧪 TESTING BOOKINGS API WITH DEBUG:');
    
    try {
      const response = await fetch('http://localhost:5002/api/bookings/my-bookings', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      console.log(`   Status: ${response.status}`);
      
      if (response.ok) {
        const data = await response.json();
        console.log(`   Success: ${data.success}`);
        console.log(`   Bookings Count: ${data.bookings ? data.bookings.length : 0}`);
        
        if (data.bookings && data.bookings.length > 0) {
          console.log('   Bookings Details:');
          data.bookings.forEach((booking, i) => {
            console.log(`     ${i+1}. User: ${booking.user}`);
            console.log(`        Matches Your ID: ${booking.user.toString() === user._id.toString()}`);
            console.log(`        Event: ${booking.eventName || booking.eventType}`);
          });
        }
      } else {
        const error = await response.json();
        console.log(`   Error: ${error.error}`);
      }
    } catch (error) {
      console.log(`   Network Error: ${error.message}`);
    }
    console.log('');

    // Test Payments API
    console.log('🧪 TESTING PAYMENTS API WITH DEBUG:');
    
    try {
      const response = await fetch('http://localhost:5002/api/payments/my-payments', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      console.log(`   Status: ${response.status}`);
      
      if (response.ok) {
        const data = await response.json();
        console.log(`   Success: ${data.success}`);
        console.log(`   Payments Count: ${data.payments ? data.payments.length : 0}`);
        
        if (data.payments && data.payments.length > 0) {
          console.log('   Payments Details:');
          data.payments.forEach((payment, i) => {
            console.log(`     ${i+1}. User: ${payment.user}`);
            console.log(`        Matches Your ID: ${payment.user.toString() === user._id.toString()}`);
            console.log(`        Amount: ₹${payment.amount}`);
          });
        }
      } else {
        const error = await response.json();
        console.log(`   Error: ${error.error}`);
      }
    } catch (error) {
      console.log(`   Network Error: ${error.message}`);
    }

  } catch (error) {
    console.error('❌ Error debugging API:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
};

// Run the debug
debugAPI();
