import { eq, and, type SQL, gte, lte, desc } from "drizzle-orm";
import db from "../Drizzle/db";
import {
  StudentSubjectGradesTable,
  StudentSubmissionsTable,
  KCSEGradesTable,
  SubjectsTable,
} from "../Drizzle/schema";

/* =====================================================
   🔥 CACHE KCSE GRADES & SUBJECTS ON SERVER START
===================================================== */
let gradeLetterMap: Map<string, number> = new Map();
let gradePointsMap: Map<number, number> = new Map();
let subjectsMap: Map<number, string> = new Map();

const loadCaches = async () => {
  const [kcseRecords, subjectRecords] = await Promise.all([
    db.select().from(KCSEGradesTable),
    db.select().from(SubjectsTable),
  ]);

  kcseRecords.forEach((r) => {
    gradeLetterMap.set(r.grade, r.points);
    gradePointsMap.set(r.points, r.points);
  });

  subjectRecords.forEach((s) => {
    subjectsMap.set(s.subjectID, s.subjectName);
  });
};

// Initialize caches once (async but safe)
loadCaches().catch(console.error);

/* =====================================================
   HELPER: Resolve Grade Points FAST
===================================================== */
const resolveGradePoints = (grade?: string, gradePoints?: number): number => {
  if (grade) {
    const points = gradeLetterMap.get(grade);
    if (!points) throw new Error("Invalid grade letter");
    return points;
  }
  if (gradePoints !== undefined) {
    const points = gradePointsMap.get(gradePoints);
    if (!points) throw new Error("Invalid grade points");
    return points;
  }
  throw new Error("Either grade letter or gradePoints must be provided");
};

/* =====================================================
   CREATE SINGLE STUDENT SUBJECT GRADE
===================================================== */
export const createStudentSubjectGradeService = async ({
  submissionID,
  subjectID,
  grade,
  gradePoints,
}: {
  submissionID: number;
  subjectID: number;
  grade?: string;
  gradePoints?: number;
}) => {
  const points = resolveGradePoints(grade, gradePoints);

  const [created] = await db
    .insert(StudentSubjectGradesTable)
    .values({ submissionID, subjectID, gradePoints: points })
    .returning({
      id: StudentSubjectGradesTable.id,
      submissionID: StudentSubjectGradesTable.submissionID,
      subjectID: StudentSubjectGradesTable.subjectID,
      gradePoints: StudentSubjectGradesTable.gradePoints,
    });

  return created;
};

/* =====================================================
   CREATE FULL STUDENT SUBMISSION WITH GRADES (BULK)
===================================================== */
export const createStudentSubmissionWithGradesService = async ({
  grades,
}: {
  grades: { subjectID: number; grade?: string; gradePoints?: number }[];
}) => {
  if (!grades || grades.length === 0)
    throw new Error("Grades array is required");

  // Precompute points and mean in-memory
  let totalPoints = 0;
  const resolvedGrades = grades.map((g) => {
    const points = resolveGradePoints(g.grade, g.gradePoints);
    totalPoints += points;
    return { subjectID: g.subjectID, gradePoints: points };
  });
  const meanPoints = Math.round(totalPoints / grades.length);

  return db.transaction(async (tx) => {
    const [submission] = await tx
      .insert(StudentSubmissionsTable)
      .values({ meanPoints })
      .returning({
        submissionID: StudentSubmissionsTable.submissionID,
        meanPoints: StudentSubmissionsTable.meanPoints,
        submittedAt: StudentSubmissionsTable.submittedAt,
      });

    const submissionID = submission.submissionID;

    const createdGrades = await tx
      .insert(StudentSubjectGradesTable)
      .values(
        resolvedGrades.map((g) => ({
          submissionID,
          subjectID: g.subjectID,
          gradePoints: g.gradePoints,
        }))
      )
      .returning({
        id: StudentSubjectGradesTable.id,
        submissionID: StudentSubjectGradesTable.submissionID,
        subjectID: StudentSubjectGradesTable.subjectID,
        gradePoints: StudentSubjectGradesTable.gradePoints,
      });

    return { submission, grades: createdGrades };
  });
};

/* =====================================================
   GET ALL STUDENT SUBJECT GRADES (FAST WITH CACHE)
===================================================== */
export const getAllStudentSubjectGradesService = async () => {
  const grades = await db
    .select()
    .from(StudentSubjectGradesTable)
    .orderBy(desc(StudentSubjectGradesTable.id));

  return grades.map((g) => ({
    ...g,
    subjectName: subjectsMap.get(g.subjectID) ?? "",
  }));
};

/* =====================================================
   GET GRADES BY SUBMISSION
===================================================== */
export const getStudentGradesBySubmissionService = async (
  submissionID: number
) => {
  const grades = await db
    .select()
    .from(StudentSubjectGradesTable)
    .where(eq(StudentSubjectGradesTable.submissionID, submissionID))
    .orderBy(desc(StudentSubjectGradesTable.id));

  return grades.map((g) => ({
    ...g,
    subjectName: subjectsMap.get(g.subjectID) ?? "",
  }));
};

/* =====================================================
   GET SINGLE GRADE BY ID
===================================================== */
export const getStudentSubjectGradeByIdService = async (id: number) => {
  const [g] = await db
    .select()
    .from(StudentSubjectGradesTable)
    .where(eq(StudentSubjectGradesTable.id, id));

  if (!g) return null;
  return { ...g, subjectName: subjectsMap.get(g.subjectID) ?? "" };
};

/* =====================================================
   UPDATE GRADE
===================================================== */
export const updateStudentSubjectGradeService = async (
  id: number,
  updates: {
    submissionID?: number;
    subjectID?: number;
    grade?: string;
    gradePoints?: number;
  }
) => {
  let updateData: { submissionID?: number; subjectID?: number; gradePoints?: number } = {};

  if (updates.submissionID !== undefined)
    updateData.submissionID = updates.submissionID;
  if (updates.subjectID !== undefined)
    updateData.subjectID = updates.subjectID;
  if (updates.grade || updates.gradePoints !== undefined)
    updateData.gradePoints = resolveGradePoints(updates.grade, updates.gradePoints);

  return db
    .update(StudentSubjectGradesTable)
    .set(updateData)
    .where(eq(StudentSubjectGradesTable.id, id));
};

/* =====================================================
   DELETE GRADE
===================================================== */
export const deleteStudentSubjectGradeService = async (id: number) =>
  db.delete(StudentSubjectGradesTable).where(eq(StudentSubjectGradesTable.id, id));

/* =====================================================
   FILTER GRADES (FAST WITH CACHE)
===================================================== */
export const filterStudentSubjectGradesService = async (filters: {
  submissionID?: number;
  subjectID?: number;
  minPoints?: number;
  maxPoints?: number;
}) => {
  const conditions: SQL[] = [];
  if (filters.submissionID !== undefined)
    conditions.push(eq(StudentSubjectGradesTable.submissionID, filters.submissionID));
  if (filters.subjectID !== undefined)
    conditions.push(eq(StudentSubjectGradesTable.subjectID, filters.subjectID));
  if (filters.minPoints !== undefined)
    conditions.push(gte(StudentSubjectGradesTable.gradePoints, filters.minPoints));
  if (filters.maxPoints !== undefined)
    conditions.push(lte(StudentSubjectGradesTable.gradePoints, filters.maxPoints));

  const grades = await db
    .select()
    .from(StudentSubjectGradesTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(StudentSubjectGradesTable.id));

  return grades.map((g) => ({
    ...g,
    subjectName: subjectsMap.get(g.subjectID) ?? "",
  }));
};