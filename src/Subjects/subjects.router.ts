import { Express, Request, Response, NextFunction } from "express";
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
     CREATE & LIST
  ============================= */
  app.post("/subject", async (req, res, next) => {
    try {
      await createSubjectController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.get("/subject", async (req, res, next) => {
    try {
      await getAllSubjectsController(req, res);
    } catch (error) {
      next(error);
    }
  });

  /* =============================
     FILTER & SEARCH
  ============================= */
  app.get("/subject/filter", async (req, res, next) => {
    try {
      await filterSubjectsController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.get("/subject/name/:name", async (req, res, next) => {
    try {
      await getSubjectByNameController(req, res);
    } catch (error) {
      next(error);
    }
  });

  /* =============================
     PROGRAMME-SPECIFIC SUBJECTS
  ============================= */
  app.get("/subject/programme/:programmeID", async (req, res, next) => {
    try {
      await getProgrammeSubjectsController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.post("/subject/programme-requirement", async (req, res, next) => {
    try {
      await addProgrammeSubjectRequirementController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.put("/subject/programme-requirement/:requirementID", async (req, res, next) => {
    try {
      await updateProgrammeSubjectRequirementController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.delete("/subject/programme-requirement/:requirementID", async (req, res, next) => {
    try {
      await deleteProgrammeSubjectRequirementController(req, res);
    } catch (error) {
      next(error);
    }
  });

  /* =============================
     DYNAMIC ID ROUTES (LAST)
  ============================= */
  app.get("/subject/:id", async (req, res, next) => {
    try {
      await getSubjectByIdController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.put("/subject/:id", async (req, res, next) => {
    try {
      await updateSubjectController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.delete("/subject/:id", async (req, res, next) => {
    try {
      await deleteSubjectController(req, res);
    } catch (error) {
      next(error);
    }
  });
};

export default SubjectRoutes;
