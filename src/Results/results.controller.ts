import { Request, Response } from "express";
import {
  createKCSEGradeService,
  getAllKCSEGradesService,
  getKCSEGradeByIdService,
  getKCSEGradeByLetterService,
  updateKCSEGradeService,
  deleteKCSEGradeService,
  filterKCSEGradesService,
} from "./results.service";

/* =============================
   CREATE KCSE GRADE
============================= */
export const createKCSEGradeController = async (
  req: Request,
  res: Response
) => {
  try {
    const { grade, points } = req.body;

    if (!grade || points === undefined) {
      return res.status(400).json({
        message: "Grade and points are required.",
      });
    }

    const created = await createKCSEGradeService({ grade, points });

    res.status(201).json({
      message: "KCSE grade created successfully",
      data: created,
    });
  } catch (error: any) {
    console.error("createKCSEGradeController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =============================
   GET ALL KCSE GRADES
============================= */
export const getAllKCSEGradesController = async (
  _req: Request,
  res: Response
) => {
  try {
    const grades = await getAllKCSEGradesService();
    res.status(200).json({ data: grades });
  } catch (error: any) {
    console.error("getAllKCSEGradesController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =============================
   GET KCSE GRADE BY ID
============================= */
export const getKCSEGradeByIdController = async (
  req: Request,
  res: Response
) => {
  try {
    const gradeID = Number(req.params.id);
    if (isNaN(gradeID)) {
      return res.status(400).json({ message: "Invalid grade ID" });
    }

    const grade = await getKCSEGradeByIdService(gradeID);
    if (!grade) {
      return res.status(404).json({ message: "KCSE grade not found" });
    }

    res.status(200).json({ data: grade });
  } catch (error: any) {
    console.error("getKCSEGradeByIdController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =============================
   GET KCSE GRADE BY LETTER
============================= */
export const getKCSEGradeByLetterController = async (
  req: Request,
  res: Response
) => {
  try {
    // Normalize param to string
    const gradeLetter = Array.isArray(req.params.grade)
      ? req.params.grade[0]
      : req.params.grade;

    if (!gradeLetter) {
      return res.status(400).json({ message: "Grade letter is required" });
    }

    const grade = await getKCSEGradeByLetterService(gradeLetter);
    if (!grade) {
      return res.status(404).json({ message: "KCSE grade not found" });
    }

    res.status(200).json({ data: grade });
  } catch (error: any) {
    console.error("getKCSEGradeByLetterController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =============================
   UPDATE KCSE GRADE
============================= */
export const updateKCSEGradeController = async (
  req: Request,
  res: Response
) => {
  try {
    const gradeID = Number(req.params.id);
    if (isNaN(gradeID)) {
      return res.status(400).json({ message: "Invalid grade ID" });
    }

    await updateKCSEGradeService(gradeID, req.body);

    res.status(200).json({
      message: "KCSE grade updated successfully",
    });
  } catch (error: any) {
    console.error("updateKCSEGradeController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =============================
   DELETE KCSE GRADE
============================= */
export const deleteKCSEGradeController = async (
  req: Request,
  res: Response
) => {
  try {
    const gradeID = Number(req.params.id);
    if (isNaN(gradeID)) {
      return res.status(400).json({ message: "Invalid grade ID" });
    }

    await deleteKCSEGradeService(gradeID);

    res.status(200).json({
      message: "KCSE grade deleted successfully",
    });
  } catch (error: any) {
    console.error("deleteKCSEGradeController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =============================
   FILTER KCSE GRADES
============================= */
export const filterKCSEGradesController = async (
  req: Request,
  res: Response
) => {
  try {
    // Normalize query parameters to string before converting to number
    const minPointsParam = Array.isArray(req.query.minPoints)
      ? req.query.minPoints[0]
      : req.query.minPoints;
    const maxPointsParam = Array.isArray(req.query.maxPoints)
      ? req.query.maxPoints[0]
      : req.query.maxPoints;

    const minPoints = minPointsParam ? Number(minPointsParam) : undefined;
    const maxPoints = maxPointsParam ? Number(maxPointsParam) : undefined;

    const filters = { minPoints, maxPoints };
    const grades = await filterKCSEGradesService(filters);

    res.status(200).json({ data: grades });
  } catch (error: any) {
    console.error("filterKCSEGradesController:", error);
    res.status(500).json({ error: error.message });
  }
};
