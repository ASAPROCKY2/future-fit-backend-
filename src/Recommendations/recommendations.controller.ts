import { Request, Response } from "express";
import {
  createRecommendationService,
  getRecommendationByIdService,
  updateRecommendationService,
  deleteRecommendationService,
  filterRecommendationsService,
  getRecommendationsWithProgrammesService,
} from "./recommendations.service";

/* =============================
   CREATE RECOMMENDATION
============================= */
export const createRecommendationController = async (
  req: Request,
  res: Response
) => {
  try {
    const { submissionID, programmeID, matchScore, qualified } = req.body;

    if (!submissionID || !programmeID || matchScore === undefined) {
      return res.status(400).json({
        message: "submissionID, programmeID, and matchScore are required.",
      });
    }

    const created = await createRecommendationService({
      submissionID: Number(submissionID),
      programmeID: Number(programmeID),
      matchScore: Number(matchScore),
      qualified: qualified ?? true,
    });

    res.status(201).json({
      message: "Recommendation created successfully",
      data: created,
    });
  } catch (error: any) {
    console.error("createRecommendationController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =============================
   GET ALL RECOMMENDATIONS WITH PROGRAMME NAMES
============================= */
export const getAllRecommendationsController = async (
  _req: Request,
  res: Response
) => {
  try {
    const recommendations = await getRecommendationsWithProgrammesService();
    res.status(200).json({ data: recommendations });
  } catch (error: any) {
    console.error("getAllRecommendationsController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =============================
   GET RECOMMENDATION BY ID
============================= */
export const getRecommendationByIdController = async (
  req: Request,
  res: Response
) => {
  try {
    const recommendationID = Number(req.params.id);

    if (isNaN(recommendationID)) {
      return res.status(400).json({ message: "Invalid recommendation ID" });
    }

    const recommendation = await getRecommendationByIdService(recommendationID);

    if (!recommendation) {
      return res.status(404).json({ message: "Recommendation not found" });
    }

    res.status(200).json({ data: recommendation });
  } catch (error: any) {
    console.error("getRecommendationByIdController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =============================
   UPDATE RECOMMENDATION
============================= */
export const updateRecommendationController = async (
  req: Request,
  res: Response
) => {
  try {
    const recommendationID = Number(req.params.id);

    if (isNaN(recommendationID)) {
      return res.status(400).json({ message: "Invalid recommendation ID" });
    }

    await updateRecommendationService(recommendationID, req.body);

    res.status(200).json({
      message: "Recommendation updated successfully",
    });
  } catch (error: any) {
    console.error("updateRecommendationController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =============================
   DELETE RECOMMENDATION
============================= */
export const deleteRecommendationController = async (
  req: Request,
  res: Response
) => {
  try {
    const recommendationID = Number(req.params.id);

    if (isNaN(recommendationID)) {
      return res.status(400).json({ message: "Invalid recommendation ID" });
    }

    await deleteRecommendationService(recommendationID);

    res.status(200).json({
      message: "Recommendation deleted successfully",
    });
  } catch (error: any) {
    console.error("deleteRecommendationController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =============================
   FILTER RECOMMENDATIONS WITH PROGRAMME NAMES
============================= */
export const filterRecommendationsController = async (
  req: Request,
  res: Response
) => {
  try {
    const submissionParam = Array.isArray(req.query.submissionID)
      ? req.query.submissionID[0]
      : req.query.submissionID;

    const programmeParam = Array.isArray(req.query.programmeID)
      ? req.query.programmeID[0]
      : req.query.programmeID;

    const minScoreParam = Array.isArray(req.query.minScore)
      ? req.query.minScore[0]
      : req.query.minScore;

    const maxScoreParam = Array.isArray(req.query.maxScore)
      ? req.query.maxScore[0]
      : req.query.maxScore;

    const qualifiedParam = Array.isArray(req.query.qualified)
      ? req.query.qualified[0]
      : req.query.qualified;

    const filters = {
      submissionID: submissionParam ? Number(submissionParam) : undefined,
      programmeID: programmeParam ? Number(programmeParam) : undefined,
      minScore: minScoreParam ? Number(minScoreParam) : undefined,
      maxScore: maxScoreParam ? Number(maxScoreParam) : undefined,
      qualified:
        qualifiedParam !== undefined
          ? Boolean(qualifiedParam === "true")
          : undefined,
    };

    const recommendations = await filterRecommendationsService(filters);

    res.status(200).json({ data: recommendations });
  } catch (error: any) {
    console.error("filterRecommendationsController:", error);
    res.status(500).json({ error: error.message });
  }
};
