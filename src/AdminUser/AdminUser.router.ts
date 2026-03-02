import { Express, Request, Response, NextFunction } from "express";
import {
  createAdminController,
  adminLoginController,
  adminLogoutController, // ✅ NEW
  getAdminsController,
  getAdminByIdController,
  updateAdminController,
  deleteAdminController,
} from "../AdminUser/AdminUser.controller";

const AdminRoutes = (app: Express) => {
  /* =====================================================
     PUBLIC ROUTES (No Auth)
  ====================================================== */

  // ✅ Admin Login
  app.post("/admins/login", async (req: Request, res: Response, next: NextFunction) => {
    try {
      await adminLoginController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // ✅ Admin Logout (NEW)
  app.post("/admins/logout", async (req: Request, res: Response, next: NextFunction) => {
    try {
      await adminLogoutController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Create Admin
  app.post("/admins", async (req: Request, res: Response, next: NextFunction) => {
    try {
      await createAdminController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Get All Admins
  app.get("/admins", async (req: Request, res: Response, next: NextFunction) => {
    try {
      await getAdminsController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Get Admin By ID
  app.get("/admins/:id", async (req: Request, res: Response, next: NextFunction) => {
    try {
      await getAdminByIdController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Update Admin
  app.put("/admins/:id", async (req: Request, res: Response, next: NextFunction) => {
    try {
      await updateAdminController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Delete Admin
  app.delete("/admins/:id", async (req: Request, res: Response, next: NextFunction) => {
    try {
      await deleteAdminController(req, res);
    } catch (error) {
      next(error);
    }
  });
};

export default AdminRoutes;