import pool from '../config/db.js';

export const createTaskService = async ({ title, description, student_id, due_date }) => {
  const [result] = await pool.execute(
    'INSERT INTO tasks (title, description, student_id, due_date) VALUES (?, ?, ?, ?)',
    [title, description || null, student_id, due_date || null]
  );

  return result;
};

export const getAllTasksService = async () => {
  const [rows] = await pool.execute(`
    SELECT 
      tasks.*,
      students.name AS student_name,
      students.class_name
    FROM tasks
    INNER JOIN students ON tasks.student_id = students.id
    ORDER BY tasks.id DESC
  `);

  return rows;
};

export const getTaskByIdService = async (id) => {
  const [rows] = await pool.execute(
    'SELECT * FROM tasks WHERE id = ?',
    [id]
  );
  return rows[0];
};

export const updateTaskService = async (id, { title, description, student_id, status, due_date }) => {
  const [result] = await pool.execute(
    'UPDATE tasks SET title = ?, description = ?, student_id = ?, status = ?, due_date = ? WHERE id = ?',
    [title, description || null, student_id, status, due_date || null, id]
  );

  return result;
};

export const updateTaskStatusService = async (id, status) => {
  const [result] = await pool.execute(
    'UPDATE tasks SET status = ? WHERE id = ?',
    [status, id]
  );

  return result;
};

export const deleteTaskService = async (id) => {
  const [result] = await pool.execute(
    'DELETE FROM tasks WHERE id = ?',
    [id]
  );

  return result;
};