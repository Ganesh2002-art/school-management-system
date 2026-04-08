import axiosInstance from './axios';

export const getStudentsApi = async () => {
  const response = await axiosInstance.get('/students');
  return response.data;
};

export const createStudentApi = async (payload) => {
  const response = await axiosInstance.post('/students', payload);
  return response.data;
};

export const updateStudentApi = async (id, payload) => {
  const response = await axiosInstance.put(`/students/${id}`, payload);
  return response.data;
};

export const deleteStudentApi = async (id) => {
  const response = await axiosInstance.delete(`/students/${id}`);
  return response.data;
};