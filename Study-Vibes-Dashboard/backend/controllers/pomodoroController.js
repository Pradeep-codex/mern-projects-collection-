const Pomodoro = require('../models/Pomodoro');

// @desc    Save/Update pomodoro settings
// @route   POST /api/pomodoro/settings
// @access  Private
const saveSettings = async (req, res) => {
    try {
        const { focusMinutes, breakMinutes, longBreakMinutes } = req.body;

        let settings = await Pomodoro.findOne({ userId: req.user._id });

        if (settings) {
            // Update existing settings
            settings.focusMinutes = focusMinutes || settings.focusMinutes;
            settings.breakMinutes = breakMinutes || settings.breakMinutes;
            settings.longBreakMinutes = longBreakMinutes || settings.longBreakMinutes;
            await settings.save();
        } else {
            // Create new settings
            settings = await Pomodoro.create({
                userId: req.user._id,
                focusMinutes,
                breakMinutes,
                longBreakMinutes,
            });
        }

        res.status(200).json({
            success: true,
            settings,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error saving settings',
            error: error.message,
        });
    }
};

// @desc    Get pomodoro settings
// @route   GET /api/pomodoro/settings
// @access  Private
const getSettings = async (req, res) => {
    try {
        let settings = await Pomodoro.findOne({ userId: req.user._id });

        if (!settings) {
            // Create default settings
            settings = await Pomodoro.create({
                userId: req.user._id,
            });
        }

        res.status(200).json({
            success: true,
            settings,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching settings',
            error: error.message,
        });
    }
};

// @desc    Log a completed session
// @route   POST /api/pomodoro/session
// @access  Private
const logSession = async (req, res) => {
    try {
        let settings = await Pomodoro.findOne({ userId: req.user._id });

        if (!settings) {
            settings = await Pomodoro.create({ userId: req.user._id });
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const lastSession = settings.lastSessionDate
            ? new Date(settings.lastSessionDate)
            : null;

        if (lastSession) {
            lastSession.setHours(0, 0, 0, 0);
        }

        // Reset count if it's a new day
        if (!lastSession || lastSession.getTime() !== today.getTime()) {
            settings.sessionsToday = 1;
        } else {
            settings.sessionsToday += 1;
        }

        settings.totalSessions += 1;
        settings.lastSessionDate = new Date();
        await settings.save();

        res.status(200).json({
            success: true,
            message: 'Session logged successfully',
            settings,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error logging session',
            error: error.message,
        });
    }
};

// @desc    Get pomodoro stats
// @route   GET /api/pomodoro/stats
// @access  Private
const getStats = async (req, res) => {
    try {
        const settings = await Pomodoro.findOne({ userId: req.user._id });

        if (!settings) {
            return res.status(200).json({
                success: true,
                stats: {
                    sessionsToday: 0,
                    totalSessions: 0,
                },
            });
        }

        res.status(200).json({
            success: true,
            stats: {
                sessionsToday: settings.sessionsToday,
                totalSessions: settings.totalSessions,
                lastSessionDate: settings.lastSessionDate,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching stats',
            error: error.message,
        });
    }
};

module.exports = {
    saveSettings,
    getSettings,
    logSession,
    getStats,
};
