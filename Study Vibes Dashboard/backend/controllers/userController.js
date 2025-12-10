const User = require('../models/User');

// @desc    Update user theme
// @route   PUT /api/user/theme
// @access  Private
const updateTheme = async (req, res) => {
    try {
        const { theme } = req.body;

        if (!['light', 'dark', 'pastel'].includes(theme)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid theme. Choose from: light, dark, pastel',
            });
        }

        const user = await User.findByIdAndUpdate(
            req.user._id,
            { themePreference: theme },
            { new: true }
        ).select('-password');

        res.status(200).json({
            success: true,
            message: 'Theme updated successfully',
            user,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating theme',
            error: error.message,
        });
    }
};

// @desc    Update user profile
// @route   PUT /api/user/update
// @access  Private
const updateProfile = async (req, res) => {
    try {
        const { name, email } = req.body;

        const updateData = {};
        if (name) updateData.name = name;
        if (email) updateData.email = email;

        const user = await User.findByIdAndUpdate(
            req.user._id,
            updateData,
            { new: true, runValidators: true }
        ).select('-password');

        res.status(200).json({
            success: true,
            message: 'Profile updated successfully',
            user,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating profile',
            error: error.message,
        });
    }
};

module.exports = {
    updateTheme,
    updateProfile,
};
