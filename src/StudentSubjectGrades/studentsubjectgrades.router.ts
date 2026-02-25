import { Express } from "express";
import {
  createStudentSubmissionController,
  getAllStudentSubjectGradesController,
  getStudentSubjectGradeByIdController,
  updateStudentSubjectGradeController,
  deleteStudentSubjectGradeController,
  filterStudentSubjectGradesController,
} from "./studentsubjectgrades.controller";

const StudentSubjectGradesRoutes = (app: Express) => {
  /* =============================
     CREATE & LIST
  ============================= */
  app.post("/student-subject-grade", async (req, res, next) => {
    try {
      await createStudentSubmissionController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.get("/student-subject-grade", async (req, res, next) => {
    try {
      await getAllStudentSubjectGradesController(req, res);
    } catch (error) {
      next(error);
    }
  });

  /* =============================
     STATIC / FILTER ROUTES
  ============================= */
  app.get("/student-subject-grade/filter", async (req, res, next) => {
    try {
      await filterStudentSubjectGradesController(req, res);
    } catch (error) {
      next(error);
    }
  });

  /* =============================
     DYNAMIC ID ROUTES (LAST)
  ============================= */
  app.get("/student-subject-grade/:id", async (req, res, next) => {
    try {
      await getStudentSubjectGradeByIdController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.put("/student-subject-grade/:id", async (req, res, next) => {
    try {
      await updateStudentSubjectGradeController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.delete("/student-subject-grade/:id", async (req, res, next) => {
    try {
      await deleteStudentSubjectGradeController(req, res);
    } catch (error) {
      next(error);
    }
  });
};

export default StudentSubjectGradesRoutes;
