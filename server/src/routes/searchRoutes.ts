import express from 'express';
import Task from '../models/Task.js';
import Habit from '../models/Habit.js';
import Note from '../models/Note.js';
import { protect, type AuthRequest } from '../middleware/authMiddleware.js';
import { workspaceMember } from '../middleware/rbacMiddleware.js';

const router = express.Router();

router.use(protect);
router.use(workspaceMember);

/**
 * @desc    Global search across tasks, habits, and notes
 * @route   GET /api/search
 * @access  Private (Workspace Member)
 */
router.get('/', async (req: AuthRequest, res) => {
    const { q } = req.query;
    const workspaceId = req.headers['x-workspace-id'] as string;

    if (!q) {
        return res.status(400).json({ message: 'Search query is required' });
    }

    try {
        const query = {
            workspace: workspaceId as any,
            $or: [
                { title: { $regex: q, $options: 'i' } },
                { description: { $regex: q, $options: 'i' } },
                { content: { $regex: q, $options: 'i' } }, // For notes
            ]
        };

        const [tasks, habits, notes] = await Promise.all([
            Task.find(query as any).limit(5),
            Habit.find(query as any).limit(5),
            Note.find(query as any).limit(5),
        ]);

        res.json({
            tasks,
            habits,
            notes,
        });
    } catch (error) {
        res.status(500).json({ message: 'Error performing search' });
    }
});

export default router;
