// src/dashboard/dashboard.routes.ts
import { Express, Request, Response, NextFunction } from "express";
import {
  getDashboardStatsController,
  getDashboardAnalyticsController,
} from "./dashboard.controller";

const DashboardRoutes = (app: Express) => {
  //  Main dashboard stats (totals)
  app.get(
    "/admin/dashboard-stats",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await getDashboardStatsController(req, res);
      } catch (error) {
        console.error("Error in /admin/dashboard-stats route:", error);
        next(error);
      }
    }
  );

  // ✅ Combined dashboard analytics
  // Returns: submissionTrend, topProgrammes, subjectPerformance
  app.get(
    "/admin/analytics",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await getDashboardAnalyticsController(req, res);
      } catch (error) {
        console.error("Error in /admin/analytics route:", error);
        next(error);
      }
    }
  );
};

export default DashboardRoutes;