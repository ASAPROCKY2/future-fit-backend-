import { Request, Response } from "express";
import {
  createProgrammeSubjectRequirementService,
  getAllProgrammeSubjectRequirementsService,
  getProgrammeSubjectRequirementByIdService,
  updateProgrammeSubjectRequirementService,
  deleteProgrammeSubjectRequirementService,
  filterProgrammeSubjectRequirementsService,
} from "./ProgrammeSubject.service";

/* =============================
   CREATE PROGRAMME SUBJECT REQUIREMENT
============================= */
export const createProgrammeSubjectRequirementController = async (
  req: Request,
  res: Response
) => {
  try {
    const { programmeID, subjectID, minimumPoints, isMandatory } = req.body;

    if (!programmeID || !subjectID || minimumPoints === undefined) {
      return res.status(400).json({
        message: "programmeID, subjectID, and minimumPoints are required.",
      });
    }

    const created = await createProgrammeSubjectRequirementService({
      programmeID: Number(programmeID),
      subjectID: Number(subjectID),
      minimumPoints: Number(minimumPoints),
      isMandatory: isMandatory ?? true,
    });

    res.status(201).json({
      message: "Programme subject requirement created successfully",
      data: created,
    });
  } catch (error: any) {
    console.error("createProgrammeSubjectRequirementController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =============================
   GET ALL REQUIREMENTS
============================= */
export const getAllProgrammeSubjectRequirementsController = async (
  _req: Request,
  res: Response
) => {
  try {
    const requirements = await getAllProgrammeSubjectRequirementsService();
    res.status(200).json({ data: requirements });
  } catch (error: any) {
    console.error("getAllProgrammeSubjectRequirementsController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =============================
   GET REQUIREMENT BY ID
============================= */
export const getProgrammeSubjectRequirementByIdController = async (
  req: Request,
  res: Response
) => {
  try {
    const requirementID = Number(req.params.id);
    if (isNaN(requirementID)) {
      return res.status(400).json({ message: "Invalid requirement ID" });
    }

    const requirement = await getProgrammeSubjectRequirementByIdService(
      requirementID
    );
    if (!requirement) {
      return res
        .status(404)
        .json({ message: "Programme subject requirement not found" });
    }

    res.status(200).json({ data: requirement });
  } catch (error: any) {
    console.error("getProgrammeSubjectRequirementByIdController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =============================
   UPDATE REQUIREMENT
============================= */
export const updateProgrammeSubjectRequirementController = async (
  req: Request,
  res: Response
) => {
  try {
    const requirementID = Number(req.params.id);
    if (isNaN(requirementID)) {
      return res.status(400).json({ message: "Invalid requirement ID" });
    }

    await updateProgrammeSubjectRequirementService(requirementID, req.body);

    res.status(200).json({
      message: "Programme subject requirement updated successfully",
    });
  } catch (error: any) {
    console.error("updateProgrammeSubjectRequirementController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =============================
   DELETE REQUIREMENT
============================= */
export const deleteProgrammeSubjectRequirementController = async (
  req: Request,
  res: Response
) => {
  try {
    const requirementID = Number(req.params.id);
    if (isNaN(requirementID)) {
      return res.status(400).json({ message: "Invalid requirement ID" });
    }

    await deleteProgrammeSubjectRequirementService(requirementID);

    res.status(200).json({
      message: "Programme subject requirement deleted successfully",
    });
  } catch (error: any) {
    console.error("deleteProgrammeSubjectRequirementController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =============================
   FILTER REQUIREMENTS
============================= */
export const filterProgrammeSubjectRequirementsController = async (
  req: Request,
  res: Response
) => {
  try {
    const programmeParam = Array.isArray(req.query.programmeID)
      ? req.query.programmeID[0]
      : req.query.programmeID;

    const subjectParam = Array.isArray(req.query.subjectID)
      ? req.query.subjectID[0]
      : req.query.subjectID;

    const minPointsParam = Array.isArray(req.query.minPoints)
      ? req.query.minPoints[0]
      : req.query.minPoints;

    const maxPointsParam = Array.isArray(req.query.maxPoints)
      ? req.query.maxPoints[0]
      : req.query.maxPoints;

    const isMandatoryParam = Array.isArray(req.query.isMandatory)
      ? req.query.isMandatory[0]
      : req.query.isMandatory;

    const filters = {
      programmeID: programmeParam ? Number(programmeParam) : undefined,
      subjectID: subjectParam ? Number(subjectParam) : undefined,
      minPoints: minPointsParam ? Number(minPointsParam) : undefined,
      maxPoints: maxPointsParam ? Number(maxPointsParam) : undefined,
      isMandatory:
        isMandatoryParam !== undefined
          ? Boolean(isMandatoryParam === "true")
          : undefined,
    };

    const requirements = await filterProgrammeSubjectRequirementsService(filters);

    res.status(200).json({ data: requirements });
  } catch (error: any) {
    console.error("filterProgrammeSubjectRequirementsController:", error);
    res.status(500).json({ error: error.message });
  }
};
