import jwt from "jsonwebtoken";
import "dotenv/config";
import { Request, Response, NextFunction } from "express";

/* =====================================================
   EXTEND EXPRESS REQUEST TYPE
===================================================== */
export interface AuthRequest extends Request {
  user?: {
    adminID: number;
    role: "admin" | "superadmin";
  };
}

/* =====================================================
   AUTHENTICATION MIDDLEWARE
   (Checks if token exists and is valid)
===================================================== */
export const isAuthenticated = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ message: "Unauthorized - No Token Provided" });
    return;
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    ) as { adminID: number; role: "admin" | "superadmin" };

    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: "Unauthorized - Invalid Token" });
  }
};

/* =====================================================
   ROLE CHECK MIDDLEWARE
===================================================== */
export const checkRoles = (
  requiredRole: "admin" | "superadmin" | "both"
) => {
  return (
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ): void => {
    if (!req.user) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const { role } = req.user;

    // Allow both roles
    if (requiredRole === "both") {
      if (role === "admin" || role === "superadmin") {
        next();
        return;
      }
    }

    // Allow specific role
    if (role === requiredRole) {
      next();
      return;
    }

    res.status(403).json({ message: "Forbidden - Insufficient Role" });
  };
};

/* =====================================================
   ROLE-SPECIFIC EXPORTS
===================================================== */

// Only Superadmin
export const superAdminAuth = [
  isAuthenticated,
  checkRoles("superadmin"),
];

// Only Admin
export const adminAuth = [
  isAuthenticated,
  checkRoles("admin"),
];

// Admin OR Superadmin
export const adminOrSuperAdminAuth = [
  isAuthenticated,
  checkRoles("both"),
];