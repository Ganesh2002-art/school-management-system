import pool from '../config/db.js';

export const createStudentService = async ({ name, class_name, age, gender }) => {
  const [result] = await pool.execute(
    'INSERT INTO students (name, class_name, age, gender) VALUES (?, ?, ?, ?)',
    [name, class_name, age || null, gender || null]
  );

  return result;
};

export const getAllStudentsService = async () => {
  const [rows] = await pool.execute(
    'SELECT * FROM students ORDER BY id DESC'
  );
  return rows;
};

export const getStudentByIdService = async (id) => {
  const [rows] = await pool.execute(
    'SELECT * FROM students WHERE id = ?',
    [id]
  );
  return rows[0];
};

export const updateStudentService = async (id, { name, class_name, age, gender }) => {
  const [result] = await pool.execute(
    'UPDATE students SET name = ?, class_name = ?, age = ?, gender = ? WHERE id = ?',
    [name, class_name, age || null, gender || null, id]
  );

  return result;
};

export const deleteStudentService = async (id) => {
  const [result] = await pool.execute(
    'DELETE FROM students WHERE id = ?',
    [id]
  );

  return result;
};