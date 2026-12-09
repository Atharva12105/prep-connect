import jwt from 'jsonwebtoken';
import { AppError } from '../utils/http.js';
export const authenticateUser = (req,res,next) => { try { const token=req.headers.authorization?.replace('Bearer ',''); if(!token) throw AppError('Authentication required',401); req.user=jwt.verify(token,process.env.JWT_SECRET); next(); } catch(e) { next(e.status ? e : AppError('Invalid or expired token',401)); } };
export const authorizeRoles = (...roles) => (req,res,next) => roles.includes(req.user.role) ? next() : next(AppError('You do not have permission for this action',403));
