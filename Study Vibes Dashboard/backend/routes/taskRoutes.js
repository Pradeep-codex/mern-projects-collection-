const express = require('express');
const router = express.Router();
const {
    createTask,
    getTodayTasks,
    getAllTasks,
    updateTask,
    deleteTask,
} = require('../controllers/taskController');
const authMiddleware = require('../middleware/authMiddleware');

// All routes are protected
router.post('/', authMiddleware, createTask);
router.get('/today', authMiddleware, getTodayTasks);
router.get('/', authMiddleware, getAllTasks);
router.put('/:id', authMiddleware, updateTask);
router.delete('/:id', authMiddleware, deleteTask);

module.exports = router;
