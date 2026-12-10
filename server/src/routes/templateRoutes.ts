import express from 'express';
import Template from '../models/Template.js';
import { protect, type AuthRequest } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

/**
 * @desc    Create a new template
 * @route   POST /api/templates
 * @access  Private
 */
router.post('/', async (req: AuthRequest, res) => {
    const { name, type, category, structure, isPublic } = req.body;

    if (!name || !type || !structure) {
        return res.status(400).json({ message: 'Name, type, and structure are required' });
    }

    try {
        const template = await Template.create({
            name,
            type,
            category,
            structure,
            isPublic,
            user: req.user?._id as any,
        });

        res.status(201).json(template);
    } catch (error) {
        res.status(500).json({ message: 'Error creating template' });
    }
});

/**
 * @desc    Get all templates (user's + public)
 * @route   GET /api/templates
 * @access  Private
 */
router.get('/', async (req: AuthRequest, res) => {
    try {
        const templates = await Template.find({
            $or: [
                { user: req.user?._id as any },
                { isPublic: true }
            ]
        }).sort({ createdAt: -1 });

        res.json(templates);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching templates' });
    }
});

/**
 * @desc    Delete a template
 * @route   DELETE /api/templates/:id
 * @access  Private
 */
router.delete('/:id', async (req: AuthRequest, res) => {
    try {
        const template = await Template.findOneAndDelete({
            _id: req.params.id,
            user: req.user?._id
        } as any);

        if (!template) {
            return res.status(404).json({ message: 'Template not found or unauthorized' });
        }

        res.json({ message: 'Template removed' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting template' });
    }
});

export default router;
