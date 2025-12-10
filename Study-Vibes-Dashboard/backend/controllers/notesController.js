const Note = require('../models/Note');

// @desc    Create new note
// @route   POST /api/notes
// @access  Private
const createNote = async (req, res) => {
    try {
        const { title, content, color } = req.body;

        const note = await Note.create({
            title,
            content,
            color,
            userId: req.user._id,
        });

        res.status(201).json({
            success: true,
            note,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error creating note',
            error: error.message,
        });
    }
};

// @desc    Get all notes (pinned first)
// @route   GET /api/notes
// @access  Private
const getAllNotes = async (req, res) => {
    try {
        const notes = await Note.find({ userId: req.user._id })
            .sort({ pinned: -1, createdAt: -1 });

        res.status(200).json({
            success: true,
            count: notes.length,
            notes,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching notes',
            error: error.message,
        });
    }
};

// @desc    Update note
// @route   PUT /api/notes/:id
// @access  Private
const updateNote = async (req, res) => {
    try {
        let note = await Note.findById(req.params.id);

        if (!note) {
            return res.status(404).json({
                success: false,
                message: 'Note not found',
            });
        }

        // Check ownership
        if (note.userId.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to update this note',
            });
        }

        note = await Note.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        res.status(200).json({
            success: true,
            note,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating note',
            error: error.message,
        });
    }
};

// @desc    Delete note
// @route   DELETE /api/notes/:id
// @access  Private
const deleteNote = async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);

        if (!note) {
            return res.status(404).json({
                success: false,
                message: 'Note not found',
            });
        }

        // Check ownership
        if (note.userId.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to delete this note',
            });
        }

        await note.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Note deleted successfully',
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting note',
            error: error.message,
        });
    }
};

module.exports = {
    createNote,
    getAllNotes,
    updateNote,
    deleteNote,
};
