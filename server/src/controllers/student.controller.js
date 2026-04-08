import {
  createStudentService,
  getAllStudentsService,
  getStudentByIdService,
  updateStudentService,
  deleteStudentService,
} from '../services/student.service.js';
import { successResponse, errorResponse } from '../utils/response.js';

export const createStudent = async (req, res) => {
  try {
    const { name, class_name, age, gender } = req.body;

    if (!name || !class_name) {
      return errorResponse(res, 'Name and class_name are required', 400);
    }

    const result = await createStudentService({ name, class_name, age, gender });

    return successResponse(res, 'Student created successfully', {
      id: result.insertId,
    }, 201);
  } catch (error) {
    console.error(error);
    return errorResponse(res, 'Failed to create student');
  }
};

export const getAllStudents = async (req, res) => {
  try {
    const students = await getAllStudentsService();
    return successResponse(res, 'Students fetched successfully', students);
  } catch (error) {
    console.error(error);
    return errorResponse(res, 'Failed to fetch students');
  }
};

export const getStudentById = async (req, res) => {
  try {
    const student = await getStudentByIdService(req.params.id);

    if (!student) {
      return errorResponse(res, 'Student not found', 404);
    }

    return successResponse(res, 'Student fetched successfully', student);
  } catch (error) {
    console.error(error);
    return errorResponse(res, 'Failed to fetch student');
  }
};

export const updateStudent = async (req, res) => {
  try {
    const { name, class_name, age, gender } = req.body;

    if (!name || !class_name) {
      return errorResponse(res, 'Name and class_name are required', 400);
    }

    const existingStudent = await getStudentByIdService(req.params.id);

    if (!existingStudent) {
      return errorResponse(res, 'Student not found', 404);
    }

    await updateStudentService(req.params.id, { name, class_name, age, gender });

    return successResponse(res, 'Student updated successfully');
  } catch (error) {
    console.error(error);
    return errorResponse(res, 'Failed to update student');
  }
};

export const deleteStudent = async (req, res) => {
  try {
    const existingStudent = await getStudentByIdService(req.params.id);

    if (!existingStudent) {
      return errorResponse(res, 'Student not found', 404);
    }

    await deleteStudentService(req.params.id);

    return successResponse(res, 'Student deleted successfully');
  } catch (error) {
    console.error(error);
    return errorResponse(res, 'Failed to delete student');
  }
};