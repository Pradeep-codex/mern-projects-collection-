const express = require('express');
const router = express.Router();
const {
    updateTheme,
    updateProfile,
} = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

// All routes are protected
router.put('/theme', authMiddleware, updateTheme);
router.put('/update', authMiddleware, updateProfile);

module.exports = router;
