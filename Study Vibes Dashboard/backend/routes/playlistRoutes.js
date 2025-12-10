const express = require('express');
const router = express.Router();
const {
    getPlaylistByMood,
    saveFavorite,
    getFavorites,
} = require('../controllers/playlistController');
const authMiddleware = require('../middleware/authMiddleware');

// All routes are protected
router.get('/:mood', authMiddleware, getPlaylistByMood);
router.post('/save', authMiddleware, saveFavorite);
router.get('/favorites/all', authMiddleware, getFavorites);

module.exports = router;
