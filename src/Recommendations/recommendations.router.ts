import { Express } from "express";
import {
  createRecommendationController,
  getAllRecommendationsController,
  getRecommendationByIdController,
  updateRecommendationController,
  deleteRecommendationController,
  filterRecommendationsController,
} from "./recommendations.controller";

const RecommendationsRoutes = (app: Express) => {
  /* =============================
     CREATE & LIST
  ============================= */
  app.post("/recommendation", async (req, res, next) => {
    try {
      await createRecommendationController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.get("/recommendation", async (req, res, next) => {
    try {
      await getAllRecommendationsController(req, res);
    } catch (error) {
      next(error);
    }
  });

  /* =============================
     STATIC / FILTER ROUTES
  ============================= */
  app.get("/recommendation/filter", async (req, res, next) => {
    try {
      await filterRecommendationsController(req, res);
    } catch (error) {
      next(error);
    }
  });

  /* =============================
     DYNAMIC ID ROUTES (LAST)
  ============================= */
  app.get("/recommendation/:id", async (req, res, next) => {
    try {
      await getRecommendationByIdController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.put("/recommendation/:id", async (req, res, next) => {
    try {
      await updateRecommendationController(req, res);
    } catch (error) {
      next(error);
    }
  });

  app.delete("/recommendation/:id", async (req, res, next) => {
    try {
      await deleteRecommendationController(req, res);
    } catch (error) {
      next(error);
    }
  });
};

export default RecommendationsRoutes;
