const mongoose = require('mongoose');

const venueSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Venue name is required'],
    trim: true
  },
  type: {
    type: String,
    enum: ['marriage', 'party', 'corporate', 'birthday'],
    required: true
  },
  location: {
    city: { type: String, required: true },
    address: { type: String, required: true },
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  capacity: {
    min: { type: Number, required: true },
    max: { type: Number, required: true }
  },
  price: {
    amount: { type: Number, required: true },
    currency: { type: String, default: 'INR' },
    period: { type: String, default: 'event' } // per event, per hour, etc.
  },
  description: {
    type: String,
    required: true
  },
  amenities: [{
    type: String
  }],
  images: [{
    type: String // URLs
  }],
  rating: {
    average: { type: Number, default: 0 },
    count: { type: Number, default: 0 }
  },
  available: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Venue', venueSchema);

