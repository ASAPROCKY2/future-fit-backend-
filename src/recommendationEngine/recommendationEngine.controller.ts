import { Request, Response } from "express";
import { generateRecommendationsForSubmission } from "./recommendationEngine.service";

/* =============================
   GENERATE RECOMMENDATIONS FOR A SUBMISSION
============================= */
export const generateRecommendationsController = async (
  req: Request,
  res: Response
) => {
  try {
    const submissionIDParam = req.params.id || req.body.submissionID;
    const submissionID = Number(submissionIDParam);

    if (isNaN(submissionID)) {
      return res.status(400).json({ message: "Invalid submission ID" });
    }

    // Call the engine
    const recommendations = await generateRecommendationsForSubmission(
      submissionID
    );

    res.status(200).json({
      message: "Recommendations generated successfully",
      data: recommendations,
    });
  } catch (error: any) {
    console.error("generateRecommendationsController:", error);
    res.status(500).json({ error: error.message });
  }
};
