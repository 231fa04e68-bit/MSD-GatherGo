const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const Review = require('../models/Review');
const User = require('../models/User');

// Get all reviews with average rating (public)
router.get('/', async (req, res) => {
  try {
    const reviews = await Review.find()
      .sort({ rating: -1, createdAt: -1 })
      .limit(50)
      .select('userName rating comment createdAt');

    const stats = await Review.aggregate([
      {
        $group: {
          _id: null,
          averageRating: { $avg: '$rating' },
          totalReviews: { $sum: 1 }
        }
      }
    ]);

    const averageRating = stats.length > 0 ? stats[0].averageRating : 0;
    const totalReviews = stats.length > 0 ? stats[0].totalReviews : 0;

    res.json({
      success: true,
      reviews,
      averageRating: Math.round(averageRating * 10) / 10,
      totalReviews
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Submit a review (authenticated)
router.post('/', authenticate, async (req, res) => {
  try {
    const { rating, comment } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    if (!comment || comment.trim().length < 10) {
      return res.status(400).json({ error: 'Review must be at least 10 characters' });
    }

    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const existingReview = await Review.findOne({ user: req.user.userId });
    if (existingReview) {
      existingReview.rating = rating;
      existingReview.comment = comment.trim();
      existingReview.userName = user.name;
      await existingReview.save();

      return res.json({ success: true, message: 'Review updated successfully', review: existingReview });
    }

    const review = await Review.create({
      user: req.user.userId,
      userName: user.name,
      rating,
      comment: comment.trim()
    });

    res.status(201).json({ success: true, message: 'Review submitted successfully', review });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
