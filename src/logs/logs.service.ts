import { eq, desc } from "drizzle-orm";
import db from "../Drizzle/db";
import { SystemLogsTable, AdminUsersTable } from "../Drizzle/schema";

/* =============================
   CREATE LOG (Generic)
============================= */
export const createLogService = async ({
  adminID,
  action,
  module,
  description,
  ipAddress,
}: {
  adminID?: number; // optional because login might fail
  action: string;
  module: string;
  description?: string;
  ipAddress?: string;
}) => {
  try {
    const safeDescription = description?.trim() || "No description provided";

    const [created] = await db
      .insert(SystemLogsTable)
      .values({
        adminID,
        action,
        module,
        description: safeDescription,
        ipAddress,
      })
      .returning();

    return created;
  } catch (error: any) {
    console.error("createLogService error:", error);
    throw new Error("Failed to create log entry");
  }
};

/* =============================
   AUTHENTICATION LOGS
============================= */
export const logAdminLoginService = async ({
  adminID,
  ipAddress,
}: {
  adminID: number;
  ipAddress?: string;
}) => {
  return createLogService({
    adminID,
    action: "LOGIN",
    module: "AUTH",
    description: "Admin logged into the system",
    ipAddress,
  });
};

export const logAdminLogoutService = async ({
  adminID,
  ipAddress,
}: {
  adminID: number;
  ipAddress?: string;
}) => {
  return createLogService({
    adminID,
    action: "LOGOUT",
    module: "AUTH",
    description: "Admin logged out of the system",
    ipAddress,
  });
};

/* =============================
   PROGRAMME LOGS
============================= */
export const logCreateProgrammeService = async ({
  adminID,
  programmeName,
  ipAddress,
}: {
  adminID: number;
  programmeName: string;
  ipAddress?: string;
}) => {
  return createLogService({
    adminID,
    action: "CREATE",
    module: "PROGRAMME",
    description: `Created programme: ${programmeName || "Unnamed programme"}`,
    ipAddress,
  });
};

export const logUpdateProgrammeService = async ({
  adminID,
  programmeName,
  ipAddress,
}: {
  adminID: number;
  programmeName: string;
  ipAddress?: string;
}) => {
  return createLogService({
    adminID,
    action: "UPDATE",
    module: "PROGRAMME",
    description: `Updated programme: ${programmeName || "Unnamed programme"}`,
    ipAddress,
  });
};

export const logDeleteProgrammeService = async ({
  adminID,
  programmeName,
  ipAddress,
}: {
  adminID: number;
  programmeName: string;
  ipAddress?: string;
}) => {
  return createLogService({
    adminID,
    action: "DELETE",
    module: "PROGRAMME",
    description: `Deleted programme: ${programmeName || "Unnamed programme"}`,
    ipAddress,
  });
};

/* =============================
   SUBJECT LOGS
============================= */
export const logCreateSubjectService = async ({
  adminID,
  subjectName,
  ipAddress,
}: {
  adminID: number;
  subjectName: string;
  ipAddress?: string;
}) => {
  return createLogService({
    adminID,
    action: "CREATE",
    module: "SUBJECT",
    description: `Created subject: ${subjectName || "Unnamed subject"}`,
    ipAddress,
  });
};

export const logUpdateSubjectService = async ({
  adminID,
  subjectName,
  ipAddress,
}: {
  adminID: number;
  subjectName?: string;
  ipAddress?: string;
}) => {
  const safeSubjectName = subjectName?.trim() || "Unnamed subject";
  return createLogService({
    adminID,
    action: "UPDATE",
    module: "SUBJECT",
    description: `Updated subject: ${safeSubjectName}`,
    ipAddress,
  });
};

export const logDeleteSubjectService = async ({
  adminID,
  subjectName,
  ipAddress,
}: {
  adminID: number;
  subjectName?: string;
  ipAddress?: string;
}) => {
  const safeSubjectName = subjectName?.trim() || "Unnamed subject";
  return createLogService({
    adminID,
    action: "DELETE",
    module: "SUBJECT",
    description: `Deleted subject: ${safeSubjectName}`,
    ipAddress,
  });
};

/* =============================
   GET ALL LOGS (WITH ADMIN INFO)
============================= */
export const getAllLogsService = async () => {
  return db
    .select({
      logID: SystemLogsTable.logID,
      action: SystemLogsTable.action,
      module: SystemLogsTable.module,
      description: SystemLogsTable.description,
      ipAddress: SystemLogsTable.ipAddress,
      createdAt: SystemLogsTable.createdAt,
      adminID: AdminUsersTable.adminID,
      adminName: AdminUsersTable.fullName,
      adminEmail: AdminUsersTable.email,
    })
    .from(SystemLogsTable)
    .leftJoin(AdminUsersTable, eq(SystemLogsTable.adminID, AdminUsersTable.adminID))
    .orderBy(desc(SystemLogsTable.createdAt));
};

/* =============================
   GET LOG BY ID
============================= */
export const getLogByIdService = async (logID: number) => {
  const [log] = await db
    .select()
    .from(SystemLogsTable)
    .where(eq(SystemLogsTable.logID, logID));

  return log ?? null;
};

/* =============================
   DELETE OLD LOGS
============================= */
export const deleteLogService = async (logID: number) =>
  db.delete(SystemLogsTable).where(eq(SystemLogsTable.logID, logID));