import { Express } from "express";
import {
  createStudentSubmissionController,
  getAllStudentSubmissionsController,
  getStudentSubmissionByIdController,
  deleteStudentSubmissionController,
  filterStudentSubmissionsController,
} from "./submission.controller";

const StudentSubmissionsRoutes = (app: Express) => {
  /* =============================
     CREATE & LIST
  ============================= */

  // Create submission with grades
  app.post("/submissions", async (req, res, next) => {
    try {
      await createStudentSubmissionController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Get all submissions
  app.get("/submissions", async (req, res, next) => {
    try {
      await getAllStudentSubmissionsController(req, res);
    } catch (error) {
      next(error);
    }
  });

  /* =============================
     FILTER ROUTE
  ============================= */
  app.get("/submissions/filter", async (req, res, next) => {
    try {
      await filterStudentSubmissionsController(req, res);
    } catch (error) {
      next(error);
    }
  });

  /* =============================
     DYNAMIC ID ROUTES (LAST)
  ============================= */

  // Get submission by ID
  app.get("/submissions/:id", async (req, res, next) => {
    try {
      await getStudentSubmissionByIdController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Delete submission by ID
  app.delete("/submissions/:id", async (req, res, next) => {
    try {
      await deleteStudentSubmissionController(req, res);
    } catch (error) {
      next(error);
    }
  });
};

export default StudentSubmissionsRoutes;
