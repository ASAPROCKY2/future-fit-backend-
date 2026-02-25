import { Request, Response } from "express";
import {
  createStudentSubmissionWithGradesService,
  getStudentGradesBySubmissionService,
  getAllStudentSubjectGradesService,
  getStudentSubjectGradeByIdService,
  updateStudentSubjectGradeService,
  deleteStudentSubjectGradeService,
  filterStudentSubjectGradesService,
} from "./studentsubjectgrades.service";

/* =====================================================
   CREATE STUDENT SUBMISSION WITH GRADES (FIXED)
===================================================== */
export const createStudentSubmissionController = async (
  req: Request,
  res: Response
) => {
  try {
    // ✅ Match frontend payload structure
    const { subjectGrades } = req.body;

    if (
      !subjectGrades ||
      !Array.isArray(subjectGrades) ||
      subjectGrades.length === 0
    ) {
      return res.status(400).json({
        message: "subjectGrades array is required",
      });
    }

    // Call service using correct property name
    const result = await createStudentSubmissionWithGradesService({
      grades: subjectGrades,
    });

    // ✅ Return submissionID clearly at top level
    return res.status(201).json({
      submissionID: result.submission.submissionID,
      submission: result.submission,
      grades: result.grades,
    });
  } catch (error: any) {
    console.error("createStudentSubmissionController:", error);
    return res.status(500).json({
      error: error.message || "Internal Server Error",
    });
  }
};

/* =====================================================
   GET ALL STUDENT SUBJECT GRADES
===================================================== */
export const getAllStudentSubjectGradesController = async (
  _req: Request,
  res: Response
) => {
  try {
    const grades = await getAllStudentSubjectGradesService();
    return res.status(200).json({ data: grades });
  } catch (error: any) {
    console.error("getAllStudentSubjectGradesController:", error);
    return res.status(500).json({
      error: error.message || "Internal Server Error",
    });
  }
};

/* =====================================================
   GET STUDENT GRADES BY SUBMISSION
===================================================== */
export const getStudentGradesBySubmissionController = async (
  req: Request,
  res: Response
) => {
  try {
    const submissionID = Number(req.params.submissionID);

    if (isNaN(submissionID)) {
      return res.status(400).json({
        message: "Invalid submission ID",
      });
    }

    const grades = await getStudentGradesBySubmissionService(submissionID);

    return res.status(200).json({
      submissionID,
      grades,
    });
  } catch (error: any) {
    console.error("getStudentGradesBySubmissionController:", error);
    return res.status(500).json({
      error: error.message || "Internal Server Error",
    });
  }
};

/* =====================================================
   GET STUDENT SUBJECT GRADE BY ID
===================================================== */
export const getStudentSubjectGradeByIdController = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        message: "Invalid grade ID",
      });
    }

    const grade = await getStudentSubjectGradeByIdService(id);

    if (!grade) {
      return res.status(404).json({
        message: "Grade not found",
      });
    }

    return res.status(200).json({ data: grade });
  } catch (error: any) {
    console.error("getStudentSubjectGradeByIdController:", error);
    return res.status(500).json({
      error: error.message || "Internal Server Error",
    });
  }
};

/* =====================================================
   UPDATE STUDENT SUBJECT GRADE
===================================================== */
export const updateStudentSubjectGradeController = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        message: "Invalid grade ID",
      });
    }

    const updates = {
      submissionID: req.body.submissionID,
      subjectID: req.body.subjectID,
      grade: req.body.grade,
      gradePoints: req.body.gradePoints,
    };

    await updateStudentSubjectGradeService(id, updates);

    return res.status(200).json({
      message: "Grade updated successfully",
    });
  } catch (error: any) {
    console.error("updateStudentSubjectGradeController:", error);
    return res.status(500).json({
      error: error.message || "Internal Server Error",
    });
  }
};

/* =====================================================
   DELETE STUDENT SUBJECT GRADE
===================================================== */
export const deleteStudentSubjectGradeController = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        message: "Invalid grade ID",
      });
    }

    await deleteStudentSubjectGradeService(id);

    return res.status(200).json({
      message: "Grade deleted successfully",
    });
  } catch (error: any) {
    console.error("deleteStudentSubjectGradeController:", error);
    return res.status(500).json({
      error: error.message || "Internal Server Error",
    });
  }
};

/* =====================================================
   FILTER STUDENT SUBJECT GRADES
===================================================== */
export const filterStudentSubjectGradesController = async (
  req: Request,
  res: Response
) => {
  try {
    const filters = {
      submissionID: req.query.submissionID
        ? Number(req.query.submissionID)
        : undefined,
      subjectID: req.query.subjectID
        ? Number(req.query.subjectID)
        : undefined,
      minPoints: req.query.minPoints
        ? Number(req.query.minPoints)
        : undefined,
      maxPoints: req.query.maxPoints
        ? Number(req.query.maxPoints)
        : undefined,
    };

    const grades = await filterStudentSubjectGradesService(filters);

    return res.status(200).json({ data: grades });
  } catch (error: any) {
    console.error("filterStudentSubjectGradesController:", error);
    return res.status(500).json({
      error: error.message || "Internal Server Error",
    });
  }
};
