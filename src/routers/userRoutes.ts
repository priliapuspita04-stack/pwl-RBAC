import { Router } from 'express';
import { listUsers, storeUser, removeUser, editUser, updateUserProcess } from '../controllers/userController';
import { checkPermission } from '../middleware/rbacMiddleware';

const router = Router();

// Rute bawaan sebelumnya
router.get('/', checkPermission('user:view'), listUsers);
router.post('/', checkPermission('user:create'), storeUser);
router.post('/delete/:id', checkPermission('user:delete'), removeUser);

// RUTE EDIT YANG BARU
router.get('/edit/:id', checkPermission('user:edit'), editUser);       // Untuk nampilin halaman edit
router.post('/edit/:id', checkPermission('user:edit'), updateUserProcess); // Untuk proses simpan edit

export default router;