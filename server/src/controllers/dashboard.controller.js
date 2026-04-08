import { getDashboardStatsService } from '../services/dashboard.service.js';
import { successResponse, errorResponse } from '../utils/response.js';

export const getDashboardStats = async (req, res) => {
  try {
    const stats = await getDashboardStatsService();
    return successResponse(res, 'Dashboard stats fetched successfully', stats);
  } catch (error) {
    console.error(error);
    return errorResponse(res, 'Failed to fetch dashboard stats');
  }
};