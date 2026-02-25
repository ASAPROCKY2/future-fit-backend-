import { Express } from "express";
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
     CREATE & LIST
  ============================= */

  app.post("/programme", async (req, res, next) => {
    try {
      await createProgrammeController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.get("/programme", async (req, res, next) => {
    try {
      await getAllProgrammesController(req, res);
    } catch (error) {
      next(error);
    }
  });

  /* =============================
     STATIC / FILTER ROUTES
  ============================= */

  app.get("/programme/filter", async (req, res, next) => {
    try {
      await filterProgrammesController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.get("/programme/requirements/:id", async (req, res, next) => {
    try {
      await getProgrammeWithRequirementsController(req, res);
    } catch (error) {
      next(error);
    }
  });

  /* =============================
     SEMI-DYNAMIC ROUTES
  ============================= */

  app.get("/programme/code/:code", async (req, res, next) => {
    try {
      await getProgrammeByCodeController(req, res);
    } catch (error) {
      next(error);
    }
  });

  /* =============================
     DYNAMIC ID ROUTES (LAST)
  ============================= */

  app.get("/programme/:id", async (req, res, next) => {
    try {
      await getProgrammeByIdController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.put("/programme/:id", async (req, res, next) => {
    try {
      await updateProgrammeController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.delete("/programme/:id", async (req, res, next) => {
    try {
      await deleteProgrammeController(req, res);
    } catch (error) {
      next(error);
    }
  });
};

export default ProgrammesRoutes;
