import express from 'express';
import Notification from '../models/Notification.js';
import { protect, type AuthRequest } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

/**
 * @desc    Get user notifications
 * @route   GET /api/notifications
 * @access  Private
 */
router.get('/', async (req: AuthRequest, res) => {
    try {
        const notifications = await Notification.find({ user: req.user?._id } as any)
            .sort({ createdAt: -1 })
            .limit(50);
        res.json(notifications);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching notifications' });
    }
});

/**
 * @desc    Mark notification as read
 * @route   PATCH /api/notifications/:id/read
 * @access  Private
 */
router.patch('/:id/read', async (req: AuthRequest, res) => {
    try {
        const notification = await Notification.findOneAndUpdate(
            { _id: req.params.id, user: req.user?._id } as any,
            { isRead: true },
            { new: true }
        );

        if (!notification) {
            return res.status(404).json({ message: 'Notification not found' });
        }

        res.json(notification);
    } catch (error) {
        res.status(500).json({ message: 'Error updating notification' });
    }
});

/**
 * @desc    Clear all user notifications
 * @route   DELETE /api/notifications
 * @access  Private
 */
router.delete('/', async (req: AuthRequest, res) => {
    try {
        await Notification.deleteMany({ user: req.user?._id } as any);
        res.json({ message: 'Notifications cleared' });
    } catch (error) {
        res.status(500).json({ message: 'Error clearing notifications' });
    }
});

export default router;
