import { COOKIE_NAME, verifyToken } from "../utils/token.js";
import { AppError } from "../utils/AppError.js";

import { findById } from "../models/userModel.js";

export async function protect(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME];

  if (!token) {
    throw new AppError("Not logged in", 401);
  }

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch {
    throw new AppError("Invalid or expired token", 401);
  }

  req.user = await findById(decoded.id);
  if (!req.user) throw new AppError("Account no longer exists", 401);
  next();
}

export function requireAdmin(req, res, next) {
  if (req.user.role !== "admin") throw new AppError("Admin access required", 403);
  next();
}

export function requireProfilePicture(req, res, next) {
  if (req.user.role !== "admin" && !req.user.avatar_path) {
    throw new AppError("Add a profile picture before creating or joining a group", 403);
  }
  next();
}
export function authorize(...roles) {
  return (req, res, next) => {
    console.log("user:", req.user, "role:", req.user?.role)
    if (!req.user || !roles.includes(req.user.role)) {
      throw new AppError("You do not have permission to do this", 403);
    }
    next();
  };
}
