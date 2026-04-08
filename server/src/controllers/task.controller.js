import {
  createTaskService,
  getAllTasksService,
  getTaskByIdService,
  updateTaskService,
  updateTaskStatusService,
  deleteTaskService,
} from '../services/task.service.js';
import { getStudentByIdService } from '../services/student.service.js';
import { successResponse, errorResponse } from '../utils/response.js';

export const createTask = async (req, res) => {
  try {
    const { title, description, student_id, due_date } = req.body;

    if (!title || !student_id) {
      return errorResponse(res, 'Title and student_id are required', 400);
    }

    const student = await getStudentByIdService(student_id);
    if (!student) {
      return errorResponse(res, 'Assigned student not found', 404);
    }

    const result = await createTaskService({ title, description, student_id, due_date });

    return successResponse(res, 'Task assigned successfully', {
      id: result.insertId,
    }, 201);
  } catch (error) {
    console.error(error);
    return errorResponse(res, 'Failed to create task');
  }
};

export const getAllTasks = async (req, res) => {
  try {
    const tasks = await getAllTasksService();
    return successResponse(res, 'Tasks fetched successfully', tasks);
  } catch (error) {
    console.error(error);
    return errorResponse(res, 'Failed to fetch tasks');
  }
};

export const getTaskById = async (req, res) => {
  try {
    const task = await getTaskByIdService(req.params.id);

    if (!task) {
      return errorResponse(res, 'Task not found', 404);
    }

    return successResponse(res, 'Task fetched successfully', task);
  } catch (error) {
    console.error(error);
    return errorResponse(res, 'Failed to fetch task');
  }
};

export const updateTask = async (req, res) => {
  try {
    const { title, description, student_id, status, due_date } = req.body;

    if (!title || !student_id || !status) {
      return errorResponse(res, 'Title, student_id, and status are required', 400);
    }

    const task = await getTaskByIdService(req.params.id);
    if (!task) {
      return errorResponse(res, 'Task not found', 404);
    }

    const student = await getStudentByIdService(student_id);
    if (!student) {
      return errorResponse(res, 'Assigned student not found', 404);
    }

    await updateTaskService(req.params.id, { title, description, student_id, status, due_date });

    return successResponse(res, 'Task updated successfully');
  } catch (error) {
    console.error(error);
    return errorResponse(res, 'Failed to update task');
  }
};

export const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status || !['pending', 'completed'].includes(status)) {
      return errorResponse(res, 'Valid status is required', 400);
    }

    const task = await getTaskByIdService(req.params.id);
    if (!task) {
      return errorResponse(res, 'Task not found', 404);
    }

    await updateTaskStatusService(req.params.id, status);

    return successResponse(res, 'Task status updated successfully');
  } catch (error) {
    console.error(error);
    return errorResponse(res, 'Failed to update task status');
  }
};

export const deleteTask = async (req, res) => {
  try {
    const task = await getTaskByIdService(req.params.id);

    if (!task) {
      return errorResponse(res, 'Task not found', 404);
    }

    await deleteTaskService(req.params.id);

    return successResponse(res, 'Task deleted successfully');
  } catch (error) {
    console.error(error);
    return errorResponse(res, 'Failed to delete task');
  }
};