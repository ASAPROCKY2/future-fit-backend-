import { Express } from "express";
import { generateRecommendationsController } from "./recommendationEngine.controller";

const RecommendationsRoutes = (app: Express) => {
  /* =============================
     GENERATE RECOMMENDATIONS
  ============================= */

  // Generate recommendations for a submission by ID (POST)
  app.post("/recommendations/:id", async (req, res, next) => {
    try {
      await generateRecommendationsController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Optional: generate recommendations using submissionID in body
  app.post("/recommendations", async (req, res, next) => {
    try {
      await generateRecommendationsController(req, res);
    } catch (error) {
      next(error);
    }
  });
};

export default RecommendationsRoutes;
