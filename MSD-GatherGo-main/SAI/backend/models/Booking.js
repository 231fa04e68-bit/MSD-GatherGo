const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  // User reference
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Booking must belong to a user']
  },
  
  // Booking identification
  bookingNumber: {
    type: String,
    required: true,
    unique: true
  },
  bookingId: {
    type: String,
    default: function() {
      return 'BK' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
    }
  },
  
  // Venue information
  venue: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Venue'
  },
  venueName: {
    type: String,
    required: [true, 'Venue name is required'],
    trim: true
  },
  venueAddress: {
    street: String,
    city: String,
    state: String,
    postalCode: String,
    country: { type: String, default: 'India' }
  },
  venueContact: {
    phone: String,
    email: String,
    managerName: String
  },
  
  // Event details
  eventType: {
    type: String,
    required: [true, 'Event type is required'],
    enum: ['wedding', 'birthday', 'corporate', 'conference', 'party', 'reception', 'engagement', 'anniversary', 'other']
  },
  eventName: {
    type: String,
    required: [true, 'Event name is required'],
    trim: true
  },
  eventDate: {
    type: Date,
    required: [true, 'Event date is required']
  },
  eventTime: {
    type: String,
    required: [true, 'Event time is required']
  },
  eventDuration: {
    type: Number, // in hours
    required: [true, 'Event duration is required'],
    min: [1, 'Minimum 1 hour required'],
    max: [24, 'Maximum 24 hours allowed']
  },
  numberOfGuests: {
    type: Number,
    required: [true, 'Number of guests is required'],
    min: [1, 'Minimum 1 guest required'],
    max: [10000, 'Maximum 10000 guests allowed']
  },
  
  // Catering details
  cateringItems: [{
    itemName: {
      type: String,
      required: true
    },
    category: {
      type: String,
      enum: ['veg', 'non-veg', 'both'],
      default: 'veg'
    },
    style: {
      type: String,
      enum: ['buffet', 'plated', 'family-style'],
      default: 'buffet'
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    specialInstructions: String
  }],
  
  // Pricing
  totalAmount: {
    type: Number,
    required: [true, 'Total amount is required'],
    min: [0, 'Total amount cannot be negative']
  },
  advanceAmount: {
    type: Number,
    default: 0,
    min: 0
  },
  balanceAmount: {
    type: Number,
    default: function() {
      return this.totalAmount - this.advanceAmount;
    }
  },
  
  // Payment information
  paymentStatus: {
    type: String,
    enum: ['pending', 'partial', 'paid', 'refunded'],
    default: 'pending'
  },
  paymentMethod: {
    type: String,
    enum: ['cash', 'card', 'upi', 'netbanking', 'cheque', 'wallet']
  },
  
  // Contact information
  contactInfo: {
    name: {
      type: String,
      required: [true, 'Contact name is required'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'Contact email is required'],
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email']
    },
    phone: {
      type: String,
      required: [true, 'Contact phone is required'],
      validate: {
        validator: function(v) {
          return /^[6-9]\d{9}$/.test(v);
        },
        message: 'Phone number must be exactly 10 digits starting with 6-9'
      }
    },
    alternatePhone: String,
    address: {
      type: String,
      trim: true
    }
  },
  
  // Booking status and tracking
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled'],
    default: 'pending'
  },
  
  // Timeline tracking
  timeline: [{
    status: String,
    timestamp: { type: Date, default: Date.now },
    message: String,
    updatedBy: String, // admin or user
    metadata: mongoose.Schema.Types.Mixed
  }],
  
  // Additional services
  additionalServices: [{
    serviceName: String,
    description: String,
    price: Number,
    quantity: Number
  }],
  
  // Special requirements
  specialRequirements: {
    decoration: String,
    music: String,
    photography: String,
    transportation: String,
    accommodation: String,
    other: String
  },
  
  // Documents and attachments
  documents: [{
    type: String, // File URLs
    name: String,
    uploadedAt: { type: Date, default: Date.now },
    uploadedBy: String
  }],
  
  // Cancellation information
  cancellation: {
    isCancelled: {
      type: Boolean,
      default: false
    },
    cancelledAt: Date,
    cancelledBy: String,
    reason: String,
    refundAmount: Number,
    refundStatus: {
      type: String,
      enum: ['pending', 'processing', 'completed', 'failed'],
      default: null
    }
  },
  
  // SMS notifications
  notifications: {
    bookingConfirmed: {
      sent: { type: Boolean, default: false },
      sentAt: Date,
      status: String
    },
    eventReminder: {
      sent: { type: Boolean, default: false },
      sentAt: Date,
      status: String
    },
    paymentReminder: {
      sent: { type: Boolean, default: false },
      sentAt: Date,
      status: String
    }
  },
  
  // Metadata
  notes: {
    type: String,
    trim: true,
    maxlength: [2000, 'Notes cannot exceed 2000 characters']
  },
  source: {
    type: String,
    enum: ['web', 'mobile', 'phone', 'admin'],
    default: 'web'
  },
  assignedStaff: [{
    staffId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    role: String, // coordinator, manager, etc.
    assignedAt: { type: Date, default: Date.now }
  }],
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for better performance
bookingSchema.index({ user: 1, createdAt: -1 });
bookingSchema.index({ status: 1 });
bookingSchema.index({ eventDate: 1 });
bookingSchema.index({ venue: 1 });
bookingSchema.index({ 'timeline.timestamp': -1 });

// Pre-save middleware
bookingSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  
  // Add timeline entry if status changed
  if (this.isModified('status')) {
    this.timeline.push({
      status: this.status,
      timestamp: new Date(),
      message: `Booking status changed to ${this.status}`,
      updatedBy: 'system'
    });
  }
  
  next();
});

// Static method to generate booking number
bookingSchema.statics.generateBookingNumber = function() {
  return 'BK' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
};

// Virtual for formatted total
bookingSchema.virtual('formattedTotal').get(function() {
  return '₹' + this.totalAmount.toLocaleString('en-IN');
});

// Virtual for formatted event date
bookingSchema.virtual('formattedEventDate').get(function() {
  return this.eventDate.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
});

// Virtual for days until event
bookingSchema.virtual('daysUntilEvent').get(function() {
  const now = new Date();
  const eventDate = new Date(this.eventDate);
  const diffTime = eventDate - now;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays : 0;
});

// Instance method to add timeline entry
bookingSchema.methods.addTimelineEntry = function(status, message, updatedBy = 'system', metadata = {}) {
  this.timeline.push({
    status,
    timestamp: new Date(),
    message,
    updatedBy,
    metadata
  });
  return this.save();
};

// Instance method to confirm booking
bookingSchema.methods.confirmBooking = function(confirmedBy = 'system') {
  this.status = 'confirmed';
  return this.addTimelineEntry('confirmed', 'Booking confirmed successfully', confirmedBy);
};

// Instance method to cancel booking
bookingSchema.methods.cancelBooking = function(reason, cancelledBy = 'user') {
  this.status = 'cancelled';
  this.cancellation = {
    isCancelled: true,
    cancelledAt: new Date(),
    cancelledBy,
    reason
  };
  return this.addTimelineEntry('cancelled', `Booking cancelled: ${reason}`, cancelledBy);
};

module.exports = mongoose.model('Booking', bookingSchema);

