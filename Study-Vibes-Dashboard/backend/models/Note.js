const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        trim: true,
    },
    content: {
        type: String,
        required: [true, 'Please provide note content'],
    },
    color: {
        type: String,
        default: '#fff',
    },
    pinned: {
        type: Boolean,
        default: false,
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

// Index for faster queries
noteSchema.index({ userId: 1, pinned: -1, createdAt: -1 });

module.exports = mongoose.model('Note', noteSchema);
