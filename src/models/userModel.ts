import pool from '../config/database';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export interface User extends RowDataPacket {
  id: number;
  username: string;
  password?: string;
  role_id: number;
  role_name?: string;
}

// Mengambil semua user beserta nama rolenya
export const getAllUsers = async (): Promise<User[]> => {
  const [rows] = await pool.query<User[]>(`
    SELECT u.id, u.username, u.role_id, r.name as role_name 
    FROM users u 
    LEFT JOIN roles r ON u.role_id = r.id
  `);
  return rows;
};

// Menambahkan user baru
export const createUser = async (userData: { username: string; password?: string; role_id: number }) => {
  const passwordHash = userData.password || 'password123'; // Default plain password untuk keperluan demo sederhana
  const [result] = await pool.query<ResultSetHeader>(
    'INSERT INTO users (username, password, role_id) VALUES (?, ?, ?)',
    [userData.username, passwordHash, userData.role_id]
  );
  return result;
};

// Menghapus user berdasarkan ID
export const deleteUser = async (id: number) => {
  const [result] = await pool.query<ResultSetHeader>('DELETE FROM users WHERE id = ?', [id]);
  return result;
};

// Tambahkan ini di paling bawah file userModel.ts
export const getUserById = async (id: number): Promise<any | null> => {
  const [rows] = await pool.query<any[]>('SELECT * FROM users WHERE id = ?', [id]);
  return rows.length > 0 ? rows[0] : null;
};

export const updateUser = async (id: number, userData: { username: string; role_id: number }) => {
  const [result] = await pool.query(
    'UPDATE users SET username = ?, role_id = ? WHERE id = ?',
    [userData.username, userData.role_id, id]
  );
  return result;
};