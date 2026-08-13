const Booking = require('../models/Booking');
const Venue = require('../models/Venue');
const User = require('../models/User');
const { sendEmail } = require('../utils/emailService');

// Create booking
exports.createBooking = async (req, res) => {
  try {
    const bookingData = {
      ...req.body,
      user: req.user.userId
    };

    // Clean phone number to remove any formatting
    if (bookingData.contactInfo && bookingData.contactInfo.phone) {
      bookingData.contactInfo.phone = bookingData.contactInfo.phone.replace(/\D/g, '');
    }

    // Generate booking number
    const Booking = require('../models/Booking');
    bookingData.bookingNumber = Booking.generateBookingNumber();

    // Add missing required fields with defaults
    bookingData.eventName = `${bookingData.eventType.charAt(0).toUpperCase() + bookingData.eventType.slice(1)} at ${bookingData.venueName}`;
    bookingData.eventTime = bookingData.eventTime || '18:00';
    bookingData.eventDuration = bookingData.eventDuration || 6; // Default 6 hours

    // Try to find venue by name (optional)
    if (req.body.venueName) {
      const Venue = require('../models/Venue');
      const venue = await Venue.findOne({ name: req.body.venueName });
      if (venue) {
        bookingData.venue = venue._id;
      }
    }

    const booking = await Booking.create(bookingData);

    // Send booking confirmation email
    const user = await User.findById(req.user.userId);
    if (user) {
      await sendEmail({
        email: user.email,
        subject: `Booking Confirmed - ${booking.bookingNumber}`,
        message: `Hi ${user.name},\n\nYour booking for ${booking.eventName} has been confirmed!\nBooking Number: ${booking.bookingNumber}\nDate: ${new Date(booking.eventDate).toLocaleDateString()}\nVenue: ${booking.venueName}\n\nThank you for choosing GatherGO!`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
            <h2 style="color: #db2777;">Booking Confirmed!</h2>
            <p>Hi <strong>${user.name}</strong>,</p>
            <p>Your booking for <strong>${booking.eventName}</strong> has been successfully placed.</p>
            <div style="background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <p style="margin: 5px 0;"><strong>Booking Number:</strong> ${booking.bookingNumber}</p>
              <p style="margin: 5px 0;"><strong>Date:</strong> ${new Date(booking.eventDate).toLocaleDateString()}</p>
              <p style="margin: 5px 0;"><strong>Venue:</strong> ${booking.venueName}</p>
              <p style="margin: 5px 0;"><strong>Total Amount:</strong> ₹${booking.totalAmount.toLocaleString()}</p>
            </div>
            <p>We look forward to hosting your event!</p>
            <p>Best regards,<br><strong>The GatherGO Team</strong></p>
          </div>
        `
      });
    }

    res.status(201).json({ success: true, booking });
  } catch (error) {
    console.error('Booking creation error:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get user's bookings
exports.getUserBookings = async (req, res) => {
  try {
    // Get actual user bookings from database
    const bookings = await Booking.find({ user: req.user.userId })
      .populate('venue', 'name location type')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: bookings.length, bookings });
  } catch (error) {
    console.error('Error fetching user bookings:', error);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
};

// Get single booking
exports.getBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('user', 'name email')
      .populate('venue', 'name location type');
    
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    // Check if user owns the booking or is admin
    if (booking.user._id.toString() !== req.user.userId && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' });
    }

    res.json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update booking status (Admin only)
exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: Date.now() },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all bookings (Admin only)
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'name email')
      .populate('venue', 'name location')
      .sort({ createdAt: -1 });
    res.json({ success: true, count: bookings.length, bookings });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Cancel booking (User can cancel their own pending bookings)
exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    // Check if user owns the booking
    if (booking.user.toString() !== req.user.userId) {
      return res.status(403).json({ error: 'You can only cancel your own bookings' });
    }

    // Check if booking can be cancelled (only pending bookings)
    if (booking.status !== 'pending') {
      return res.status(400).json({ error: 'Only pending bookings can be cancelled' });
    }

    // Update booking status to cancelled
    booking.status = 'cancelled';
    booking.timeline.push({
      status: 'cancelled',
      timestamp: new Date(),
      notes: 'Booking cancelled by user'
    });
    await booking.save();

    // Send cancellation email
    const user = await User.findById(req.user.userId);
    if (user) {
      await sendEmail({
        email: user.email,
        subject: `Booking Cancelled - ${booking.bookingNumber}`,
        message: `Hi ${user.name},\n\nYour booking for ${booking.eventName} has been cancelled.\nBooking Number: ${booking.bookingNumber}\n\nWe hope to serve you in the future.`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
            <h2 style="color: #db2777;">Booking Cancelled</h2>
            <p>Hi <strong>${user.name}</strong>,</p>
            <p>Your booking for <strong>${booking.eventName}</strong> has been successfully cancelled.</p>
            <div style="background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <p style="margin: 5px 0;"><strong>Booking Number:</strong> ${booking.bookingNumber}</p>
              <p style="margin: 5px 0;"><strong>Date:</strong> ${new Date(booking.eventDate).toLocaleDateString()}</p>
              <p style="margin: 5px 0;"><strong>Venue:</strong> ${booking.venueName}</p>
            </div>
            <p>We hope to serve you in the future.</p>
            <p>Best regards,<br><strong>The GatherGO Team</strong></p>
          </div>
        `
      });
    }

    res.json({ success: true, message: 'Booking cancelled successfully', booking });
  } catch (error) {
    console.error('Error cancelling booking:', error);
    res.status(500).json({ error: error.message });
  }
};

