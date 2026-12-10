import express from 'express';
import Task from '../models/Task.js';
import { protect, type AuthRequest } from '../middleware/authMiddleware.js';
import { workspaceMember } from '../middleware/rbacMiddleware.js';

const router = express.Router();

// All task routes require authentication and workspace membership
router.use(protect);
router.use(workspaceMember);

/**
 * @desc    Create a new task
 * @route   POST /api/tasks
 * @access  Private (Workspace Member)
 */
router.post('/', async (req: AuthRequest, res) => {
    const { title, description, priority, dueDate, tags, assignee, checklist } = req.body;
    const workspaceId = req.headers['x-workspace-id'] as string;

    if (!title) {
        return res.status(400).json({ message: 'Task title is required' });
    }

    try {
        const task = await Task.create({
            title,
            description,
            priority,
            dueDate,
            tags,
            workspace: workspaceId,
            assignee,
            checklist: checklist || [],
        });

        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ message: 'Error creating task' });
    }
});

/**
 * @desc    Get all tasks for a workspace
 * @route   GET /api/tasks
 * @access  Private (Workspace Member)
 */
router.get('/', async (req: AuthRequest, res) => {
    const workspaceId = req.headers['x-workspace-id'] as string;

    try {
        const tasks = await Task.find({ workspace: workspaceId })
            .populate('assignee', 'name email profilePic')
            .sort({ createdAt: -1 });

        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching tasks' });
    }
});

/**
 * @desc    Update a task
 * @route   PATCH /api/tasks/:id
 * @access  Private (Workspace Member)
 */
router.patch('/:id', async (req: AuthRequest, res) => {
    try {
        const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        }).populate('assignee', 'name email profilePic');

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        res.json(task);
    } catch (error) {
        res.status(500).json({ message: 'Error updating task' });
    }
});

/**
 * @desc    Delete a task
 * @route   DELETE /api/tasks/:id
 * @access  Private (Workspace Member)
 */
router.delete('/:id', async (req: AuthRequest, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        res.json({ message: 'Task removed' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting task' });
    }
});

export default router;
