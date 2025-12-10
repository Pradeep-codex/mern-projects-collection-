const express = require('express');
const router = express.Router();
const {
    saveSettings,
    getSettings,
    logSession,
    getStats,
} = require('../controllers/pomodoroController');
const authMiddleware = require('../middleware/authMiddleware');

// All routes are protected
router.post('/settings', authMiddleware, saveSettings);
router.get('/settings', authMiddleware, getSettings);
router.post('/session', authMiddleware, logSession);
router.get('/stats', authMiddleware, getStats);

module.exports = router;
