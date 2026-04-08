import axiosInstance from './axios';

export const getTasksApi = async () => {
  const response = await axiosInstance.get('/tasks');
  return response.data;
};

export const createTaskApi = async (payload) => {
  const response = await axiosInstance.post('/tasks', payload);
  return response.data;
};

export const updateTaskApi = async (id, payload) => {
  const response = await axiosInstance.put(`/tasks/${id}`, payload);
  return response.data;
};

export const updateTaskStatusApi = async (id, payload) => {
  const response = await axiosInstance.patch(`/tasks/${id}/status`, payload);
  return response.data;
};

export const deleteTaskApi = async (id) => {
  const response = await axiosInstance.delete(`/tasks/${id}`);
  return response.data;
};

export const getDashboardStatsApi = async () => {
  const response = await axiosInstance.get('/dashboard/stats');
  return response.data;
};