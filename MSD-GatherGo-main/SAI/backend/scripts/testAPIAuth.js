const mongoose = require('mongoose');
const User = require('../models/User');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const testAPIAuth = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/gathergo');

    console.log('🔗 Connected to MongoDB for API auth testing');

    // Get the test user
    const user = await User.findOne({ email: 'saikrishna@gmail.com' });
    
    if (!user) {
      console.log('❌ User not found. Please run: npm run seed-user');
      return;
    }

    // Generate JWT token like the frontend would
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || 'your-secret-key', {
      expiresIn: '7d'
    });

    console.log('✅ USER FOUND:');
    console.log(`   Name: ${user.name}`);
    console.log(`   Email: ${user.email}`);
    console.log(`   ID: ${user._id}`);
    console.log(`   Token Generated: ${token.substring(0, 20)}...`);
    console.log('');

    // Test the API endpoints that the frontend calls
    console.log('🧪 TESTING API ENDPOINTS:');
    console.log('');

    // Test 1: Orders endpoint
    console.log('1. Testing GET /api/orders/my-orders');
    try {
      const response = await fetch('http://localhost:5002/api/orders/my-orders', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log(`   ✅ Status: ${response.status}`);
        console.log(`   ✅ Orders Count: ${data.orders ? data.orders.length : 0}`);
        console.log(`   ✅ Response: ${data.success ? 'Success' : 'Failed'}`);
      } else {
        const error = await response.json();
        console.log(`   ❌ Status: ${response.status}`);
        console.log(`   ❌ Error: ${error.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.log(`   ❌ Network Error: ${error.message}`);
    }
    console.log('');

    // Test 2: Bookings endpoint
    console.log('2. Testing GET /api/bookings/my-bookings');
    try {
      const response = await fetch('http://localhost:5002/api/bookings/my-bookings', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log(`   ✅ Status: ${response.status}`);
        console.log(`   ✅ Bookings Count: ${data.bookings ? data.bookings.length : 0}`);
        console.log(`   ✅ Response: ${data.success ? 'Success' : 'Failed'}`);
      } else {
        const error = await response.json();
        console.log(`   ❌ Status: ${response.status}`);
        console.log(`   ❌ Error: ${error.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.log(`   ❌ Network Error: ${error.message}`);
    }
    console.log('');

    // Test 3: Payments endpoint
    console.log('3. Testing GET /api/payments/my-payments');
    try {
      const response = await fetch('http://localhost:5002/api/payments/my-payments', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log(`   ✅ Status: ${response.status}`);
        console.log(`   ✅ Payments Count: ${data.payments ? data.payments.length : 0}`);
        console.log(`   ✅ Response: ${data.success ? 'Success' : 'Failed'}`);
      } else {
        const error = await response.json();
        console.log(`   ❌ Status: ${response.status}`);
        console.log(`   ❌ Error: ${error.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.log(`   ❌ Network Error: ${error.message}`);
    }
    console.log('');

    // Test 4: Auth/me endpoint
    console.log('4. Testing GET /api/auth/me');
    try {
      const response = await fetch('http://localhost:5002/api/auth/me', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log(`   ✅ Status: ${response.status}`);
        console.log(`   ✅ User Data: ${data.user ? 'Retrieved' : 'Not found'}`);
        console.log(`   ✅ Response: ${data.success ? 'Success' : 'Failed'}`);
      } else {
        const error = await response.json();
        console.log(`   ❌ Status: ${response.status}`);
        console.log(`   ❌ Error: ${error.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.log(`   ❌ Network Error: ${error.message}`);
    }
    console.log('');

    console.log('📋 SUMMARY:');
    console.log('   All API endpoints tested with authentication');
    console.log('   If all show ✅, your frontend should work correctly');
    console.log('   If any show ❌, check the server logs for errors');

  } catch (error) {
    console.error('❌ Error testing API auth:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
};

// Run the test
testAPIAuth();
