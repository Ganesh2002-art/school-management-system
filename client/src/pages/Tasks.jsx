import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import TaskForm from '../components/TaskForm';
import TaskTable from '../components/TaskTable';
import { getStudentsApi } from '../api/studentApi';
import {
  getTasksApi,
  createTaskApi,
  updateTaskApi,
  updateTaskStatusApi,
  deleteTaskApi,
} from '../api/taskApi';

const Tasks = () => {
  const [students, setStudents] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);

  const fetchStudents = async () => {
    try {
      const res = await getStudentsApi();
      setStudents(res.data || []);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchTasks = async () => {
    try {
      const res = await getTasksApi();
      setTasks(res.data || []);
    } catch (error) {
      console.error(error);
      alert('Failed to fetch tasks');
    }
  };

  useEffect(() => {
    fetchStudents();
    fetchTasks();
  }, []);

  const handleSubmit = async (formData) => {
    try {
      if (editingTask) {
        await updateTaskApi(editingTask.id, formData);
        alert('Task updated successfully');
      } else {
        await createTaskApi(formData);
        alert('Task assigned successfully');
      }

      setEditingTask(null);
      fetchTasks();
    } catch (error) {
      alert(error?.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this task?');
    if (!confirmDelete) return;

    try {
      await deleteTaskApi(id);
      alert('Task deleted successfully');
      fetchTasks();
    } catch (error) {
      alert(error?.response?.data?.message || 'Delete failed');
    }
  };

  const handleMarkComplete = async (id) => {
    try {
      await updateTaskStatusApi(id, { status: 'completed' });
      alert('Task marked as completed');
      fetchTasks();
    } catch (error) {
      alert(error?.response?.data?.message || 'Status update failed');
    }
  };

  return (
    <>
      <Navbar />
      <div className="layout">
        <Sidebar />
        <div className="page-content">
          <h2>Task Management</h2>

          <TaskForm
            students={students}
            onSubmit={handleSubmit}
            editingTask={editingTask}
            clearEdit={() => setEditingTask(null)}
          />

          <TaskTable
            tasks={tasks}
            onEdit={setEditingTask}
            onDelete={handleDelete}
            onMarkComplete={handleMarkComplete}
          />
        </div>
      </div>
    </>
  );
};

export default Tasks;