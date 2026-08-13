const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
require('dotenv').config();

const seedUser = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/gathergo', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('🔗 Connected to MongoDB for user seeding');

    // Check if user already exists
    const existingUser = await User.findOne({ email: 'saikrishna@gmail.com' });
    
    if (existingUser) {
      console.log('✅ User saikrishna@gmail.com already exists in database');
      console.log('📋 User Details:');
      console.log(`   Name: ${existingUser.name}`);
      console.log(`   Email: ${existingUser.email}`);
      console.log(`   Role: ${existingUser.role}`);
      console.log(`   Created: ${existingUser.createdAt}`);
      return;
    }

    // Create user
    const hashedPassword = await bcrypt.hash('password123', 10);
    
    const user = new User({
      name: 'Sai Krishna',
      email: 'saikrishna@gmail.com',
      password: hashedPassword,
      phone: '9876543210',
      role: 'user',
      address: {
        street: '123 Main Street',
        city: 'Bangalore',
        state: 'Karnataka',
        postalCode: '560001',
        country: 'India'
      },
      preferences: {
        notifications: {
          email: true,
          sms: true,
          push: true
        },
        language: 'english',
        currency: 'INR'
      },
      isActive: true
    });

    await user.save();
    
    console.log('✅ User created successfully!');
    console.log('📋 User Details:');
    console.log(`   Name: ${user.name}`);
    console.log(`   Email: ${user.email}`);
    console.log(`   Phone: ${user.phone}`);
    console.log(`   Password: password123`);
    console.log(`   Role: ${user.role}`);
    console.log(`   Created: ${user.createdAt}`);
    console.log('');
    console.log('🔑 Login Credentials:');
    console.log(`   Email: saikrishna@gmail.com`);
    console.log(`   Password: password123`);
    console.log('');
    console.log('🌐 You can now login with these credentials');

  } catch (error) {
    console.error('❌ Error seeding user:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
};

// Run the seed
seedUser();
