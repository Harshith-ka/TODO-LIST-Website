import express from 'express';
import Habit from '../models/Habit.js';
import { protect, type AuthRequest } from '../middleware/authMiddleware.js';
import { workspaceMember } from '../middleware/rbacMiddleware.js';

const router = express.Router();

router.use(protect);
router.use(workspaceMember);

/**
 * @desc    Create a new habit
 * @route   POST /api/habits
 * @access  Private (Workspace Member)
 */
router.post('/', async (req: AuthRequest, res) => {
    const { title, description, frequency, template, checklist } = req.body;
    const workspaceId = req.headers['x-workspace-id'] as string;

    if (!title) {
        return res.status(400).json({ message: 'Habit title is required' });
    }

    try {
        const habit = await Habit.create({
            title,
            description,
            frequency,
            template,
            checklist: checklist || [],
            workspace: workspaceId as any,
            user: req.user?._id as any,
        });

        res.status(201).json(habit);
    } catch (error) {
        res.status(500).json({ message: 'Error creating habit' });
    }
});

/**
 * @desc    Get all habits for a workspace
 * @route   GET /api/habits
 * @access  Private (Workspace Member)
 */
router.get('/', async (req: AuthRequest, res) => {
    const workspaceId = req.headers['x-workspace-id'] as string;

    try {
        const habits = await Habit.find({
            workspace: workspaceId as any,
            user: req.user?._id as any
        });
        res.json(habits);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching habits' });
    }
});

/**
 * @desc    Complete a habit for today
 * @route   POST /api/habits/:id/complete
 * @access  Private (Workspace Member)
 */
router.post('/:id/complete', async (req: AuthRequest, res) => {
    try {
        const habit = await Habit.findById(req.params.id);

        if (!habit) {
            return res.status(404).json({ message: 'Habit not found' });
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Check if already completed today
        const alreadyCompleted = habit.completions.some(
            (c) => new Date(c).setHours(0, 0, 0, 0) === today.getTime()
        );

        if (alreadyCompleted) {
            return res.status(400).json({ message: 'Habit already completed today' });
        }

        habit.completions.push(today);

        // Basic streak logic
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        const completedYesterday = habit.completions.some(
            (c) => new Date(c).setHours(0, 0, 0, 0) === yesterday.getTime()
        );

        if (completedYesterday || habit.completions.length === 1) {
            habit.streak += 1;
        } else {
            habit.streak = 1;
        }

        await habit.save();
        res.json(habit);
    } catch (error) {
        res.status(500).json({ message: 'Error completing habit' });
    }
});

export default router;
