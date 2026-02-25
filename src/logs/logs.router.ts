import { Express } from "express";
import {
  createLogController,
  getAllLogsController,
  getLogByIdController,
  deleteLogController,
} from "./logs.controller";

const LogRoutes = (app: Express) => {
  /* =============================
     CREATE & LIST
  ============================= */
  app.post("/logs", async (req, res, next) => {
    try {
      await createLogController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.get("/logs", async (req, res, next) => {
    try {
      await getAllLogsController(req, res);
    } catch (error) {
      next(error);
    }
  });

  /* =============================
     DYNAMIC ID ROUTES (LAST)
  ============================= */
  app.get("/logs/:id", async (req, res, next) => {
    try {
      await getLogByIdController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.delete("/logs/:id", async (req, res, next) => {
    try {
      await deleteLogController(req, res);
    } catch (error) {
      next(error);
    }
  });
};

export default LogRoutes;