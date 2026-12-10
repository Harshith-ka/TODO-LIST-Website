import express from 'express';
import Routine from '../models/Routine.js';
import { protect, type AuthRequest } from '../middleware/authMiddleware.js';
import { workspaceMember } from '../middleware/rbacMiddleware.js';

const router = express.Router();

router.use(protect);
router.use(workspaceMember);

/**
 * @desc    Create a new routine
 * @route   POST /api/routines
 * @access  Private (Workspace Member)
 */
router.post('/', async (req: AuthRequest, res) => {
    const { title, description, steps, frequency } = req.body;
    const workspaceId = req.headers['x-workspace-id'] as string;

    if (!title) {
        return res.status(400).json({ message: 'Routine title is required' });
    }

    try {
        const routine = await Routine.create({
            title,
            description,
            steps: steps || [],
            frequency,
            workspace: workspaceId as any,
            user: req.user?._id as any,
        });

        res.status(201).json(routine);
    } catch (error) {
        res.status(500).json({ message: 'Error creating routine' });
    }
});

/**
 * @desc    Get all routines for a workspace
 * @route   GET /api/routines
 * @access  Private (Workspace Member)
 */
router.get('/', async (req: AuthRequest, res) => {
    const workspaceId = req.headers['x-workspace-id'] as string;

    try {
        const routines = await Routine.find({
            workspace: workspaceId as any,
            user: req.user?._id as any
        });
        res.json(routines);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching routines' });
    }
});

/**
 * @desc    Run a routine (complete all steps)
 * @route   POST /api/routines/:id/run
 * @access  Private (Workspace Member)
 */
router.post('/:id/run', async (req: AuthRequest, res) => {
    try {
        const routine = await Routine.findById(req.params.id);

        if (!routine) {
            return res.status(404).json({ message: 'Routine not found' });
        }

        const totalSteps = routine.steps.length;
        const completedSteps = totalSteps; // Assuming run completes all

        routine.lastRunDate = new Date();
        routine.history.push({
            date: new Date(),
            completedSteps,
            totalSteps,
        });

        // Reset steps or keep them as template? 
        // Logic: Mark all as completed in history, but steps in model are like a template.
        // For the "Run" action, we just record the history.

        await routine.save();
        res.json(routine);
    } catch (error) {
        res.status(500).json({ message: 'Error running routine' });
    }
});

export default router;
