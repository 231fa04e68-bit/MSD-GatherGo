const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

const testRegistration = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/gathergo');

    console.log('🔗 Connected to MongoDB for registration testing');

    // Test user data
    const testUser = {
      name: 'Test User',
      email: 'testuser@gmail.com',
      password: 'test123456',
      phone: '9876543210'
    };

    console.log('📝 Testing user registration...');
    console.log('   Email:', testUser.email);
    console.log('   Password:', testUser.password);
    console.log('   Phone:', testUser.phone);

    // Check if user already exists and delete for testing
    const existingUser = await User.findOne({ email: testUser.email });
    if (existingUser) {
      console.log('🗑️  Removing existing test user...');
      await User.deleteOne({ email: testUser.email });
    }

    // Create user
    const user = await User.create(testUser);
    
    console.log('✅ Registration test successful!');
    console.log('📋 Created User:');
    console.log(`   ID: ${user._id}`);
    console.log(`   Name: ${user.name}`);
    console.log(`   Email: ${user.email}`);
    console.log(`   Phone: ${user.phone}`);
    console.log(`   Role: ${user.role}`);
    console.log(`   Created: ${user.createdAt}`);
    console.log(`   Password Hashed: ${user.password.length} characters`);

    // Test password comparison
    const isPasswordValid = await user.comparePassword(testUser.password);
    console.log(`   Password Verification: ${isPasswordValid ? '✅ Valid' : '❌ Invalid'}`);

    // Clean up test user
    await User.deleteOne({ email: testUser.email });
    console.log('🗑️  Test user cleaned up');

  } catch (error) {
    console.error('❌ Registration test failed:', error.message);
    console.error('Stack:', error.stack);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
};

// Run the test
testRegistration();
