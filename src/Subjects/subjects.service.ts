import { eq, type SQL, and } from "drizzle-orm";
import db from "../Drizzle/db";
import {
  SubjectsTable,
  ProgrammeSubjectRequirementsTable,
} from "../Drizzle/schema";

/* =============================
   CREATE SUBJECT
============================= */
export const createSubjectService = async ({
  subjectName,
}: {
  subjectName: string;
}) => {
  const [created] = await db
    .insert(SubjectsTable)
    .values({ subjectName })
    .returning();

  return created;
};

/* =============================
   GET ALL SUBJECTS
============================= */
export const getAllSubjectsService = async () => {
  return db.select().from(SubjectsTable);
};

/* =============================
   GET SUBJECT BY ID
============================= */
export const getSubjectByIdService = async (subjectID: number) => {
  const [subject] = await db
    .select()
    .from(SubjectsTable)
    .where(eq(SubjectsTable.subjectID, subjectID));

  return subject ?? null;
};

/* =============================
   GET SUBJECT BY NAME
============================= */
export const getSubjectByNameService = async (subjectName: string) => {
  const [subject] = await db
    .select()
    .from(SubjectsTable)
    .where(eq(SubjectsTable.subjectName, subjectName));

  return subject ?? null;
};

/* =============================
   UPDATE SUBJECT
============================= */
export const updateSubjectService = async (
  subjectID: number,
  updates: { subjectName?: string }
) =>
  db
    .update(SubjectsTable)
    .set(updates)
    .where(eq(SubjectsTable.subjectID, subjectID));

/* =============================
   DELETE SUBJECT
============================= */
export const deleteSubjectService = async (subjectID: number) =>
  db.delete(SubjectsTable).where(eq(SubjectsTable.subjectID, subjectID));

/* =============================
   FILTER SUBJECTS
============================= */
export const filterSubjectsService = async (filters: {
  name?: string;
}) => {
  const conditions: SQL[] = [];

  if (filters.name) {
    conditions.push(eq(SubjectsTable.subjectName, filters.name));
  }

  return db
    .select()
    .from(SubjectsTable)
    .where(conditions.length ? and(...conditions) : undefined);
};

/* =============================
   GET SUBJECTS REQUIRED FOR PROGRAMME
============================= */
export const getProgrammeSubjectsService = async (
  programmeID: number
) => {
  return db
    .select({
      requirementID: ProgrammeSubjectRequirementsTable.requirementID,
      subjectID: ProgrammeSubjectRequirementsTable.subjectID,
      subjectName: SubjectsTable.subjectName,
      minimumPoints: ProgrammeSubjectRequirementsTable.minimumPoints,
      isMandatory: ProgrammeSubjectRequirementsTable.isMandatory,
    })
    .from(ProgrammeSubjectRequirementsTable)
    .leftJoin(
      SubjectsTable,
      eq(
        ProgrammeSubjectRequirementsTable.subjectID,
        SubjectsTable.subjectID
      )
    )
    .where(eq(ProgrammeSubjectRequirementsTable.programmeID, programmeID));
};

/* =============================
   ADD SUBJECT TO PROGRAMME REQUIREMENTS
============================= */
export const addProgrammeSubjectRequirementService = async ({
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
   UPDATE SUBJECT REQUIREMENT
============================= */
export const updateProgrammeSubjectRequirementService = async (
  requirementID: number,
  updates: { minimumPoints?: number; isMandatory?: boolean }
) =>
  db
    .update(ProgrammeSubjectRequirementsTable)
    .set(updates)
    .where(eq(ProgrammeSubjectRequirementsTable.requirementID, requirementID));

/* =============================
   DELETE SUBJECT REQUIREMENT
============================= */
export const deleteProgrammeSubjectRequirementService = async (
  requirementID: number
) =>
  db
    .delete(ProgrammeSubjectRequirementsTable)
    .where(eq(ProgrammeSubjectRequirementsTable.requirementID, requirementID));
