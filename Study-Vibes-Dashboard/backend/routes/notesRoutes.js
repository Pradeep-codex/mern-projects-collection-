const express = require('express');
const router = express.Router();
const {
    createNote,
    getAllNotes,
    updateNote,
    deleteNote,
} = require('../controllers/notesController');
const authMiddleware = require('../middleware/authMiddleware');

// All routes are protected
router.post('/', authMiddleware, createNote);
router.get('/', authMiddleware, getAllNotes);
router.put('/:id', authMiddleware, updateNote);
router.delete('/:id', authMiddleware, deleteNote);

module.exports = router;
