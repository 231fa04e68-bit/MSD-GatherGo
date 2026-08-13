const express = require('express');
const router = express.Router();

// Service categories
router.get('/categories', (req, res) => {
  res.json({
    success: true,
    categories: [
      {
        id: 'wedding-planning',
        name: 'Wedding Planning',
        description: 'Complete wedding planning services'
      },
      {
        id: 'event-decor',
        name: 'Event Decor',
        description: 'Beautiful decorations for your events'
      },
      {
        id: 'photography',
        name: 'Photography',
        description: 'Professional photography services'
      },
      {
        id: 'catering',
        name: 'Catering',
        description: 'Delicious food for all events'
      }
    ]
  });
});

module.exports = router;

