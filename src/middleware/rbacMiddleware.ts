import { Request, Response, NextFunction } from 'express';

interface AuthRequest extends Request {
  user?: {
    id: number;
    role_id: number;
  };
}

export const checkPermission = (requiredPermission: string) => {
  return async (req: AuthRequest, res: Response, next: NextFunction) => {
    
    // SIMULASI LOGIN: Anggap selalu login sebagai ID 1 (Admin)
    req.user = { id: 1, role_id: 1 };

    // BYPASS KEAMANAN: Langsung loloskan semua fitur (Create, View, Edit, Delete)
    return next();
    
  };
};