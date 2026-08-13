const mongoose = require('mongoose');
const User = require('../models/User');
const Order = require('../models/Order');
const Booking = require('../models/Booking');
const Payment = require('../models/Payment');
require('dotenv').config();

const testUserData = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/gathergo');

    console.log('🔗 Connected to MongoDB for user data testing');

    // Get the test user
    const user = await User.findOne({ email: 'saikrishna@gmail.com' });
    
    if (!user) {
      console.log('❌ User not found. Please run: npm run seed-user');
      return;
    }

    console.log('✅ USER FOUND:');
    console.log(`   Name: ${user.name}`);
    console.log(`   Email: ${user.email}`);
    console.log(`   ID: ${user._id}`);
    console.log('');

    // Get user's actual orders
    const orders = await Order.find({ user: user._id });
    console.log('📦 ORDERS:');
    console.log(`   Count: ${orders.length}`);
    if (orders.length > 0) {
      orders.forEach((order, index) => {
        console.log(`   ${index + 1}. ${order.item} - ₹${order.totalAmount} (${order.status})`);
      });
    } else {
      console.log('   No orders found - This is correct for a new user!');
    }
    console.log('');

    // Get user's actual bookings
    const bookings = await Booking.find({ user: user._id });
    console.log('🏨 BOOKINGS:');
    console.log(`   Count: ${bookings.length}`);
    if (bookings.length > 0) {
      bookings.forEach((booking, index) => {
        console.log(`   ${index + 1}. ${booking.eventName} - ₹${booking.totalAmount} (${booking.status})`);
      });
    } else {
      console.log('   No bookings found - This is correct for a new user!');
    }
    console.log('');

    // Get user's actual payments
    const payments = await Payment.find({ user: user._id });
    console.log('💳 PAYMENTS:');
    console.log(`   Count: ${payments.length}`);
    if (payments.length > 0) {
      payments.forEach((payment, index) => {
        console.log(`   ${index + 1}. ₹${payment.amount} via ${payment.paymentMethod} (${payment.paymentStatus})`);
      });
    } else {
      console.log('   No payments found - This is correct for a new user!');
    }
    console.log('');

    // Summary
    console.log('📊 SUMMARY:');
    console.log(`   Total Orders: ${orders.length}`);
    console.log(`   Total Bookings: ${bookings.length}`);
    console.log(`   Total Payments: ${payments.length}`);
    console.log(`   Total Spent: ₹${user.totalSpent}`);
    console.log('');

    if (orders.length === 0 && bookings.length === 0 && payments.length === 0) {
      console.log('✅ PERFECT! Your profile should now show empty lists.');
      console.log('   When you place orders or make bookings, they will appear here.');
    } else {
      console.log('⚠️  You have some data. This will appear in your profile.');
    }

  } catch (error) {
    console.error('❌ Error testing user data:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
};

// Run the test
testUserData();
