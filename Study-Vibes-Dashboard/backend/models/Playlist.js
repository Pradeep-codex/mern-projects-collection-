const mongoose = require('mongoose');

const playlistSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    mood: {
        type: String,
        required: true,
        enum: ['focus', 'chill', 'energy', 'calm'],
    },
    playlistName: {
        type: String,
        required: true,
    },
    url: {
        type: String,
    },
    isFavorite: {
        type: Boolean,
        default: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Playlist', playlistSchema);
