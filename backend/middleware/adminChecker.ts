import type { Request, Response, NextFunction } from 'express';

export const adminChecker = (req: Request, res: Response, next: NextFunction) => {
    if((req as any).user && (req as any).user.username === 'admin') {
        next();
    } else {
        res.status(403).json({ message: 'Access denied. Admins only.' });
    }
}