const mongoose = require('mongoose');
const User = require('../models/User');
const Order = require('../models/Order');
const Booking = require('../models/Booking');
const Payment = require('../models/Payment');
require('dotenv').config();

const testUser = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/gathergo');

    console.log('🔗 Connected to MongoDB for user testing');

    // Find user by email
    const user = await User.findOne({ email: 'saikrishna@gmail.com' });
    
    if (user) {
      console.log('✅ USER FOUND IN DATABASE!');
      console.log('📋 User Details:');
      console.log(`   ID: ${user._id}`);
      console.log(`   Name: ${user.name}`);
      console.log(`   Email: ${user.email}`);
      console.log(`   Phone: ${user.phone}`);
      console.log(`   Role: ${user.role}`);
      console.log(`   Active: ${user.isActive}`);
      console.log(`   Created: ${user.createdAt}`);
      console.log(`   Total Bookings: ${user.totalBookings}`);
      console.log(`   Total Orders: ${user.totalOrders}`);
      console.log(`   Total Spent: ₹${user.totalSpent}`);
      
      // Check related data
      try {
        const orders = await Order.find({ user: user._id });
        const bookings = await Booking.find({ user: user._id });
        const payments = await Payment.find({ $or: [{ user: user._id }, { user: user._id }] });
        
        console.log('');
        console.log('📊 Related Data:');
        console.log(`   Orders Count: ${orders.length}`);
        console.log(`   Bookings Count: ${bookings.length}`);
        console.log(`   Payments Count: ${payments.length}`);
        
        if (orders.length > 0) {
          console.log('   📦 Recent Orders:');
          orders.forEach((order, index) => {
            console.log(`     ${index + 1}. ${order.item} - ₹${order.totalAmount} (${order.status})`);
          });
        }
        
        if (bookings.length > 0) {
          console.log('   🏨 Recent Bookings:');
          bookings.forEach((booking, index) => {
            console.log(`     ${index + 1}. ${booking.eventName} - ₹${booking.totalAmount} (${booking.status})`);
          });
        }
        
        if (payments.length > 0) {
          console.log('   💳 Recent Payments:');
          payments.forEach((payment, index) => {
            console.log(`     ${index + 1}. ₹${payment.amount} via ${payment.paymentMethod} (${payment.paymentStatus})`);
          });
        }
        
      } catch (error) {
        console.log('   ⚠️  Related data not available yet (models may not be registered)');
      }
      
    } else {
      console.log('❌ USER NOT FOUND IN DATABASE!');
      console.log('💡 Try running: npm run seed-user');
    }

  } catch (error) {
    console.error('❌ Error testing user:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
};

// Run the test
testUser();
