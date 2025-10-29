const express = require('express');
const router = express.Router();
const {
  getAllVenues,
  getVenue,
  getVenueByName,
  createVenue,
  updateVenue,
  deleteVenue
} = require('../controllers/venueController');
const { authenticate, isAdmin } = require('../middleware/auth');

router.get('/', getAllVenues);
router.get('/name/:name', getVenueByName);
router.get('/:id', getVenue);
router.post('/', authenticate, isAdmin, createVenue);
router.put('/:id', authenticate, isAdmin, updateVenue);
router.delete('/:id', authenticate, isAdmin, deleteVenue);

module.exports = router;

