const Playlist = require('../models/Playlist');

// Static playlists for each mood with real music
const staticPlaylists = {
    focus: {
        playlistName: 'Lo-Fi Focus Beats',
        url: 'https://www.youtube.com/watch?v=jfKfPfyJRdk',
        embedUrl: 'https://www.youtube.com/embed/jfKfPfyJRdk',
        description: 'Calm lo-fi beats to help you concentrate',
    },
    chill: {
        playlistName: 'Chill Vibes Mix',
        url: 'https://www.youtube.com/watch?v=5qap5aO4i9A',
        embedUrl: 'https://www.youtube.com/embed/5qap5aO4i9A',
        description: 'Relaxing lofi hip hop music for unwinding',
    },
    energy: {
        playlistName: 'High Energy Workout',
        url: 'https://www.youtube.com/watch?v=4TYv2PhG89A',
        embedUrl: 'https://www.youtube.com/embed/4TYv2PhG89A',
        description: 'Energetic beats to boost your motivation',
    },
    calm: {
        playlistName: 'Peaceful Meditation',
        url: 'https://www.youtube.com/watch?v=1ZYbU82GVz4',
        embedUrl: 'https://www.youtube.com/embed/1ZYbU82GVz4',
        description: 'Soothing ambient sounds for deep relaxation',
    },
};

// @desc    Get playlist by mood
// @route   GET /api/playlist/:mood
// @access  Private
const getPlaylistByMood = async (req, res) => {
    try {
        const { mood } = req.params;

        if (!staticPlaylists[mood]) {
            return res.status(400).json({
                success: false,
                message: 'Invalid mood. Choose from: focus, chill, energy, calm',
            });
        }

        res.status(200).json({
            success: true,
            mood,
            playlist: staticPlaylists[mood],
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching playlist',
            error: error.message,
        });
    }
};

// @desc    Save playlist to favorites
// @route   POST /api/playlist/save
// @access  Private
const saveFavorite = async (req, res) => {
    try {
        const { mood, playlistName, url } = req.body;

        // Check if already saved
        const existing = await Playlist.findOne({
            userId: req.user._id,
            mood,
            playlistName,
        });

        if (existing) {
            return res.status(400).json({
                success: false,
                message: 'Playlist already in favorites',
            });
        }

        const playlist = await Playlist.create({
            userId: req.user._id,
            mood,
            playlistName,
            url,
        });

        res.status(201).json({
            success: true,
            message: 'Playlist saved to favorites',
            playlist,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error saving playlist',
            error: error.message,
        });
    }
};

// @desc    Get favorite playlists
// @route   GET /api/playlist/favorites
// @access  Private
const getFavorites = async (req, res) => {
    try {
        const playlists = await Playlist.find({
            userId: req.user._id,
            isFavorite: true,
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: playlists.length,
            playlists,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching favorites',
            error: error.message,
        });
    }
};

module.exports = {
    getPlaylistByMood,
    saveFavorite,
    getFavorites,
};
