const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  // User reference
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Payment must belong to a user']
  },
  
  // Related order or booking
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order'
  },
  booking: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking'
  },
  
  // Payment identification
  paymentNumber: {
    type: String,
    required: true,
    unique: true
  },
  
  // Payment details
  amount: {
    type: Number,
    required: [true, 'Payment amount is required'],
    min: [0, 'Amount cannot be negative']
  },
  currency: {
    type: String,
    enum: ['INR', 'USD', 'EUR', 'GBP'],
    default: 'INR'
  },
  
  // Payment method information
  paymentMethod: {
    type: String,
    required: [true, 'Payment method is required'],
    enum: ['cash', 'card', 'upi', 'netbanking', 'cheque', 'wallet']
  },
  
  // Payment status tracking
  paymentStatus: {
    type: String,
    enum: ['initiated', 'pending', 'processing', 'completed', 'failed', 'cancelled', 'refunded', 'partially_refunded'],
    default: 'initiated'
  },
  
  // Gateway and transaction details
  gateway: {
    type: String,
    enum: ['manual', 'razorpay', 'phonepe', 'paytm', 'googlepay', 'stripe', 'paypal', 'bank'],
    default: 'manual'
  },
  gatewayTransactionId: String,
  gatewayOrderId: String,
  gatewayResponse: mongoose.Schema.Types.Mixed,
  
  // Card payment details (encrypted/stored securely)
  cardDetails: {
    cardType: {
      type: String,
      enum: ['visa', 'mastercard', 'amex', 'discover', 'maestro']
    },
    cardLast4: {
      type: String,
      validate: {
        validator: function(v) {
          return v && v.length === 4;
        },
        message: 'Last 4 digits must be exactly 4 characters'
      }
    },
    cardholderName: String,
    expiryMonth: {
      type: Number,
      min: 1,
      max: 12
    },
    expiryYear: {
      type: Number,
      min: new Date().getFullYear(),
      max: new Date().getFullYear() + 10
    },
    isInternational: {
      type: Boolean,
      default: false
    }
  },
  
  // UPI payment details
  upiDetails: {
    upiId: String,
    vpa: String, // Virtual Payment Address
    payerName: String,
    payerBank: String,
    upiTransactionId: String
  },
  
  // Net banking details
  netBankingDetails: {
    bankName: String,
    bankCode: String,
    accountNumberLast4: String,
    transactionReference: String,
    authorizationCode: String
  },
  
  // Cheque details
  chequeDetails: {
    chequeNumber: String,
    bankName: String,
    branchName: String,
    chequeDate: Date,
    amount: Number,
    status: {
      type: String,
      enum: ['submitted', 'cleared', 'bounced', 'cancelled'],
      default: 'submitted'
    },
    clearingDate: Date,
    bounceReason: String
  },
  
  // Wallet payment details
  walletDetails: {
    walletType: {
      type: String,
      enum: ['paytm', 'phonepe', 'amazonpay', 'mobikwik', 'freecharge']
    },
    walletNumber: String,
    walletTransactionId: String
  },
  
  // Cash payment details
  cashDetails: {
    collectedBy: String,
    receiptNumber: String,
    collectedAt: Date,
    verifiedBy: String
  },
  
  // Refund information
  refund: {
    isRefunded: {
      type: Boolean,
      default: false
    },
    refundAmount: Number,
    refundReason: String,
    refundStatus: {
      type: String,
      enum: ['initiated', 'processing', 'completed', 'failed'],
      default: null
    },
    refundTransactionId: String,
    refundDate: Date,
    refundMethod: {
      type: String,
      enum: ['original', 'bank_transfer', 'cash', 'wallet']
    }
  },
  
  // Payment processing timeline
  timeline: [{
    status: String,
    timestamp: { type: Date, default: Date.now },
    message: String,
    metadata: mongoose.Schema.Types.Mixed
  }],
  
  // Failure information
  failure: {
    reason: String,
    code: String,
    description: String,
    gatewayErrorCode: String,
    retryPossible: {
      type: Boolean,
      default: true
    }
  },
  
  // Verification and security
  verification: {
    isVerified: {
      type: Boolean,
      default: false
    },
    verifiedAt: Date,
    verifiedBy: String,
    verificationMethod: {
      type: String,
      enum: ['automatic', 'manual', 'otp', 'biometric']
    },
    riskScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },
    fraudFlag: {
      type: Boolean,
      default: false
    }
  },
  
  // Metadata
  notes: {
    type: String,
    trim: true,
    maxlength: [1000, 'Notes cannot exceed 1000 characters']
  },
  source: {
    type: String,
    enum: ['web', 'mobile', 'api', 'admin'],
    default: 'web'
  },
  ipAddress: String,
  userAgent: String,
  location: {
    country: String,
    city: String,
    coordinates: [Number] // [longitude, latitude]
  },
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  completedAt: Date,
  failedAt: Date,
  paymentDate: {
    type: Date,
    default: Date.now
  }
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for better performance
paymentSchema.index({ user: 1, createdAt: -1 });
paymentSchema.index({ paymentStatus: 1 });
paymentSchema.index({ paymentMethod: 1 });
paymentSchema.index({ gateway: 1 });
paymentSchema.index({ order: 1 });
paymentSchema.index({ booking: 1 });
paymentSchema.index({ 'timeline.timestamp': -1 });

