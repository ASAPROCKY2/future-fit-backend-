import { Request, Response } from "express";
import {
  createProgrammeService,
  getAllProgrammesService,
  getProgrammeByIdService,
  getProgrammeByCodeService,
  updateProgrammeService,
  deleteProgrammeService,
  filterProgrammesService,
  getProgrammeWithRequirementsService,
} from "./programmes.service";

/* IMPORT LOG SERVICES */
import {
  logCreateProgrammeService,
  logUpdateProgrammeService,
  logDeleteProgrammeService,
} from "../logs/logs.service";

/* =====================================================
   SAFE LOG WRAPPER (Prevents logging from breaking API)
===================================================== */
const safeLog = async (logFn: () => Promise<any>) => {
  try {
    await logFn();
  } catch (err) {
    console.error("Programme logging failed:", err);
  }
};

/* =====================================================
   CREATE PROGRAMME
===================================================== */
export const createProgrammeController = async (
  req: any,
  res: Response
) => {
  try {
    const {
      programmeName,
      programmeCode,
      programmeLevel,
      minimumMeanPoints,
      clusterType,
      isActive,
      description,
      duration,
      careerOpportunities,
      entryRequirements,
      tuitionFee,
      modeOfStudy,
      highlights
    } = req.body;

    if (!programmeName || !programmeLevel || minimumMeanPoints === undefined) {
      return res.status(400).json({
        message:
          "Programme name, level and minimum mean points are required.",
      });
    }

    const created = await createProgrammeService({
      programmeName,
      programmeCode,
      programmeLevel,
      minimumMeanPoints,
      clusterType,
      isActive,
      description,
      duration,
      careerOpportunities,
      entryRequirements,
      tuitionFee,
      modeOfStudy,
      highlights
    });

    if (req.user?.adminID) {
      await safeLog(() =>
        logCreateProgrammeService({
          adminID: req.user.adminID,
          programmeName,
          ipAddress: req.ip,
        })
      );
    }

    res.status(201).json({
      message: "Programme created successfully",
      data: created,
    });
  } catch (error: any) {
    console.error("createProgrammeController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET ALL PROGRAMMES
===================================================== */
export const getAllProgrammesController = async (
  _req: Request,
  res: Response
) => {
  try {
    const programmes = await getAllProgrammesService();
    res.status(200).json({ data: programmes });
  } catch (error: any) {
    console.error("getAllProgrammesController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET PROGRAMME BY ID
===================================================== */
export const getProgrammeByIdController = async (
  req: Request,
  res: Response
) => {
  try {
    const programmeID = Number(req.params.id);
    if (isNaN(programmeID)) {
      return res.status(400).json({ message: "Invalid programme ID" });
    }

    const programme = await getProgrammeByIdService(programmeID);
    if (!programme) {
      return res.status(404).json({ message: "Programme not found" });
    }

    res.status(200).json({ data: programme });
  } catch (error: any) {
    console.error("getProgrammeByIdController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET PROGRAMME BY CODE
===================================================== */
export const getProgrammeByCodeController = async (
  req: Request,
  res: Response
) => {
  try {
    const programmeCode = Array.isArray(req.params.code)
      ? req.params.code[0]
      : req.params.code;

    if (!programmeCode) {
      return res.status(400).json({ message: "Programme code is required" });
    }

    const programme = await getProgrammeByCodeService(programmeCode);
    if (!programme) {
      return res.status(404).json({ message: "Programme not found" });
    }

    res.status(200).json({ data: programme });
  } catch (error: any) {
    console.error("getProgrammeByCodeController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   UPDATE PROGRAMME
===================================================== */
export const updateProgrammeController = async (
  req: any,
  res: Response
) => {
  try {
    const programmeID = Number(req.params.id);
    if (isNaN(programmeID)) {
      return res.status(400).json({ message: "Invalid programme ID" });
    }

    const existing = await getProgrammeByIdService(programmeID);
    if (!existing) {
      return res.status(404).json({ message: "Programme not found" });
    }

    await updateProgrammeService(programmeID, req.body);

    if (req.user?.adminID) {
      const oldName = existing.programmeName;
      const newName = req.body.programmeName || oldName;

      await safeLog(() =>
        logUpdateProgrammeService({
          adminID: req.user.adminID,
          programmeName: `${oldName} → ${newName}`,
          ipAddress: req.ip,
        })
      );
    }

    res.status(200).json({
      message: "Programme updated successfully",
    });
  } catch (error: any) {
    console.error("updateProgrammeController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   DELETE PROGRAMME
===================================================== */
export const deleteProgrammeController = async (
  req: any,
  res: Response
) => {
  try {
    const programmeID = Number(req.params.id);
    if (isNaN(programmeID)) {
      return res.status(400).json({ message: "Invalid programme ID" });
    }

    const existing = await getProgrammeByIdService(programmeID);
    if (!existing) {
      return res.status(404).json({ message: "Programme not found" });
    }

    await deleteProgrammeService(programmeID);

    if (req.user?.adminID) {
      await safeLog(() =>
        logDeleteProgrammeService({
          adminID: req.user.adminID,
          programmeName: existing.programmeName,
          ipAddress: req.ip,
        })
      );
    }

    res.status(200).json({
      message: "Programme deleted successfully",
    });
  } catch (error: any) {
    console.error("deleteProgrammeController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   FILTER PROGRAMMES (UPDATED SAFELY)
===================================================== */
export const filterProgrammesController = async (
  req: Request,
  res: Response
) => {
  try {
    const minPointsParam = Array.isArray(req.query.minPoints)
      ? req.query.minPoints[0]
      : req.query.minPoints;

    const maxPointsParam = Array.isArray(req.query.maxPoints)
      ? req.query.maxPoints[0]
      : req.query.maxPoints;

    const isActiveParam = Array.isArray(req.query.isActive)
      ? req.query.isActive[0]
      : req.query.isActive;

    const nameParam = Array.isArray(req.query.name)
      ? req.query.name[0]
      : req.query.name;

    const minPoints = minPointsParam ? Number(minPointsParam) : undefined;
    const maxPoints = maxPointsParam ? Number(maxPointsParam) : undefined;
    const isActive =
      isActiveParam !== undefined
        ? isActiveParam === "true"
        : undefined;

    const programmes = await filterProgrammesService({
      minPoints,
      maxPoints,
      isActive,
      name: nameParam ? String(nameParam) : undefined, // ✅ NEW SAFE ADDITION
    });

    res.status(200).json({ data: programmes });
  } catch (error: any) {
    console.error("filterProgrammesController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET PROGRAMME WITH REQUIREMENTS
===================================================== */
export const getProgrammeWithRequirementsController = async (
  req: Request,
  res: Response
) => {
  try {
    const programmeID = Number(req.params.id);
    if (isNaN(programmeID)) {
      return res.status(400).json({ message: "Invalid programme ID" });
    }

    const programme =
      await getProgrammeWithRequirementsService(programmeID);

    if (!programme || programme.length === 0) {
      return res.status(404).json({
        message: "Programme or requirements not found",
      });
    }

    res.status(200).json({ data: programme });
  } catch (error: any) {
    console.error(
      "getProgrammeWithRequirementsController:",
      error
    );
    res.status(500).json({ error: error.message });
  }
};