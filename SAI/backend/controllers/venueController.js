const Venue = require('../models/Venue');

// Get all venues
exports.getAllVenues = async (req, res) => {
  try {
    const { type, location, minCapacity, maxCapacity } = req.query;
    const filter = {};

    if (type) filter.type = type;
    if (location) filter['location.city'] = new RegExp(location, 'i');
    if (minCapacity) filter['capacity.max'] = { $gte: parseInt(minCapacity) };
    if (maxCapacity) filter['capacity.min'] = { $lte: parseInt(maxCapacity) };

    const venues = await Venue.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: venues.length, venues });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single venue
exports.getVenue = async (req, res) => {
  try {
    const venue = await Venue.findById(req.params.id);
    if (!venue) {
      return res.status(404).json({ error: 'Venue not found' });
    }
    res.json({ success: true, venue });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get venue by name
exports.getVenueByName = async (req, res) => {
  try {
    const venue = await Venue.findOne({ name: req.params.name });
    if (!venue) {
      return res.status(404).json({ error: 'Venue not found' });
    }
    res.json({ success: true, venue });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create venue (Admin only)
exports.createVenue = async (req, res) => {
  try {
    const venue = await Venue.create(req.body);
    res.status(201).json({ success: true, venue });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update venue (Admin only)
exports.updateVenue = async (req, res) => {
  try {
    const venue = await Venue.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );
    if (!venue) {
      return res.status(404).json({ error: 'Venue not found' });
    }
    res.json({ success: true, venue });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete venue (Admin only)
exports.deleteVenue = async (req, res) => {
  try {
    const venue = await Venue.findByIdAndDelete(req.params.id);
    if (!venue) {
      return res.status(404).json({ error: 'Venue not found' });
    }
    res.json({ success: true, message: 'Venue deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

