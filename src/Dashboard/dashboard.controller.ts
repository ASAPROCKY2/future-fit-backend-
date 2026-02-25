// src/dashboard/dashboard.controller.ts
import { Request, Response } from "express";
import {
  getDashboardStatsService,
  getDashboardAnalyticsService,
} from "./dashboard.service";

// ✅ ================= MAIN DASHBOARD STATS (Totals) =================
export const getDashboardStatsController = async (_req: Request, res: Response) => {
  try {
    const stats = await getDashboardStatsService();

    return res.status(200).json({
      totalProgrammes: stats.totalProgrammes,
      totalSubjects: stats.totalSubjects,
      totalSubmissions: stats.totalSubmissions,
      totalRecommendations: stats.totalRecommendations,
    });
  } catch (error: any) {
    console.error("Error fetching dashboard stats:", error);
    return res.status(500).json({
      error: "Failed to fetch dashboard stats",
      details: error?.message ?? "Unknown error",
    });
  }
};

// ✅ ================= DASHBOARD ANALYTICS =================
// Submissions Trend, Top Programmes, Subject Performance
export const getDashboardAnalyticsController = async (_req: Request, res: Response) => {
  try {
    const analytics = await getDashboardAnalyticsService();

    return res.status(200).json({
      submissionTrend: analytics.submissionTrend,       // Line chart: submissions per day
      topProgrammes: analytics.topProgrammes,           // Bar chart: top recommended programmes
      subjectPerformance: analytics.subjectPerformance, // Horizontal bar chart: average points per subject
    });
  } catch (error: any) {
    console.error("Error fetching dashboard analytics:", error);
    return res.status(500).json({
      error: "Failed to fetch dashboard analytics",
      details: error?.message ?? "Unknown error",
    });
  }
};