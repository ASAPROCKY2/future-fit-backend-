import { eq, and, type SQL, desc, gte, lte, ilike } from "drizzle-orm";
import db from "../Drizzle/db";
import {
  ProgrammesTable,
  ProgrammeSubjectRequirementsTable,
} from "../Drizzle/schema";

/* =============================
   CREATE PROGRAMME
============================= */
export const createProgrammeService = async ({
  programmeName,
  programmeCode,
  programmeLevel,
  minimumMeanPoints,
  clusterType,
  isActive = true,
  description,
  duration,
  careerOpportunities,
  entryRequirements,
  tuitionFee,
  modeOfStudy,
  highlights
}: {
  programmeName: string;
  programmeCode?: string;
  programmeLevel: string;
  minimumMeanPoints: number;
  clusterType?: string;
  isActive?: boolean;
  description?: string;
  duration?: string;
  careerOpportunities?: string;
  entryRequirements?: string;
  tuitionFee?: number;
  modeOfStudy?: string;
  highlights?: string;
}) => {
  const [created] = await db
    .insert(ProgrammesTable)
    .values({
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
    })
    .returning();

  return created;
};

/* =============================
   GET ALL PROGRAMMES
============================= */
export const getAllProgrammesService = async () => {
  return db
    .select()
    .from(ProgrammesTable)
    .orderBy(desc(ProgrammesTable.createdAt));
};

/* =============================
   GET PROGRAMME BY ID
============================= */
export const getProgrammeByIdService = async (programmeID: number) => {
  const [programme] = await db
    .select()
    .from(ProgrammesTable)
    .where(eq(ProgrammesTable.programmeID, programmeID));

  return programme ?? null;
};

/* =============================
   GET PROGRAMME BY CODE
============================= */
export const getProgrammeByCodeService = async (programmeCode: string) => {
  const [programme] = await db
    .select()
    .from(ProgrammesTable)
    .where(eq(ProgrammesTable.programmeCode, programmeCode));

  return programme ?? null;
};

/* =============================
   UPDATE PROGRAMME
============================= */
export const updateProgrammeService = async (
  programmeID: number,
  updates: {
    programmeName?: string;
    programmeCode?: string;
    programmeLevel?: string;
    minimumMeanPoints?: number;
    clusterType?: string;
    isActive?: boolean;
    description?: string;
    duration?: string;
    careerOpportunities?: string;
    entryRequirements?: string;
    tuitionFee?: number;
    modeOfStudy?: string;
    highlights?: string;
  }
) => {
  return db
    .update(ProgrammesTable)
    .set(updates)
    .where(eq(ProgrammesTable.programmeID, programmeID));
};

/* =============================
   DELETE PROGRAMME
============================= */
export const deleteProgrammeService = async (programmeID: number) => {
  return db
    .delete(ProgrammesTable)
    .where(eq(ProgrammesTable.programmeID, programmeID));
};

/* =============================
   FILTER PROGRAMMES
============================= */
export const filterProgrammesService = async (filters: {
  minPoints?: number;
  maxPoints?: number;
  isActive?: boolean;
  name?: string; // ✅ NEW SAFE OPTIONAL FIELD
}) => {
  const conditions: SQL[] = [];

  if (filters.minPoints !== undefined) {
    conditions.push(
      gte(ProgrammesTable.minimumMeanPoints, filters.minPoints)
    );
  }

  if (filters.maxPoints !== undefined) {
    conditions.push(
      lte(ProgrammesTable.minimumMeanPoints, filters.maxPoints)
    );
  }

  if (filters.isActive !== undefined) {
    conditions.push(eq(ProgrammesTable.isActive, filters.isActive));
  }

  // ✅ NEW: Name search (case-insensitive, partial match)
  if (filters.name && filters.name.trim() !== "") {
    conditions.push(
      ilike(ProgrammesTable.programmeName, `%${filters.name.trim()}%`)
    );
  }

  return db
    .select()
    .from(ProgrammesTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(ProgrammesTable.createdAt));
};

/* =============================
   GET PROGRAMME WITH SUBJECT REQUIREMENTS
============================= */
export const getProgrammeWithRequirementsService = async (
  programmeID: number
) => {
  return db
    .select({
      programmeID: ProgrammesTable.programmeID,
      programmeName: ProgrammesTable.programmeName,
      programmeCode: ProgrammesTable.programmeCode,
      programmeLevel: ProgrammesTable.programmeLevel,
      minimumMeanPoints: ProgrammesTable.minimumMeanPoints,
      clusterType: ProgrammesTable.clusterType,
      isActive: ProgrammesTable.isActive,
      description: ProgrammesTable.description,
      duration: ProgrammesTable.duration,
      careerOpportunities: ProgrammesTable.careerOpportunities,
      entryRequirements: ProgrammesTable.entryRequirements,
      tuitionFee: ProgrammesTable.tuitionFee,
      modeOfStudy: ProgrammesTable.modeOfStudy,
      highlights: ProgrammesTable.highlights,
      requirementID: ProgrammeSubjectRequirementsTable.requirementID,
      subjectID: ProgrammeSubjectRequirementsTable.subjectID,
      minimumPoints: ProgrammeSubjectRequirementsTable.minimumPoints,
      isMandatory: ProgrammeSubjectRequirementsTable.isMandatory,
    })
    .from(ProgrammesTable)
    .leftJoin(
      ProgrammeSubjectRequirementsTable,
      eq(
        ProgrammesTable.programmeID,
        ProgrammeSubjectRequirementsTable.programmeID
      )
    )
    .where(eq(ProgrammesTable.programmeID, programmeID));
};