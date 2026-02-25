import { eq, and, type SQL, gte, lte, desc } from "drizzle-orm";
import db from "../Drizzle/db";
import { KCSEGradesTable } from "../Drizzle/schema";

/* =============================
   CREATE KCSE GRADE
============================= */
export const createKCSEGradeService = async ({
  grade,
  points,
}: {
  grade: string;
  points: number;
}) => {
  const [created] = await db
    .insert(KCSEGradesTable)
    .values({ grade, points })
    .returning();

  return created;
};

/* =============================
   GET ALL KCSE GRADES
============================= */
export const getAllKCSEGradesService = async () => {
  const grades = await db
    .select()
    .from(KCSEGradesTable)
    .orderBy(desc(KCSEGradesTable.points)); // ✅ fixed

  return grades;
};

/* =============================
   GET KCSE GRADE BY ID
============================= */
export const getKCSEGradeByIdService = async (gradeID: number) => {
  const [grade] = await db
    .select()
    .from(KCSEGradesTable)
    .where(eq(KCSEGradesTable.gradeID, gradeID));

  return grade ?? null;
};

/* =============================
   GET KCSE GRADE BY GRADE LETTER
============================= */
export const getKCSEGradeByLetterService = async (gradeLetter: string) => {
  const [grade] = await db
    .select()
    .from(KCSEGradesTable)
    .where(eq(KCSEGradesTable.grade, gradeLetter));

  return grade ?? null;
};

/* =============================
   UPDATE KCSE GRADE
============================= */
export const updateKCSEGradeService = async (
  gradeID: number,
  updates: { grade?: string; points?: number }
) =>
  db
    .update(KCSEGradesTable)
    .set(updates)
    .where(eq(KCSEGradesTable.gradeID, gradeID));

/* =============================
   DELETE KCSE GRADE
============================= */
export const deleteKCSEGradeService = async (gradeID: number) =>
  db.delete(KCSEGradesTable).where(eq(KCSEGradesTable.gradeID, gradeID));

/* =============================
   FILTER KCSE GRADES
============================= */
export const filterKCSEGradesService = async (filters: {
  minPoints?: number;
  maxPoints?: number;
}) => {
  const conditions: SQL[] = [];

  if (filters.minPoints !== undefined) {
    conditions.push(gte(KCSEGradesTable.points, filters.minPoints)); 
  }
  if (filters.maxPoints !== undefined) {
    conditions.push(lte(KCSEGradesTable.points, filters.maxPoints)); 
  }

  return db
    .select()
    .from(KCSEGradesTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(KCSEGradesTable.points)); 
};
