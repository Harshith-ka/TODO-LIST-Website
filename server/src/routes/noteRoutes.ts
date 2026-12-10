import express from 'express';
import Note from '../models/Note.js';
import { protect, type AuthRequest } from '../middleware/authMiddleware.js';
import { workspaceMember } from '../middleware/rbacMiddleware.js';

const router = express.Router();

router.use(protect);
router.use(workspaceMember);

/**
 * @desc    Create a new note
 * @route   POST /api/notes
 * @access  Private (Workspace Member)
 */
router.post('/', async (req: AuthRequest, res) => {
    const { title, content, color, pinned, tags } = req.body;
    const workspaceId = req.headers['x-workspace-id'] as string;

    if (!title) {
        return res.status(400).json({ message: 'Note title is required' });
    }

    try {
        const note = await Note.create({
            title,
            content,
            color,
            pinned,
            tags,
            workspace: workspaceId as any,
            user: req.user?._id as any,
        });

        res.status(201).json(note);
    } catch (error) {
        res.status(500).json({ message: 'Error creating note' });
    }
});

/**
 * @desc    Get all notes for a workspace
 * @route   GET /api/notes
 * @access  Private (Workspace Member)
 */
router.get('/', async (req: AuthRequest, res) => {
    const workspaceId = req.headers['x-workspace-id'] as string;

    try {
        const notes = await Note.find({
            workspace: workspaceId as any,
            user: req.user?._id as any
        }).sort({ pinned: -1, updatedAt: -1 });

        res.json(notes);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching notes' });
    }
});

/**
 * @desc    Update a note
 * @route   PATCH /api/notes/:id
 * @access  Private (Workspace Member)
 */
router.patch('/:id', async (req: AuthRequest, res) => {
    try {
        const note = await Note.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }

        res.json(note);
    } catch (error) {
        res.status(500).json({ message: 'Error updating note' });
    }
});

/**
 * @desc    Delete a note
 * @route   DELETE /api/notes/:id
 * @access  Private (Workspace Member)
 */
router.delete('/:id', async (req: AuthRequest, res) => {
    try {
        const note = await Note.findByIdAndDelete(req.params.id);

        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }

        res.json({ message: 'Note removed' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting note' });
    }
});

export default router;
