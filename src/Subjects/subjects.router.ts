import { Express, Response, NextFunction } from "express";
import {
  adminOrSuperAdminAuth,
  AuthRequest
} from "../middleware/bearAuth";

import {
  createSubjectController,
  getAllSubjectsController,
  getSubjectByIdController,
  getSubjectByNameController,
  updateSubjectController,
  deleteSubjectController,
  filterSubjectsController,
  getProgrammeSubjectsController,
  addProgrammeSubjectRequirementController,
  updateProgrammeSubjectRequirementController,
  deleteProgrammeSubjectRequirementController,
} from "./subjects.controller";

const SubjectRoutes = (app: Express) => {

  /* =============================
     🔓 PUBLIC ROUTES (NO AUTH)
  ============================= */

  // Get all subjects
  app.get("/subject", async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      await getAllSubjectsController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Filter subjects by criteria
  app.get("/subject/filter", async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      await filterSubjectsController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Get subject by name
  app.get("/subject/name/:name", async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      await getSubjectByNameController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Get subjects required for a specific programme
  app.get("/subject/programme/:programmeID", async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      await getProgrammeSubjectsController(req, res);
    } catch (error) {
      next(error);
    }
  });

  /* =============================
     DYNAMIC ID ROUTE (MUST STAY LAST AMONG GETS)
  ============================= */

  // Get subject by ID
  app.get("/subject/:id", async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      await getSubjectByIdController(req, res);
    } catch (error) {
      next(error);
    }
  });

  /* =============================
     🔐 PROTECTED ROUTES (AUTH REQUIRED)
  ============================= */

  // Create a new subject
  app.post("/subject", ...adminOrSuperAdminAuth, async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      await createSubjectController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Add subject requirement to programme
  app.post("/subject/programme-requirement", ...adminOrSuperAdminAuth, async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      await addProgrammeSubjectRequirementController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Update programme subject requirement
  app.put("/subject/programme-requirement/:requirementID", ...adminOrSuperAdminAuth, async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      await updateProgrammeSubjectRequirementController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Delete programme subject requirement
  app.delete("/subject/programme-requirement/:requirementID", ...adminOrSuperAdminAuth, async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      await deleteProgrammeSubjectRequirementController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Update subject by ID
  app.put("/subject/:id", ...adminOrSuperAdminAuth, async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      await updateSubjectController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Delete subject by ID
  app.delete("/subject/:id", ...adminOrSuperAdminAuth, async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      await deleteSubjectController(req, res);
    } catch (error) {
      next(error);
    }
  });
};

export default SubjectRoutes;