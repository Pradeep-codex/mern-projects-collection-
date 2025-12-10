const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide a name'],
        trim: true,
    },
    email: {
        type: String,
        required: [true, 'Please provide an email'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    password: {
        type: String,
        required: [true, 'Please provide a password'],
        minlength: 6,
    },
    themePreference: {
        type: String,
        enum: ['light', 'dark', 'pastel'],
        default: 'light',
    },
    streakCount: {
        type: Number,
        default: 0,
    },
    lastLoginDate: {
        type: Date,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

// Method to check if user logged in today
userSchema.methods.updateStreak = function () {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!this.lastLoginDate) {
        // First login
        this.streakCount = 1;
        this.lastLoginDate = new Date();
        return;
    }

    const lastLogin = new Date(this.lastLoginDate);
    lastLogin.setHours(0, 0, 0, 0);

    const diffTime = today - lastLogin;
    const diffDays = diffTime / (1000 * 60 * 60 * 24);

    if (diffDays === 1) {
        // Consecutive day
        this.streakCount += 1;
    } else if (diffDays > 1) {
        // Streak broken
        this.streakCount = 1;
    }
    // If diffDays === 0, same day login, don't change streak

    this.lastLoginDate = new Date();
};

module.exports = mongoose.model('User', userSchema);
