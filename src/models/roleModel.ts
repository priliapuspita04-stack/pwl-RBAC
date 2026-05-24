import pool from '../config/database';
import { RowDataPacket } from 'mysql2';

export interface Role extends RowDataPacket {
  id: number;
  name: string;
}

export const getAllRoles = async (): Promise<Role[]> => {
  const [rows] = await pool.query<Role[]>('SELECT * FROM roles');
  return rows;
};