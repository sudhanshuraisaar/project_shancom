import jwt from "jsonwebtoken";
import User from "../models/User.js";

export async function protect(req, _res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) {
    const error = new Error("Authentication required");
    error.statusCode = 401;
    return next(error);
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");
    if (!req.user) throw new Error("User not found");
    next();
  } catch {
    const error = new Error("Invalid or expired token");
    error.statusCode = 401;
    next(error);
  }
}

export function authorize(...roles) {
  return (req, _res, next) => {
    if (!roles.includes(req.user.role)) {
      const error = new Error("Insufficient permissions");
      error.statusCode = 403;
      return next(error);
    }
    next();
  };
}
