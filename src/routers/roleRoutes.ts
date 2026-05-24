import { Router } from 'express';
import { listRoles } from '../controllers/roleController';
import { checkPermission } from '../middleware/rbacMiddleware';

const router = Router();

router.get('/', checkPermission('role:view'), listRoles);

export default router;