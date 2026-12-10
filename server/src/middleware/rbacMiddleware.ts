import { type Response, type NextFunction } from 'express';
import { type AuthRequest } from './authMiddleware.js';
import Workspace from '../models/Workspace.js';

export const workspaceMember = async (req: AuthRequest, res: Response, next: NextFunction) => {
    const workspaceId = req.headers['x-workspace-id'];

    if (!workspaceId) {
        return res.status(400).json({ message: 'Workspace ID is required in headers' });
    }

    try {
        const workspace = await Workspace.findById(workspaceId);
        if (!workspace) {
            return res.status(404).json({ message: 'Workspace not found' });
        }

        const member = workspace.members.find(
            (m) => m.user.toString() === req.user?._id.toString()
        );

        if (!member) {
            return res.status(403).json({ message: 'Not a member of this workspace' });
        }

        // Attach workspace and role to request
        (req as any).workspace = workspace;
        (req as any).userRole = member.role;

        next();
    } catch (error) {
        res.status(500).json({ message: 'Server error in RBAC middleware' });
    }
};

export const requireRole = (roles: string[]) => {
    return (req: AuthRequest, res: Response, next: NextFunction) => {
        const userRole = (req as any).userRole;

        if (!roles.includes(userRole)) {
            return res.status(403).json({ message: 'Insufficient permissions' });
        }

        next();
    };
};
