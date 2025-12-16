import { NextFunction, Request, Response } from 'express';
import { extractBearerToken, verifyIdToken } from './firebaseAdmin';

export const requireFirebaseAuth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = extractBearerToken(req);
    const decoded = await verifyIdToken(token);
    (req as Request & { user?: typeof decoded }).user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Unauthorized', error: (err as Error).message });
  }
};
