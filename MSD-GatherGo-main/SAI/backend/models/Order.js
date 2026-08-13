const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  // User reference
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Order must belong to a user']
  },
  
  // Order details
  orderNumber: {
    type: String,
    required: true,
    unique: true
  },
  
  // Item details
  item: {
    type: String,
    required: [true, 'Item name is required']
  },
  itemCategory: {
    type: String,
    enum: ['veg', 'non-veg', 'both'],
    default: 'veg'
  },
  itemStyle: {
    type: String,
    enum: ['buffet', 'plated', 'family-style'],
    default: 'buffet'
  },
  
  // Quantity and pricing
  numberOfPlates: {
    type: Number,
    required: [true, 'Number of plates is required'],
    min: [1, 'Minimum 1 plate required'],
    max: [1000, 'Maximum 1000 plates allowed']
  },
  pricePerPlate: {
    type: Number,
    required: [true, 'Price per plate is required'],
    min: [0, 'Price cannot be negative']
  },
  totalAmount: {
    type: Number,
    required: [true, 'Total amount is required'],
    min: [0, 'Total amount cannot be negative']
  },
  
  // Event details
  eventDetails: {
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
    venue: {
      type: String,
      required: [true, 'Venue is required'],
      trim: true
    },
    address: {
      type: String,
      required: [true, 'Address is required'],
      trim: true
    },
    contactPerson: {
      type: String,
      required: [true, 'Contact person is required'],
      trim: true
    },
    phoneNumber: {
      type: String,
      required: [true, 'Phone number is required'],
      validate: {
        validator: function(v) {
          return /^[6-9]\d{9}$/.test(v);
        },
        message: 'Phone number must be exactly 10 digits starting with 6-9'
      }
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email']
    },
    specialInstructions: {
      type: String,
      trim: true,
      maxlength: [500, 'Special instructions cannot exceed 500 characters']
    }
  },
  
  // Payment information
  paymentMethod: {
    type: String,
    required: [true, 'Payment method is required'],
    enum: ['cash', 'card', 'upi', 'netbanking', 'cheque']
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed', 'refunded'],
    default: 'pending'
  },
  paymentDetails: {
    // Card payment details
    cardLast4: String,
    cardType: String, // visa, mastercard, etc.
    
    // UPI details
    upiId: String,
    
    // Net banking details
    bankName: String,
    bankTransactionId: String,
    
    // Cheque details
    chequeNumber: String,
    chequeStatus: {
      type: String,
      enum: ['pending', 'cleared', 'bounced'],
      default: 'pending'
    },
    
    // Common payment fields
    transactionId: String,
    paymentGateway: String, // razorpay, phonepe, etc.
    paidAt: Date
  },
  
  // Order status and tracking
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled'],
    default: 'pending'
  },
  
  // Tracking information
  tracking: {
    orderPlaced: {
      timestamp: { type: Date, default: Date.now },
      status: String,
      notes: String
    },
    orderConfirmed: {
      timestamp: Date,
      status: String,
      notes: String
    },
    preparationStarted: {
      timestamp: Date,
      status: String,
      notes: String
    },
    readyForDelivery: {
      timestamp: Date,
      status: String,
      notes: String
    },
    delivered: {
      timestamp: Date,
      status: String,
      notes: String
    },
    cancelled: {
      timestamp: Date,
      reason: String,
      notes: String
    }
  },
  
  // SMS notifications
  notifications: {
    orderPlaced: {
      sent: { type: Boolean, default: false },
      sentAt: Date,
      status: String // success, failed
    },
    orderConfirmed: {
      sent: { type: Boolean, default: false },
      sentAt: Date,
      status: String
    },
    deliveryReminder: {
      sent: { type: Boolean, default: false },
      sentAt: Date,
      status: String
    }
  },
  
  // Additional metadata
  category: String,
  orderType: {
    type: String,
    default: 'catering'
  },
  notes: {
    type: String,
    trim: true,
    maxlength: [1000, 'Notes cannot exceed 1000 characters']
  },
  source: {
    type: String,
    enum: ['web', 'mobile', 'admin'],
    default: 'web'
  },
  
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
orderSchema.index({ user: 1, createdAt: -1 });
orderSchema.index({ orderNumber: 1 });
orderSchema.index({ status: 1 });
orderSchema.index({ paymentStatus: 1 });
orderSchema.index({ 'eventDetails.eventDate': 1 });

// Pre-save middleware to update timestamps
orderSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Static method to generate order number
orderSchema.statics.generateOrderNumber = function() {
  return 'ORD' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
};

// Virtual for formatted total
orderSchema.virtual('formattedTotal').get(function() {
  return '₹' + this.totalAmount.toLocaleString('en-IN');
});

// Virtual for event date formatting
orderSchema.virtual('formattedEventDate').get(function() {
  return this.eventDetails.eventDate.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
});

module.exports = mongoose.model('Order', orderSchema);
