import { Request, Response } from "express";
import {
  createStudentSubmissionWithGradesService,
  getAllStudentSubmissionsService,
  getStudentSubmissionByIdService,
  deleteStudentSubmissionService,
  filterStudentSubmissionsService,
} from "./submission.service";

/* =============================
   CREATE STUDENT SUBMISSION
   Accepts meanGrade + array of subject grades
============================= */
export const createStudentSubmissionController = async (
  req: Request,
  res: Response
) => {
  try {
    const { meanGrade, subjectGrades } = req.body;

    if (!meanGrade || !Array.isArray(subjectGrades) || subjectGrades.length === 0) {
      return res.status(400).json({
        message: "meanGrade and subjectGrades array are required.",
      });
    }

    // Each item in subjectGrades must have subjectID and grade
    for (const sg of subjectGrades) {
      if (typeof sg.subjectID !== "number" || typeof sg.grade !== "string") {
        return res.status(400).json({
          message: "Each subjectGrade must have subjectID (number) and grade (string).",
        });
      }
    }

    const created = await createStudentSubmissionWithGradesService({
      meanGrade,
      subjectGrades,
    });

    res.status(201).json({
      message: "Student submission created successfully",
      data: created,
    });
  } catch (error: any) {
    console.error("createStudentSubmissionController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =============================
   GET ALL SUBMISSIONS
============================= */
export const getAllStudentSubmissionsController = async (
  _req: Request,
  res: Response
) => {
  try {
    const submissions = await getAllStudentSubmissionsService();

    res.status(200).json({
      data: submissions,
    });
  } catch (error: any) {
    console.error("getAllStudentSubmissionsController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =============================
   GET SUBMISSION BY ID
============================= */
export const getStudentSubmissionByIdController = async (
  req: Request,
  res: Response
) => {
  try {
    const submissionID = Number(req.params.id);

    if (isNaN(submissionID)) {
      return res.status(400).json({ message: "Invalid submission ID" });
    }

    const submission = await getStudentSubmissionByIdService(submissionID);

    if (!submission) {
      return res.status(404).json({
        message: "Student submission not found",
      });
    }

    res.status(200).json({
      data: submission,
    });
  } catch (error: any) {
    console.error("getStudentSubmissionByIdController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =============================
   DELETE SUBMISSION
============================= */
export const deleteStudentSubmissionController = async (
  req: Request,
  res: Response
) => {
  try {
    const submissionID = Number(req.params.id);

    if (isNaN(submissionID)) {
      return res.status(400).json({ message: "Invalid submission ID" });
    }

    await deleteStudentSubmissionService(submissionID);

    res.status(200).json({
      message: "Student submission deleted successfully",
    });
  } catch (error: any) {
    console.error("deleteStudentSubmissionController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =============================
   FILTER SUBMISSIONS
============================= */
export const filterStudentSubmissionsController = async (
  req: Request,
  res: Response
) => {
  try {
    const minParam = Array.isArray(req.query.minMeanPoints)
      ? req.query.minMeanPoints[0]
      : req.query.minMeanPoints;

    const maxParam = Array.isArray(req.query.maxMeanPoints)
      ? req.query.maxMeanPoints[0]
      : req.query.maxMeanPoints;

    const minMeanPoints = minParam ? Number(minParam) : undefined;
    const maxMeanPoints = maxParam ? Number(maxParam) : undefined;

    const submissions = await filterStudentSubmissionsService({
      minMeanPoints,
      maxMeanPoints,
    });

    res.status(200).json({
      data: submissions,
    });
  } catch (error: any) {
    console.error("filterStudentSubmissionsController:", error);
    res.status(500).json({ error: error.message });
  }
};
