import type { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/AppError.js';
import { verifyToken } from '../utils/jwt.js';
import { User } from '../models/Users.js';

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new AppError('Access denied. No token provided.', 401);
        }

        const token = authHeader.split(' ')[1];

        if (!token) {
            throw new AppError('Access denied. Invalid token format.', 401);
        }

        const decoded = verifyToken(token);

        // Optional: Check if user still exists in DB
        const userExists = await User.findById(decoded.userId).select('_id email');
        if (!userExists) {
            throw new AppError('The user belonging to this token no longer exists.', 401);
        }

        req.user = decoded;
        next();
    } catch (error: any) {
        if (error instanceof AppError) {
            return next(error);
        }
        if (error.name === 'TokenExpiredError') {
            return next(new AppError('Token has expired. Please login again.', 401));
        }
        if (error.name === 'JsonWebTokenError') {
            return next(new AppError('Invalid token. Please login again.', 401));
        }
        return next(new AppError('Authentication failed.', 401));
    }
};
