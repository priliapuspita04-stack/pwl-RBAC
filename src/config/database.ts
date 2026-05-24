import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  // Jika process.env kosong, dia akan otomatis pakai nilai setelah tanda ||
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'HvD1qxNYRqLI1bTt', 
  database: process.env.DB_NAME || 'rbac_db',
  waitForConnections: true,
  connectionLimit: 10,
});

export default pool;