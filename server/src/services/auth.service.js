import pool from '../config/db.js';

export const findAdminByEmail = async (email) => {
  const [rows] = await pool.execute(
    'SELECT * FROM admins WHERE email = ?',
    [email]
  );
  return rows[0];
};