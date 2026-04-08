import jwt from 'jsonwebtoken';
import { findAdminByEmail } from '../services/auth.service.js';
import { comparePassword } from '../utils/hash.js';
import { successResponse, errorResponse } from '../utils/response.js';

export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return errorResponse(res, 'Email and password are required', 400);
    }

    const admin = await findAdminByEmail(email);

    if (!admin) {
      return errorResponse(res, 'Invalid email or password', 401);
    }

    const isPasswordValid = await comparePassword(password, admin.password);

    if (!isPasswordValid) {
      return errorResponse(res, 'Invalid email or password', 401);
    }

    const token = jwt.sign(
      {
        id: admin.id,
        email: admin.email,
        name: admin.name,
      },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    return successResponse(res, 'Login successful', {
      token,
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
      },
    });
  } catch (error) {
    console.error(error);
    return errorResponse(res, 'Login failed', 500);
  }
};