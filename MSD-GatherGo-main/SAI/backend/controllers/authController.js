const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { sendEmail } = require('../utils/emailService');
const crypto = require('crypto');

// Generate JWT Token
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET || 'your-secret-key', {
    expiresIn: '7d'
  });
};

// Register User
exports.register = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    // Normalize email to lowercase to match User model behavior
    const normalizedEmail = email.toLowerCase().trim();

    // Validate required fields
    if (!name || !normalizedEmail || !password) {
      return res.status(400).json({ error: 'Please provide all required fields' });
    }

    // Validate email format
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(normalizedEmail)) {
      return res.status(400).json({ error: 'Please provide a valid email address' });
    }

    // Validate password length
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters long' });
    }

    // Validate phone number (if provided)
    if (phone) {
      const phoneRegex = /^[6-9]\d{9}$/;
      if (!phoneRegex.test(phone.replace(/\D/g, ''))) {
        return res.status(400).json({ error: 'Please provide a valid 10-digit phone number starting with 6, 7, 8, or 9' });
      }
    }

    // Check if user already exists (using normalized email)
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({
        code: 'ACCOUNT_EXISTS',
        error: 'User already exists with this email'
      });
    }

    // Create user with normalized email
    const user = await User.create({
      name,
      email: normalizedEmail,
      password,
      phone
    });

    // Generate token
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: 'User registered successfully.',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        profilePicture: user.profilePicture
      }
    });

    // Email delivery should not hold the registration request open after the account is saved.
    sendEmail({
      email: user.email,
      subject: 'Welcome to GatherGO!',
      message: `Hi ${user.name},\n\nYour account has been created successfully. Welcome to GatherGO! We're excited to have you on board. You can now browse venues, book events, and order catering services.\n\nBest regards,\nThe GatherGO Team`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
          <h2 style="color: #db2777;">Welcome to GatherGO!</h2>
          <p>Hi <strong>${user.name}</strong>,</p>
          <p>Your account has been created successfully. We're excited to have you on board. You can now:</p>
          <ul>
            <li>Browse premium event venues</li>
            <li>Book venues for your special occasions</li>
            <li>Order high-quality catering services</li>
          </ul>
          <p>If you have any questions, feel free to reach out to us.</p>
          <p>Best regards,<br><strong>The GatherGO Team</strong></p>
        </div>
      `
    }).then((result) => {
      if (!result.success) {
        console.error(`Welcome email could not be sent to ${user.email}:`, result.error);
      }
    }).catch((error) => {
      console.error(`Unexpected welcome email error for ${user.email}:`, error);
    });
  } catch (error) {
    console.error('Registration error:', error);
    
    // Handle specific validation errors
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ error: errors.join(', ') });
    }
    
    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(409).json({
        code: 'ACCOUNT_EXISTS',
        error: 'User already exists with this email'
      });
    }
    
    res.status(500).json({ error: 'Registration failed. Please try again.' });
  }
};

// Login User
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Normalize email to lowercase to match User model behavior
    const normalizedEmail = email.toLowerCase().trim();

    // Find user
    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Update last login
    await User.findByIdAndUpdate(user._id, {
      lastLogin: new Date()
    });

    // Generate token
    const token = generateToken(user._id);

    // Send login notification email
    await sendEmail({
      email: user.email,
      subject: 'New Login to your GatherGO Account',
      message: `Hi ${user.name},\n\nYou just logged in to your GatherGO account at ${new Date().toLocaleString()}. If this wasn't you, please change your password immediately.`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
          <h3 style="color: #db2777;">New Login Detected</h3>
          <p>Hi <strong>${user.name}</strong>,</p>
          <p>A new login was detected for your GatherGO account at:</p>
          <p style="background: #f3f4f6; padding: 10px; border-radius: 5px;"><strong>${new Date().toLocaleString()}</strong></p>
          <p>If this was you, you can ignore this email. If not, please <strong>change your password immediately</strong> to secure your account.</p>
          <p>Best regards,<br><strong>The GatherGO Team</strong></p>
        </div>
      `
    });

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        profilePicture: user.profilePicture,
        totalBookings: user.totalBookings,
        totalSpent: user.totalSpent
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Forgot Password - Send OTP
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const normalizedEmail = email.toLowerCase().trim();
    
    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(404).json({ error: 'User not found with this email' });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Set expiry (10 minutes)
    user.resetPasswordOTP = otp;
    user.resetPasswordExpires = Date.now() + 10 * 60 * 1000;
    await user.save();

    // Send OTP email
    await sendEmail({
      email: user.email,
      subject: 'GatherGO - Password Reset OTP',
      message: `Your OTP for password reset is: ${otp}. It is valid for 10 minutes.`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333; text-align: center;">
          <h2 style="color: #db2777;">Password Reset OTP</h2>
          <p>You requested to reset your password. Use the OTP below to proceed:</p>
          <div style="font-size: 32px; font-bold; letter-spacing: 5px; margin: 20px 0; color: #db2777;">
            ${otp}
          </div>
          <p>This OTP is valid for <strong>10 minutes</strong>. If you didn't request this, please ignore this email.</p>
        </div>
      `
    });

    res.json({ success: true, message: 'OTP sent to your email' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Verify OTP
exports.verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const normalizedEmail = email.toLowerCase().trim();
    
    const user = await User.findOne({
      email: normalizedEmail,
      resetPasswordOTP: otp,
      resetPasswordExpires: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({ error: 'Invalid or expired OTP' });
    }

    res.json({ success: true, message: 'OTP verified successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Reset Password
exports.resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    const normalizedEmail = email.toLowerCase().trim();
    
    const user = await User.findOne({
      email: normalizedEmail,
      resetPasswordOTP: otp,
      resetPasswordExpires: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({ error: 'Invalid or expired OTP' });
    }

    // Set new password
    user.password = newPassword;
    user.resetPasswordOTP = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    // Send confirmation email
    await sendEmail({
      email: user.email,
      subject: 'GatherGO - Password Reset Successful',
      message: 'Your password has been successfully reset. You can now login with your new password.',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
          <h3 style="color: #db2777;">Password Reset Successful</h3>
          <p>Hi <strong>${user.name}</strong>,</p>
          <p>Your GatherGO password has been successfully updated. You can now login using your new password.</p>
          <p>If you didn't perform this action, please contact our support team immediately.</p>
          <p>Best regards,<br><strong>The GatherGO Team</strong></p>
        </div>
      `
    });

    res.json({ success: true, message: 'Password reset successful' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// Change Password (authenticated)
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: 'Please provide current and new password' });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ error: 'New password must be at least 6 characters long' });
    }

    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const isPasswordValid = await user.comparePassword(currentPassword);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Current password is incorrect' });
    }

    user.password = newPassword;
    await user.save();

    res.json({ success: true, message: 'Password changed successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Current User
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-password');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
