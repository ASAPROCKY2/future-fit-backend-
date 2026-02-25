import { Express } from "express";
import {
  createKCSEGradeController,
  getAllKCSEGradesController,
  getKCSEGradeByIdController,
  getKCSEGradeByLetterController,
  updateKCSEGradeController,
  deleteKCSEGradeController,
  filterKCSEGradesController,
} from "./results.controller";

const KCSEGradesRoutes = (app: Express) => {
  /* =============================
     CREATE & LIST
  ============================= */
  app.post("/kcse-grade", async (req, res, next) => {
    try {
      await createKCSEGradeController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.get("/kcse-grade", async (req, res, next) => {
    try {
      await getAllKCSEGradesController(req, res);
    } catch (error) {
      next(error);
    }
  });

  /* =============================
     STATIC / FILTER ROUTES
  ============================= */
  app.get("/kcse-grade/filter", async (req, res, next) => {
    try {
      await filterKCSEGradesController(req, res);
    } catch (error) {
      next(error);
    }
  });

  /* =============================
     SEMI-DYNAMIC ROUTES
  ============================= */
  app.get("/kcse-grade/letter/:grade", async (req, res, next) => {
    try {
      await getKCSEGradeByLetterController(req, res);
    } catch (error) {
      next(error);
    }
  });

  /* =============================
     DYNAMIC ID ROUTES (LAST)
  ============================= */
  app.get("/kcse-grade/:id", async (req, res, next) => {
    try {
      await getKCSEGradeByIdController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.put("/kcse-grade/:id", async (req, res, next) => {
    try {
      await updateKCSEGradeController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.delete("/kcse-grade/:id", async (req, res, next) => {
    try {
      await deleteKCSEGradeController(req, res);
    } catch (error) {
      next(error);
    }
  });
};

export default KCSEGradesRoutes;
