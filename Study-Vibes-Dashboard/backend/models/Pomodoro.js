const mongoose = require('mongoose');

const pomodoroSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true,
    },
    focusMinutes: {
        type: Number,
        default: 25,
        min: 1,
        max: 60,
    },
    breakMinutes: {
        type: Number,
        default: 5,
        min: 1,
        max: 30,
    },
    longBreakMinutes: {
        type: Number,
        default: 15,
        min: 1,
        max: 60,
    },
    sessionsToday: {
        type: Number,
        default: 0,
    },
    lastSessionDate: {
        type: Date,
    },
    totalSessions: {
        type: Number,
        default: 0,
    },
});

module.exports = mongoose.model('Pomodoro', pomodoroSchema);
