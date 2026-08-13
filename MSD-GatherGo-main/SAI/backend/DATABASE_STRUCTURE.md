# GatherGO Database Structure

## Overview
This document outlines the complete database structure for the GatherGO event management system, including user management, orders, bookings, and payments.

## Core Collections

### 1. Users Collection
**Purpose**: Store user information and authentication data

#### Schema Structure:
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  phone: String,
  role: String (enum: ['user', 'admin'], default: 'user'),
  profilePicture: String,
  
  // Personal Details
  dateOfBirth: Date,
  gender: String (enum: ['male', 'female', 'other', 'prefer_not_to_say']),
  address: {
    street: String,
    city: String,
    state: String,
    postalCode: String,
    country: String
  },
  
  // Preferences
  preferences: {
    notifications: {
      email: Boolean (default: true),
      sms: Boolean (default: false),
      push: Boolean (default: true)
    },
    language: String (default: 'english'),
    currency: String (default: 'INR')
  },
  
  // Statistics
  totalBookings: Number (default: 0),
  totalOrders: Number (default: 0),
  totalSpent: Number (default: 0),
  lastLogin: Date,
  isActive: Boolean (default: true),
  
  // Timestamps
  createdAt: Date (default: Date.now),
  updatedAt: Date (default: Date.now)
}
```

#### Relationships:
- **Virtual**: `orders` - References Order collection
- **Virtual**: `bookings` - References Booking collection  
- **Virtual**: `payments` - References Payment collection

---

### 2. Orders Collection
**Purpose**: Store catering orders and food delivery orders

#### Schema Structure:
```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: 'User', required),
  orderNumber: String (unique, auto-generated),
  
  // Item Details
  item: String (required),
  itemCategory: String (enum: ['veg', 'non-veg', 'both']),
  itemStyle: String (enum: ['buffet', 'plated', 'family-style']),
  
  // Quantity & Pricing
  numberOfPlates: Number (required, min: 1, max: 1000),
  pricePerPlate: Number (required, min: 0),
  totalAmount: Number (required, min: 0),
  
  // Event Details
  eventDetails: {
    eventName: String (required),
    eventDate: Date (required),
    eventTime: String (required),
    venue: String (required),
    address: String (required),
    contactPerson: String (required),
    phoneNumber: String (required, regex: /^[6-9]\d{9}$/),
    email: String (email format),
    specialInstructions: String (max: 500 chars)
  },
  
  // Payment Information
  paymentMethod: String (enum: ['cash', 'card', 'upi', 'netbanking', 'cheque']),
  paymentStatus: String (enum: ['pending', 'processing', 'completed', 'failed', 'refunded']),
  paymentDetails: {
    // Card details
    cardLast4: String,
    cardType: String,
    
    // UPI details
    upiId: String,
    
    // Net banking details
    bankName: String,
    bankTransactionId: String,
    
    // Cheque details
    chequeNumber: String,
    chequeStatus: String (enum: ['pending', 'cleared', 'bounced']),
    
    // Common fields
    transactionId: String,
    paymentGateway: String,
    paidAt: Date
  },
  
  // Order Status & Tracking
  status: String (enum: ['pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled']),
  tracking: {
    orderPlaced: { timestamp: Date, status: String, notes: String },
    orderConfirmed: { timestamp: Date, status: String, notes: String },
    preparationStarted: { timestamp: Date, status: String, notes: String },
    readyForDelivery: { timestamp: Date, status: String, notes: String },
    delivered: { timestamp: Date, status: String, notes: String },
    cancelled: { timestamp: Date, reason: String, notes: String }
  },
  
  // SMS Notifications
  notifications: {
    orderPlaced: { sent: Boolean, sentAt: Date, status: String },
    orderConfirmed: { sent: Boolean, sentAt: Date, status: String },
    deliveryReminder: { sent: Boolean, sentAt: Date, status: String }
  },
  
  // Metadata
  notes: String (max: 1000 chars),
  source: String (enum: ['web', 'mobile', 'admin'], default: 'web'),
  
  // Timestamps
  createdAt: Date (default: Date.now),
  updatedAt: Date (default: Date.now)
}
```

#### Key Features:
- **Auto-generated order numbers**: ORD + timestamp + random string
- **Complete payment tracking**: All payment methods supported
- **Real-time status tracking**: Full order lifecycle
- **SMS notification tracking**: Automated messaging
- **Comprehensive validation**: Phone, email, amount validation

---

### 3. Bookings Collection
**Purpose**: Store venue bookings and event reservations

#### Schema Structure:
```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: 'User', required),
  bookingNumber: String (unique, auto-generated),
  
  // Venue Information
  venue: ObjectId (ref: 'Venue'),
  venueName: String (required),
  venueAddress: {
    street: String,
    city: String,
    state: String,
    postalCode: String,
    country: String (default: 'India')
  },
  venueContact: {
    phone: String,
    email: String,
    managerName: String
  },
  
  // Event Details
  eventType: String (enum: ['wedding', 'birthday', 'corporate', 'conference', 'party', 'reception', 'engagement', 'anniversary', 'other']),
  eventName: String (required),
  eventDate: Date (required),
  eventTime: String (required),
  eventDuration: Number (required, min: 1, max: 24), // hours
  numberOfGuests: Number (required, min: 1, max: 10000),
  
  // Catering Details
  cateringItems: [{
    itemName: String (required),
    category: String (enum: ['veg', 'non-veg', 'both']),
    style: String (enum: ['buffet', 'plated', 'family-style']),
    quantity: Number (required, min: 1),
    price: Number (required, min: 0),
    specialInstructions: String
  }],
  
  // Pricing
  totalAmount: Number (required, min: 0),
  advanceAmount: Number (default: 0, min: 0),
  balanceAmount: Number (calculated: totalAmount - advanceAmount),
  
  // Payment Information
  paymentStatus: String (enum: ['pending', 'partial', 'paid', 'refunded']),
  paymentMethod: String (enum: ['cash', 'card', 'upi', 'netbanking', 'cheque', 'wallet']),
  
  // Contact Information
  contactInfo: {
    name: String (required),
    email: String (required, email format),
    phone: String (required, regex: /^[6-9]\d{9}$/),
    alternatePhone: String,
    address: String
  },
  
  // Status & Timeline
  status: String (enum: ['pending', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled']),
  timeline: [{
    status: String,
    timestamp: Date (default: Date.now),
    message: String,
    updatedBy: String,
    metadata: Mixed
  }],
  
  // Additional Services
  additionalServices: [{
    serviceName: String,
    description: String,
    price: Number,
    quantity: Number
  }],
  
  // Special Requirements
  specialRequirements: {
    decoration: String,
    music: String,
    photography: String,
    transportation: String,
    accommodation: String,
    other: String
  },
  
  // Documents
  documents: [{
    type: String, // File URLs
    name: String,
    uploadedAt: Date (default: Date.now),
    uploadedBy: String
  }],
  
  // Cancellation Information
  cancellation: {
    isCancelled: Boolean (default: false),
    cancelledAt: Date,
    cancelledBy: String,
    reason: String,
    refundAmount: Number,
    refundStatus: String (enum: ['pending', 'processing', 'completed', 'failed'])
  },
  
  // SMS Notifications
  notifications: {
    bookingConfirmed: { sent: Boolean, sentAt: Date, status: String },
    eventReminder: { sent: Boolean, sentAt: Date, status: String },
    paymentReminder: { sent: Boolean, sentAt: Date, status: String }
  },
  
  // Metadata
  notes: String (max: 2000 chars),
  source: String (enum: ['web', 'mobile', 'phone', 'admin'], default: 'web'),
  assignedStaff: [{
    staffId: ObjectId (ref: 'User'),
    role: String,
    assignedAt: Date (default: Date.now)
  }],
  
  // Timestamps
  createdAt: Date (default: Date.now),
  updatedAt: Date (default: Date.now)
}
```

#### Key Features:
- **Auto-generated booking numbers**: BK + timestamp + random string
- **Complete event management**: All event types supported
- **Staff assignment**: Team coordination
- **Document management**: File attachments
- **Cancellation tracking**: Full refund process

---

### 4. Payments Collection
**Purpose**: Store all payment transactions and financial data

#### Schema Structure:
```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: 'User', required),
  order: ObjectId (ref: 'Order'),
  booking: ObjectId (ref: 'Booking'),
  paymentNumber: String (unique, auto-generated),
  
  // Payment Details
  amount: Number (required, min: 0),
  currency: String (enum: ['INR', 'USD', 'EUR', 'GBP'], default: 'INR'),
  paymentMethod: String (enum: ['cash', 'card', 'upi', 'netbanking', 'cheque', 'wallet']),
  paymentStatus: String (enum: ['initiated', 'pending', 'processing', 'completed', 'failed', 'cancelled', 'refunded', 'partially_refunded']),
  
  // Gateway Information
  gateway: String (enum: ['manual', 'razorpay', 'phonepe', 'paytm', 'googlepay', 'stripe', 'paypal', 'bank']),
  gatewayTransactionId: String,
  gatewayOrderId: String,
  gatewayResponse: Mixed,
  
  // Card Payment Details
  cardDetails: {
    cardType: String (enum: ['visa', 'mastercard', 'amex', 'discover', 'maestro']),
    cardLast4: String (length: 4),
    cardholderName: String,
    expiryMonth: Number (min: 1, max: 12),
    expiryYear: Number (min: current year, max: current year + 10),
    isInternational: Boolean (default: false)
  },
  
  // UPI Payment Details
  upiDetails: {
    upiId: String,
    vpa: String, // Virtual Payment Address
    payerName: String,
    payerBank: String,
    upiTransactionId: String
  },
  
  // Net Banking Details
  netBankingDetails: {
    bankName: String,
    bankCode: String,
    accountNumberLast4: String,
    transactionReference: String,
    authorizationCode: String
  },
  
  // Cheque Details
  chequeDetails: {
    chequeNumber: String,
    bankName: String,
    branchName: String,
    chequeDate: Date,
    amount: Number,
    status: String (enum: ['submitted', 'cleared', 'bounced', 'cancelled']),
    clearingDate: Date,
    bounceReason: String
  },
  
  // Wallet Payment Details
  walletDetails: {
    walletType: String (enum: ['paytm', 'phonepe', 'amazonpay', 'mobikwik', 'freecharge']),
    walletNumber: String,
    walletTransactionId: String
  },
  
  // Cash Payment Details
  cashDetails: {
    collectedBy: String,
    receiptNumber: String,
    collectedAt: Date,
    verifiedBy: String
  },
  
  // Refund Information
  refund: {
    isRefunded: Boolean (default: false),
    refundAmount: Number,
    refundReason: String,
    refundStatus: String (enum: ['initiated', 'processing', 'completed', 'failed']),
    refundTransactionId: String,
    refundDate: Date,
    refundMethod: String (enum: ['original', 'bank_transfer', 'cash', 'wallet'])
  },
  
  // Payment Processing Timeline
  timeline: [{
    status: String,
    timestamp: Date (default: Date.now),
    message: String,
    metadata: Mixed
  }],
  
  // Failure Information
  failure: {
    reason: String,
    code: String,
    description: String,
    gatewayErrorCode: String,
    retryPossible: Boolean (default: true)
  },
  
  // Verification & Security
  verification: {
    isVerified: Boolean (default: false),
    verifiedAt: Date,
    verifiedBy: String,
    verificationMethod: String (enum: ['automatic', 'manual', 'otp', 'biometric']),
    riskScore: Number (min: 0, max: 100, default: 0),
    fraudFlag: Boolean (default: false)
  },
  
  // Metadata
  notes: String (max: 1000 chars),
  source: String (enum: ['web', 'mobile', 'api', 'admin'], default: 'web'),
  ipAddress: String,
  userAgent: String,
  location: {
    country: String,
    city: String,
    coordinates: [Number] // [longitude, latitude]
  },
  
  // Timestamps
  createdAt: Date (default: Date.now),
  updatedAt: Date (default: Date.now),
  completedAt: Date,
  failedAt: Date,
  paymentDate: Date (default: Date.now)
}
```

#### Key Features:
- **Multi-gateway support**: All major payment gateways
- **Complete payment methods**: Card, UPI, Net Banking, Cheque, Wallet, Cash
- **Security features**: Risk scoring, fraud detection
- **Refund tracking**: Complete refund lifecycle
- **Timeline tracking**: Detailed payment history

---

## Database Relationships

### User-Centric Data Flow:
```
User (1) ──────── (N) Orders
User (1) ──────── (N) Bookings  
User (1) ──────── (N) Payments
```

### Payment Relationships:
```
Payment (1) ──────── (1) Order OR
Payment (1) ──────── (1) Booking
```

### Data Flow:
1. **User Registration** → User document created
2. **Order Placement** → Order document + Payment document
3. **Booking Creation** → Booking document + Payment document
4. **Payment Processing** → Payment status updates
5. **Order/Booking Updates** → Status timeline updates

---

## Indexes for Performance

### User Collection:
- `{ email: 1 }` - Unique email lookup
- `{ _id: 1 }` - Primary key
- `{ role: 1 }` - Role-based queries

### Order Collection:
- `{ user: 1, createdAt: -1 }` - User order history
- `{ orderNumber: 1 }` - Unique order lookup
- `{ status: 1 }` - Status-based queries
- `{ paymentStatus: 1 }` - Payment status queries
- `{ 'eventDetails.eventDate': 1 }` - Date-based queries

### Booking Collection:
- `{ user: 1, createdAt: -1 }` - User booking history
- `{ bookingNumber: 1 }` - Unique booking lookup
- `{ status: 1 }` - Status-based queries
- `{ eventDate: 1 }` - Date-based queries
- `{ venue: 1 }` - Venue-based queries

### Payment Collection:
- `{ user: 1, createdAt: -1 }` - User payment history
- `{ paymentNumber: 1 }` - Unique payment lookup
- `{ paymentStatus: 1 }` - Status-based queries
- `{ paymentMethod: 1 }` - Method-based queries
- `{ gateway: 1 }` - Gateway-based queries
- `{ order: 1 }` - Order relationship
- `{ booking: 1 }` - Booking relationship

---

## Security Considerations

### Data Protection:
1. **Password Hashing**: bcrypt with salt rounds
2. **Sensitive Data**: Payment details encrypted
3. **PII Protection**: Personal information access controlled
4. **Audit Trail**: All changes tracked with timestamps

### Validation Rules:
1. **Input Sanitization**: All user inputs validated
2. **Format Validation**: Email, phone, payment formats
3. **Business Rules**: Plate limits, guest limits, amount limits
4. **Data Integrity**: Referential integrity maintained

---

## API Integration Points

### User Management:
- Authentication & Authorization
- Profile Management
- Statistics Tracking

### Order Management:
- Order Creation & Tracking
- Payment Processing
- SMS Notifications

### Booking Management:
- Venue Booking
- Event Management
- Staff Assignment

### Payment Processing:
- Multi-Gateway Integration
- Refund Processing
- Transaction History

---

## Scaling Considerations

### Database Optimization:
1. **Proper Indexing**: Query performance
2. **Data Archival**: Historical data management
3. **Connection Pooling**: Database connections
4. **Caching Strategy**: Frequently accessed data

### Performance Monitoring:
1. **Query Performance**: Slow query detection
2. **Database Metrics**: Connection usage, storage
3. **Application Metrics**: Response times, error rates

This comprehensive database structure provides a solid foundation for the GatherGO platform with complete user management, order processing, booking management, and payment handling capabilities.
