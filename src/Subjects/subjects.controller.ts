import { Response } from "express";
import { AuthRequest } from "../middleware/bearAuth";
import {
  createSubjectService,
  getAllSubjectsService,
  getSubjectByIdService,
  getSubjectByNameService,
  updateSubjectService,
  deleteSubjectService,
  filterSubjectsService,
  getProgrammeSubjectsService,
  addProgrammeSubjectRequirementService,
  updateProgrammeSubjectRequirementService,
  deleteProgrammeSubjectRequirementService,
} from "./subjects.service";

import {
  logCreateSubjectService,
  logUpdateSubjectService,
  logDeleteSubjectService,
  createLogService,
} from "../logs/logs.service";

/* =====================================================
   HELPER: Safe Logging (enhanced to show errors)
===================================================== */
const safeLog = async (
  logFn: () => Promise<any>,
  fallbackMessage?: string
) => {
  try {
    await logFn();
  } catch (err) {
    console.error(fallbackMessage || "Logging failed:", err);
  }
};

/* =====================================================
   CREATE SUBJECT
===================================================== */
export const createSubjectController = async (req: AuthRequest, res: Response) => {
  try {
    const { subjectName } = req.body;
    if (!subjectName) return res.status(400).json({ message: "Subject name is required." });

    const created = await createSubjectService({ subjectName });

    const adminID = req.user?.adminID ?? 0; // fallback to 0 if undefined
    await safeLog(() =>
      logCreateSubjectService({
        adminID,
        subjectName,
        ipAddress: req.ip || "unknown",
      }),
      `Failed to log creation of subject: ${subjectName}`
    );

    res.status(201).json({ message: "Subject created successfully", data: created });
  } catch (error: any) {
    console.error("createSubjectController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET ALL SUBJECTS
===================================================== */
export const getAllSubjectsController = async (_req: AuthRequest, res: Response) => {
  try {
    const subjects = await getAllSubjectsService();
    res.status(200).json({ data: subjects });
  } catch (error: any) {
    console.error("getAllSubjectsController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET SUBJECT BY ID
===================================================== */
export const getSubjectByIdController = async (req: AuthRequest, res: Response) => {
  try {
    const subjectID = Number(req.params.id);
    if (isNaN(subjectID)) return res.status(400).json({ message: "Invalid subject ID" });

    const subject = await getSubjectByIdService(subjectID);
    if (!subject) return res.status(404).json({ message: "Subject not found" });

    res.status(200).json({ data: subject });
  } catch (error: any) {
    console.error("getSubjectByIdController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET SUBJECT BY NAME
===================================================== */
export const getSubjectByNameController = async (req: AuthRequest, res: Response) => {
  try {
    let { name } = req.params;
    if (Array.isArray(name)) name = name[0];
    if (!name) return res.status(400).json({ message: "Subject name is required" });

    const subject = await getSubjectByNameService(name);
    if (!subject) return res.status(404).json({ message: "Subject not found" });

    res.status(200).json({ data: subject });
  } catch (error: any) {
    console.error("getSubjectByNameController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   UPDATE SUBJECT
===================================================== */
export const updateSubjectController = async (req: AuthRequest, res: Response) => {
  try {
    const subjectID = Number(req.params.id);
    if (isNaN(subjectID)) return res.status(400).json({ message: "Invalid subject ID" });

    const existingSubject = await getSubjectByIdService(subjectID);
    if (!existingSubject) return res.status(404).json({ message: "Subject not found" });

    await updateSubjectService(subjectID, req.body);

    const adminID = req.user?.adminID ?? 0;
    const updatedName = req.body.subjectName?.trim() || existingSubject.subjectName;

    await safeLog(() =>
      logUpdateSubjectService({ adminID, subjectName: updatedName, ipAddress: req.ip || "unknown" }),
      `Failed to log update for subject ID: ${subjectID}`
    );

    res.status(200).json({ message: "Subject updated successfully" });
  } catch (error: any) {
    console.error("updateSubjectController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   DELETE SUBJECT
===================================================== */
export const deleteSubjectController = async (req: AuthRequest, res: Response) => {
  try {
    const subjectID = Number(req.params.id);
    if (isNaN(subjectID)) return res.status(400).json({ message: "Invalid subject ID" });

    const subject = await getSubjectByIdService(subjectID);
    if (!subject) return res.status(404).json({ message: "Subject not found" });

    await deleteSubjectService(subjectID);

    const adminID = req.user?.adminID ?? 0;
    await safeLog(() =>
      logDeleteSubjectService({
        adminID,
        subjectName: subject.subjectName || `ID ${subjectID}`,
        ipAddress: req.ip || "unknown",
      }),
      `Failed to log deletion for subject ID: ${subjectID}`
    );

    res.status(200).json({ message: "Subject deleted successfully" });
  } catch (error: any) {
    console.error("deleteSubjectController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   FILTER SUBJECTS
===================================================== */
export const filterSubjectsController = async (req: AuthRequest, res: Response) => {
  try {
    const name =
      typeof req.query.name === "string"
        ? req.query.name
        : Array.isArray(req.query.name) && typeof req.query.name[0] === "string"
        ? req.query.name[0]
        : undefined;

    const subjects = await filterSubjectsService({ name });
    res.status(200).json({ data: subjects });
  } catch (error: any) {
    console.error("filterSubjectsController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET SUBJECTS REQUIRED FOR PROGRAMME
===================================================== */
export const getProgrammeSubjectsController = async (req: AuthRequest, res: Response) => {
  try {
    const programmeID = Number(req.params.programmeID);
    if (isNaN(programmeID)) return res.status(400).json({ message: "Invalid programme ID" });

    const subjects = await getProgrammeSubjectsService(programmeID);
    res.status(200).json({ data: subjects });
  } catch (error: any) {
    console.error("getProgrammeSubjectsController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   ADD SUBJECT TO PROGRAMME REQUIREMENTS
===================================================== */
export const addProgrammeSubjectRequirementController = async (req: AuthRequest, res: Response) => {
  try {
    const { programmeID, subjectID, minimumPoints, isMandatory } = req.body;
    if (!programmeID || !subjectID || minimumPoints === undefined)
      return res.status(400).json({
        message: "programmeID, subjectID and minimumPoints are required to add requirement",
      });

    const created = await addProgrammeSubjectRequirementService({ programmeID, subjectID, minimumPoints, isMandatory });

    const adminID = req.user?.adminID ?? 0;
    const subject = await getSubjectByIdService(subjectID);

    await safeLog(() =>
      createLogService({
        adminID,
        module: "SUBJECTS",
        action: "ADD_REQUIREMENT",
        description: `Added requirement - Programme: ${programmeID}, Subject: ${subject?.subjectName || subjectID}`,
        ipAddress: req.ip || "unknown",
      }),
      `Failed to log adding requirement for subject ID: ${subjectID}`
    );

    res.status(201).json({ message: "Programme subject requirement added successfully", data: created });
  } catch (error: any) {
    console.error("addProgrammeSubjectRequirementController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   UPDATE SUBJECT REQUIREMENT
===================================================== */
export const updateProgrammeSubjectRequirementController = async (req: AuthRequest, res: Response) => {
  try {
    const requirementID = Number(req.params.requirementID);
    if (isNaN(requirementID)) return res.status(400).json({ message: "Invalid requirement ID" });

    await updateProgrammeSubjectRequirementService(requirementID, req.body);

    const adminID = req.user?.adminID ?? 0;
    await safeLog(() =>
      createLogService({
        adminID,
        module: "SUBJECTS",
        action: "UPDATE_REQUIREMENT",
        description: `Updated programme requirement ID: ${requirementID}`,
        ipAddress: req.ip || "unknown",
      }),
      `Failed to log updating requirement ID: ${requirementID}`
    );

    res.status(200).json({ message: "Programme subject requirement updated successfully" });
  } catch (error: any) {
    console.error("updateProgrammeSubjectRequirementController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   DELETE SUBJECT REQUIREMENT
===================================================== */
export const deleteProgrammeSubjectRequirementController = async (req: AuthRequest, res: Response) => {
  try {
    const requirementID = Number(req.params.requirementID);
    if (isNaN(requirementID)) return res.status(400).json({ message: "Invalid requirement ID" });

    await deleteProgrammeSubjectRequirementService(requirementID);

    const adminID = req.user?.adminID ?? 0;
    await safeLog(() =>
      createLogService({
        adminID,
        module: "SUBJECTS",
        action: "DELETE_REQUIREMENT",
        description: `Deleted programme requirement ID: ${requirementID}`,
        ipAddress: req.ip || "unknown",
      }),
      `Failed to log deleting requirement ID: ${requirementID}`
    );

    res.status(200).json({ message: "Programme subject requirement deleted successfully" });
  } catch (error: any) {
    console.error("deleteProgrammeSubjectRequirementController:", error);
    res.status(500).json({ error: error.message });
  }
};