import { Request, Response } from "express";
import bcrypt from "bcryptjs";

import {
  createAdminService,
  getAdminByEmailService,
  adminLoginService,
  updateLastLoginService,
  getAdminsService,
  getAdminByIdService,
  updateAdminService,
  deleteAdminService,
} from "../AdminUser/AdminUser.service";

/* =====================================================
   CREATE ADMIN (No Auth / Open for Testing)
===================================================== */
export const createAdminController = async (req: Request, res: Response) => {
  try {
    const { fullName, email, password, role } = req.body;

    const existingAdmin = await getAdminByEmailService(email);
    if (existingAdmin) {
      return res.status(400).json({ message: "Admin already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await createAdminService({
      fullName,
      email,
      password: hashedPassword,
      role: role || "admin",
    });

    res.status(201).json({ message: "Admin created successfully" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================================================
   ADMIN LOGIN (No Auth Required)
===================================================== */
export const adminLoginController = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const admin = await adminLoginService(email);

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Skip JWT token for Postman testing if you like, or keep it
    await updateLastLoginService(admin.adminID);

    res.status(200).json({
      message: "Login successful",
      admin: {
        adminID: admin.adminID,
        fullName: admin.fullName,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

/* =====================================================
   GET ALL ADMINS (No Auth)
===================================================== */
export const getAdminsController = async (_req: Request, res: Response) => {
  try {
    const admins = await getAdminsService();
    res.status(200).json(admins);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================================================
   GET ADMIN BY ID (No Auth)
===================================================== */
export const getAdminByIdController = async (req: Request, res: Response) => {
  try {
    const admin = await getAdminByIdService(Number(req.params.id));

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    res.status(200).json(admin);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================================================
   UPDATE ADMIN (No Auth)
===================================================== */
export const updateAdminController = async (req: Request, res: Response) => {
  try {
    const targetAdminId = Number(req.params.id);
    const updates = req.body;

    await updateAdminService(targetAdminId, updates);

    res.status(200).json({ message: "Admin updated successfully" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================================================
   DELETE ADMIN (No Auth)
===================================================== */
export const deleteAdminController = async (req: Request, res: Response) => {
  try {
    const adminId = Number(req.params.id);
    const admin = await getAdminByIdService(adminId);

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    await deleteAdminService(adminId);

    res.status(200).json({ message: "Admin deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};