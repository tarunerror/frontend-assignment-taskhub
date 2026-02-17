const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const taskController = require('../controllers/taskController');
const auth = require('../middleware/auth');

// Apply auth middleware to all routes
router.use(auth);

// @route   GET /api/tasks
// @desc    Get all tasks (with search/filter)
// @access  Private
router.get('/', taskController.getTasks);

// @route   POST /api/tasks
// @desc    Create a task
// @access  Private
router.post(
    '/',
    [
        check('title', 'Title is required').not().isEmpty()
    ],
    taskController.createTask
);

// @route   PUT /api/tasks/:id
// @desc    Update a task
// @access  Private
router.put('/:id', taskController.updateTask);

// @route   DELETE /api/tasks/:id
// @desc    Delete a task
// @access  Private
router.delete('/:id', taskController.deleteTask);

module.exports = router;
