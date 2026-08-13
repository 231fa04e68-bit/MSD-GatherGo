const mongoose = require('mongoose');
const Booking = require('../models/Booking');
const Payment = require('../models/Payment');
const User = require('../models/User');
require('dotenv').config();

const checkData = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/gathergo');

    console.log('🔗 Connected to MongoDB for data checking');

    // Get your user
    const yourUser = await User.findOne({ email: 'saikrishna@gmail.com' });
    console.log('👤 Your User ID:', yourUser ? yourUser._id : 'Not found');
    console.log('');

    // Check all bookings
    const bookings = await Booking.find({});
    console.log('📋 ALL BOOKINGS IN DATABASE:');
    console.log(`   Total: ${bookings.length}`);
    bookings.forEach((booking, i) => {
      const isYours = yourUser && booking.user.toString() === yourUser._id.toString();
      console.log(`   ${i+1}. User: ${booking.user} ${isYours ? '(YOURS)' : '(OTHER)'}`);
      console.log(`       Event: ${booking.eventName || booking.eventType}`);
      console.log(`       Status: ${booking.status}`);
    });
    console.log('');

    // Check all payments
    const payments = await Payment.find({});
    console.log('💳 ALL PAYMENTS IN DATABASE:');
    console.log(`   Total: ${payments.length}`);
    payments.forEach((payment, i) => {
      const isYours = yourUser && payment.user.toString() === yourUser._id.toString();
      console.log(`   ${i+1}. User: ${payment.user} ${isYours ? '(YOURS)' : '(OTHER)'}`);
      console.log(`       Amount: ₹${payment.amount}`);
      console.log(`       Method: ${payment.paymentMethod}`);
      console.log(`       Status: ${payment.paymentStatus}`);
    });
    console.log('');

    // Count your data specifically
    if (yourUser) {
      const yourBookings = await Booking.find({ user: yourUser._id });
      const yourPayments = await Payment.find({ user: yourUser._id });
      
      console.log('📊 YOUR SPECIFIC DATA:');
      console.log(`   Your Bookings: ${yourBookings.length}`);
      console.log(`   Your Payments: ${yourPayments.length}`);
      
      if (yourBookings.length === 0 && yourPayments.length === 0) {
        console.log('   ✅ Perfect! You have no data, so profile should show empty lists.');
      } else {
        console.log('   ⚠️  You have some data that should appear in your profile.');
      }
    }

  } catch (error) {
    console.error('❌ Error checking data:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
};

// Run the check
checkData();
