import { Request, Response } from "express";
import {
  createLogService,
  logAdminLoginService,
  logAdminLogoutService,
  logCreateProgrammeService,
  logUpdateProgrammeService,
  logDeleteProgrammeService,
  logCreateSubjectService,
  logUpdateSubjectService,
  logDeleteSubjectService,
  getAllLogsService,
  getLogByIdService,
  deleteLogService,
} from "./logs.service";

/* =============================
   CREATE GENERIC LOG
============================= */
export const createLogController = async (req: Request, res: Response) => {
  try {
    const { adminID, action, module, description } = req.body;

    if (!action || !module) {
      return res.status(400).json({
        message: "action and module are required.",
      });
    }

    const ipAddress = req.ip;

    const created = await createLogService({
      adminID,
      action,
      module,
      description,
      ipAddress,
    });

    res.status(201).json({
      message: "Log created successfully",
      data: created,
    });
  } catch (error: any) {
    console.error("createLogController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =============================
   GET ALL LOGS
============================= */
export const getAllLogsController = async (
  _req: Request,
  res: Response
) => {
  try {
    const logs = await getAllLogsService();

    res.status(200).json({
      data: logs,
    });
  } catch (error: any) {
    console.error("getAllLogsController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =============================
   GET LOG BY ID
============================= */
export const getLogByIdController = async (
  req: Request,
  res: Response
) => {
  try {
    const logID = Number(req.params.id);

    if (isNaN(logID)) {
      return res.status(400).json({ message: "Invalid log ID" });
    }

    const log = await getLogByIdService(logID);

    if (!log) {
      return res.status(404).json({ message: "Log not found" });
    }

    res.status(200).json({ data: log });
  } catch (error: any) {
    console.error("getLogByIdController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =============================
   DELETE LOG (Optional)
============================= */
export const deleteLogController = async (
  req: Request,
  res: Response
) => {
  try {
    const logID = Number(req.params.id);

    if (isNaN(logID)) {
      return res.status(400).json({ message: "Invalid log ID" });
    }

    await deleteLogService(logID);

    res.status(200).json({
      message: "Log deleted successfully",
    });
  } catch (error: any) {
    console.error("deleteLogController:", error);
    res.status(500).json({ error: error.message });
  }
};