import { eq, and, type SQL, gte, lte, desc } from "drizzle-orm";
import db from "../Drizzle/db";
import { ProgrammeSubjectRequirementsTable } from "../Drizzle/schema";

/* =============================
   CREATE PROGRAMME SUBJECT REQUIREMENT
============================= */
export const createProgrammeSubjectRequirementService = async ({
  programmeID,
  subjectID,
  minimumPoints,
  isMandatory = true,
}: {
  programmeID: number;
  subjectID: number;
  minimumPoints: number;
  isMandatory?: boolean;
}) => {
  const [created] = await db
    .insert(ProgrammeSubjectRequirementsTable)
    .values({
      programmeID,
      subjectID,
      minimumPoints,
      isMandatory,
    })
    .returning();

  return created;
};

/* =============================
   GET ALL PROGRAMME SUBJECT REQUIREMENTS
============================= */
export const getAllProgrammeSubjectRequirementsService = async () => {
  return db
    .select()
    .from(ProgrammeSubjectRequirementsTable)
    .orderBy(desc(ProgrammeSubjectRequirementsTable.minimumPoints)); // highest required points first
};

/* =============================
   GET REQUIREMENT BY ID
============================= */
export const getProgrammeSubjectRequirementByIdService = async (
  requirementID: number
) => {
  const [requirement] = await db
    .select()
    .from(ProgrammeSubjectRequirementsTable)
    .where(eq(ProgrammeSubjectRequirementsTable.requirementID, requirementID));

  return requirement ?? null;
};

/* =============================
   UPDATE PROGRAMME SUBJECT REQUIREMENT
============================= */
export const updateProgrammeSubjectRequirementService = async (
  requirementID: number,
  updates: {
    programmeID?: number;
    subjectID?: number;
    minimumPoints?: number;
    isMandatory?: boolean;
  }
) => {
  return db
    .update(ProgrammeSubjectRequirementsTable)
    .set(updates)
    .where(eq(ProgrammeSubjectRequirementsTable.requirementID, requirementID));
};

/* =============================
   DELETE PROGRAMME SUBJECT REQUIREMENT
============================= */
export const deleteProgrammeSubjectRequirementService = async (
  requirementID: number
) => {
  return db
    .delete(ProgrammeSubjectRequirementsTable)
    .where(eq(ProgrammeSubjectRequirementsTable.requirementID, requirementID));
};

/* =============================
   FILTER PROGRAMME SUBJECT REQUIREMENTS
============================= */
export const filterProgrammeSubjectRequirementsService = async (filters: {
  programmeID?: number;
  subjectID?: number;
  minPoints?: number;
  maxPoints?: number;
  isMandatory?: boolean;
}) => {
  const conditions: SQL[] = [];

  if (filters.programmeID !== undefined) {
    conditions.push(
      eq(ProgrammeSubjectRequirementsTable.programmeID, filters.programmeID)
    );
  }

  if (filters.subjectID !== undefined) {
    conditions.push(
      eq(ProgrammeSubjectRequirementsTable.subjectID, filters.subjectID)
    );
  }

  if (filters.minPoints !== undefined) {
    conditions.push(
      gte(ProgrammeSubjectRequirementsTable.minimumPoints, filters.minPoints)
    );
  }

  if (filters.maxPoints !== undefined) {
    conditions.push(
      lte(ProgrammeSubjectRequirementsTable.minimumPoints, filters.maxPoints)
    );
  }

  if (filters.isMandatory !== undefined) {
    conditions.push(
      eq(ProgrammeSubjectRequirementsTable.isMandatory, filters.isMandatory)
    );
  }

  return db
    .select()
    .from(ProgrammeSubjectRequirementsTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(ProgrammeSubjectRequirementsTable.minimumPoints)); // highest points first
};
