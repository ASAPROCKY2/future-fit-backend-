import { Express } from "express";
import {
  createProgrammeSubjectRequirementController,
  getAllProgrammeSubjectRequirementsController,
  getProgrammeSubjectRequirementByIdController,
  updateProgrammeSubjectRequirementController,
  deleteProgrammeSubjectRequirementController,
  filterProgrammeSubjectRequirementsController,
} from "./ProgrammeSubject.controller";

const ProgrammeSubjectRequirementsRoutes = (app: Express) => {
  /* =============================
     CREATE & LIST
  ============================= */
  app.post("/programme-subject-requirement", async (req, res, next) => {
    try {
      await createProgrammeSubjectRequirementController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.get("/programme-subject-requirement", async (req, res, next) => {
    try {
      await getAllProgrammeSubjectRequirementsController(req, res);
    } catch (error) {
      next(error);
    }
  });

  /* =============================
     STATIC / FILTER ROUTES
  ============================= */
  app.get("/programme-subject-requirement/filter", async (req, res, next) => {
    try {
      await filterProgrammeSubjectRequirementsController(req, res);
    } catch (error) {
      next(error);
    }
  });

  /* =============================
     DYNAMIC ID ROUTES (LAST)
  ============================= */
  app.get("/programme-subject-requirement/:id", async (req, res, next) => {
    try {
      await getProgrammeSubjectRequirementByIdController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.put("/programme-subject-requirement/:id", async (req, res, next) => {
    try {
      await updateProgrammeSubjectRequirementController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.delete("/programme-subject-requirement/:id", async (req, res, next) => {
    try {
      await deleteProgrammeSubjectRequirementController(req, res);
    } catch (error) {
      next(error);
    }
  });
};

export default ProgrammeSubjectRequirementsRoutes;
