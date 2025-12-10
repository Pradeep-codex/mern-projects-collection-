const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Middleware to verify JWT token
const authMiddleware = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ message: 'No token, authorization denied' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

// @route   GET /api/game/progress
// @desc    Get user's game progress
// @access  Private
router.get('/progress', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      gameProgress: user.gameProgress
    });
  } catch (error) {
    console.error('Get progress error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/game/complete-round
// @desc    Update round completion and time
// @access  Private
router.post('/complete-round', authMiddleware, async (req, res) => {
  try {
    const { round, time } = req.body;

    if (!round || time === undefined) {
      return res.status(400).json({ message: 'Round number and time are required' });
    }

    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Update round completion
    if (round === 1) {
      user.gameProgress.round1Completed = true;
      user.gameProgress.round1Time = time;
    } else if (round === 2) {
      user.gameProgress.round2Completed = true;
      user.gameProgress.round2Time = time;
    } else if (round === 3) {
      user.gameProgress.round3Completed = true;
      user.gameProgress.round3Time = time;
    }

    // Calculate total time if all rounds are complete
    if (user.gameProgress.round1Completed && 
        user.gameProgress.round2Completed && 
        user.gameProgress.round3Completed) {
      user.gameProgress.totalTime = 
        user.gameProgress.round1Time + 
        user.gameProgress.round2Time + 
        user.gameProgress.round3Time;
    }

    await user.save();

    res.json({
      message: `Round ${round} completed successfully`,
      gameProgress: user.gameProgress
    });
  } catch (error) {
    console.error('Complete round error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/game/leaderboard
// @desc    Get global leaderboard
// @access  Public
router.get('/leaderboard', async (req, res) => {
  try {
    const users = await User.find({
      'gameProgress.round1Completed': true,
      'gameProgress.round2Completed': true,
      'gameProgress.round3Completed': true,
      'gameProgress.totalTime': { $exists: true, $ne: null }
    })
    .select('username gameProgress')
    .sort({ 'gameProgress.totalTime': 1 })
    .limit(50);

    res.json(users);
  } catch (error) {
    console.error('Leaderboard error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