// Pre-save middleware
paymentSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  
  // Add timeline entry if status changed
  if (this.isModified('paymentStatus')) {
    this.timeline.push({
      status: this.paymentStatus,
      timestamp: new Date(),
      message: `Payment status changed to ${this.paymentStatus}`
    });
  }
  
  next();
});

// Static method to generate payment number
paymentSchema.statics.generatePaymentNumber = function() {
  return 'PAY' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
};

// Virtual for formatted amount
paymentSchema.virtual('formattedAmount').get(function() {
  return '₹' + this.amount.toLocaleString('en-IN');
});

// Virtual for payment method display
paymentSchema.virtual('paymentMethodDisplay').get(function() {
  const methods = {
    'cash': 'Cash',
    'card': 'Credit/Debit Card',
    'upi': 'UPI',
    'netbanking': 'Net Banking',
    'cheque': 'Cheque',
    'wallet': 'Wallet'
  };
  return methods[this.paymentMethod] || this.paymentMethod;
});

// Virtual for status display
paymentSchema.virtual('statusDisplay').get(function() {
  const statuses = {
    'initiated': 'Initiated',
    'pending': 'Pending',
    'processing': 'Processing',
    'completed': 'Completed',
    'failed': 'Failed',
    'cancelled': 'Cancelled',
    'refunded': 'Refunded',
    'partially_refunded': 'Partially Refunded'
  };
  return statuses[this.paymentStatus] || this.paymentStatus;
});

// Instance method to add timeline entry
paymentSchema.methods.addTimelineEntry = function(status, message, metadata = {}) {
  this.timeline.push({
    status,
    timestamp: new Date(),
    message,
    metadata
  });
  return this.save();
};

// Instance method to mark as completed
paymentSchema.methods.markAsCompleted = function(gatewayTransactionId = null) {
  this.paymentStatus = 'completed';
  this.completedAt = new Date();
  if (gatewayTransactionId) {
    this.gatewayTransactionId = gatewayTransactionId;
  }
  return this.addTimelineEntry('completed', 'Payment completed successfully');
};

// Instance method to mark as failed
paymentSchema.methods.markAsFailed = function(reason, code = null, gatewayErrorCode = null) {
  this.paymentStatus = 'failed';
  this.failedAt = new Date();
  this.failure = {
    reason,
    code,
    gatewayErrorCode,
    retryPossible: true
  };
  return this.addTimelineEntry('failed', `Payment failed: ${reason}`);
};

module.exports = mongoose.model('Payment', paymentSchema);
