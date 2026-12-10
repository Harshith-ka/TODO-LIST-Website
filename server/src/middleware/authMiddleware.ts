import jwt from 'jsonwebtoken';
import type mongoose from 'mongoose';
import type { Request, Response, NextFunction } from 'express';
import User, { type IUser } from '../models/User.js';

interface DecodedToken {
    id: string;
}

export interface AuthRequest extends Request {
    user?: IUser;
}

export const protect = async (req: AuthRequest, res: Response, next: NextFunction) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token as string, process.env.JWT_SECRET as string) as DecodedToken;

            req.user = (await User.findById(decoded.id).select('-password')) as IUser;
            next();
        } catch (error) {
            console.error(error);
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};
