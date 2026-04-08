import pool from '../config/db.js';

export const getDashboardStatsService = async () => {
  const [[studentsCount]] = await pool.execute(
    'SELECT COUNT(*) AS totalStudents FROM students'
  );

  const [[tasksCount]] = await pool.execute(
    'SELECT COUNT(*) AS totalTasks FROM tasks'
  );

  const [[completedCount]] = await pool.execute(
    "SELECT COUNT(*) AS completedTasks FROM tasks WHERE status = 'completed'"
  );

  const [[pendingCount]] = await pool.execute(
    "SELECT COUNT(*) AS pendingTasks FROM tasks WHERE status = 'pending'"
  );

  return {
    totalStudents: studentsCount.totalStudents,
    totalTasks: tasksCount.totalTasks,
    completedTasks: completedCount.completedTasks,
    pendingTasks: pendingCount.pendingTasks,
  };
};