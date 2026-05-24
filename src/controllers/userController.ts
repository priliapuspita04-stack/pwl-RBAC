import { Request, Response } from 'express';
import { getAllUsers, createUser, deleteUser, getUserById, updateUser } from '../models/userModel';
import pool from '../config/database';

// Buat tipe custom agar req.user dikenali oleh TypeScript di controller
interface AuthRequest extends Request {
  user?: {
    id: number;
    role_id: number;
  };
}

// 1. Menampilkan daftar user
export const listUsers = async (req: AuthRequest, res: Response) => {
  const users = await getAllUsers();
  res.render('layouts/main', {
    title: 'User Management',
    body: '../users/list',
    users,
    userRole: req.user?.role_id
  });
};

// 2. Menyimpan user baru
export const storeUser = async (req: Request, res: Response) => {
  // Memastikan input username dirubah ke string tunggal agar aman bagi DB
  const username = String(req.body.username);
  const role_id = parseInt(req.body.role_id as string);

  await createUser({ username, role_id });
  res.redirect('/users');
};

// 3. Menghapus user
export const removeUser = async (req: Request, res: Response) => {
  const id = parseInt(String(req.params.id), 10);
  await deleteUser(id);
  res.redirect('/users');
};

// 4. Menampilkan form edit user
export const editUser = async (req: AuthRequest, res: Response) => {
  const id = parseInt(String(req.params.id), 10);
  const user = await getUserById(id);
  
  // Mengambil daftar role langsung dari database
  const [roles] = await pool.query('SELECT * FROM roles');
  
  if (!user) return res.status(404).send('User tidak ditemukan');

  res.render('layouts/main', {
    title: 'Edit User',
    body: '../users/edit',
    user,
    roles,
    userRole: req.user?.role_id
  });
};

// 5. Memproses update data user
export const updateUserProcess = async (req: Request, res: Response) => {
  const id = parseInt(String(req.params.id), 10);
  
  // Memastikan input dikonversi secara aman ke tipe primitif string & number
  const username = String(req.body.username);
  const role_id = parseInt(String(req.body.role_id), 10);

  await updateUser(id, { username, role_id });
  res.redirect('/users');
};