import express from 'express';
import Workspace from '../models/Workspace.js';
import User from '../models/User.js';
import { protect, type AuthRequest } from '../middleware/authMiddleware.js';

const router = express.Router();

/**
 * @desc    Create a new workspace
 * @route   POST /api/workspaces
 * @access  Private
 */
router.post('/', protect, async (req: AuthRequest, res) => {
    const { name, description } = req.body;

    if (!name) {
        return res.status(400).json({ message: 'Workspace name is required' });
    }

    try {
        const workspace: any = await Workspace.create({
            name,
            description,
            owner: req.user?._id,
            members: [{ user: req.user?._id, role: 'Owner' }],
        } as any);

        // Add workspace to user's list
        await User.findByIdAndUpdate(req.user?._id, {
            $push: { workspaces: workspace._id },
        });

        res.status(201).json(workspace);
    } catch (error) {
        res.status(500).json({ message: 'Error creating workspace' });
    }
});

/**
 * @desc    Get all workspaces for authenticated user
 * @route   GET /api/workspaces
 * @access  Private
 */
router.get('/', protect, async (req: AuthRequest, res) => {
    try {
        const workspaces = await Workspace.find({
            members: { $elemMatch: { user: req.user?._id } },
        } as any).populate('owner', 'name email profilePic');
        res.json(workspaces);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching workspaces' });
    }
});

/**
 * @desc    Join a workspace via invite code
 * @route   POST /api/workspaces/join
 * @access  Private
 */
router.post('/join', protect, async (req: AuthRequest, res) => {
    const { inviteCode } = req.body;

    if (!inviteCode) {
        return res.status(400).json({ message: 'Invite code is required' });
    }

    try {
        const workspace = await Workspace.findOne({ inviteCode });

        if (!workspace) {
            return res.status(404).json({ message: 'Invalid invite code' });
        }

        // Check if already a member
        const isMember = workspace.members.some(
            (m) => m.user.toString() === req.user?._id.toString()
        );

        if (isMember) {
            return res.status(400).json({ message: 'Already a member of this workspace' });
        }

        workspace.members.push({ user: req.user?._id as any, role: 'Member' });
        await workspace.save();

        // Add workspace to user's list
        await User.findByIdAndUpdate(req.user?._id, {
            $push: { workspaces: workspace._id },
        });

        res.json(workspace);
    } catch (error) {
        res.status(500).json({ message: 'Error joining workspace' });
    }
});

export default router;
