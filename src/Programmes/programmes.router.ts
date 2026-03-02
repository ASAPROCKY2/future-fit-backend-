import { Express, Response, NextFunction } from "express";
import {
  adminOrSuperAdminAuth,
  AuthRequest
} from "../middleware/bearAuth";

import {
  createProgrammeController,
  getAllProgrammesController,
  getProgrammeByIdController,
  getProgrammeByCodeController,
  updateProgrammeController,
  deleteProgrammeController,
  filterProgrammesController,
  getProgrammeWithRequirementsController,
} from "./programmes.controller";

const ProgrammesRoutes = (app: Express) => {

  /* =============================
     🔓 PUBLIC ROUTES (NO AUTH)
  ============================= */

  // Get all programmes
  app.get(
    "/programme",
    async (req: AuthRequest, res: Response, next: NextFunction) => {
      try {
        await getAllProgrammesController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Filter programmes
  app.get(
    "/programme/filter",
    async (req: AuthRequest, res: Response, next: NextFunction) => {
      try {
        await filterProgrammesController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Get programme with subject requirements
  app.get(
    "/programme/requirements/:id",
    async (req: AuthRequest, res: Response, next: NextFunction) => {
      try {
        await getProgrammeWithRequirementsController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Get programme by code
  app.get(
    "/programme/code/:code",
    async (req: AuthRequest, res: Response, next: NextFunction) => {
      try {
        await getProgrammeByCodeController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  /* =============================
     DYNAMIC ID ROUTE (MUST STAY LAST)
  ============================= */

  // Get programme by ID
  app.get(
    "/programme/:id",
    async (req: AuthRequest, res: Response, next: NextFunction) => {
      try {
        await getProgrammeByIdController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  /* =============================
     🔐 PROTECTED ROUTES (AUTH REQUIRED)
  ============================= */

  // Create programme
  app.post(
    "/programme",
    ...adminOrSuperAdminAuth,
    async (req: AuthRequest, res: Response, next: NextFunction) => {
      try {
        await createProgrammeController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Update programme
  app.put(
    "/programme/:id",
    ...adminOrSuperAdminAuth,
    async (req: AuthRequest, res: Response, next: NextFunction) => {
      try {
        await updateProgrammeController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Delete programme
  app.delete(
    "/programme/:id",
    ...adminOrSuperAdminAuth,
    async (req: AuthRequest, res: Response, next: NextFunction) => {
      try {
        await deleteProgrammeController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );
};

export default ProgrammesRoutes;