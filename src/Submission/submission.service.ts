import { eq, and, type SQL, gte, lte, desc } from "drizzle-orm";
import db from "../Drizzle/db";
import {
  StudentSubmissionsTable,
  StudentSubjectGradesTable,
  KCSEGradesTable,
} from "../Drizzle/schema";

/* =============================
   CREATE SUBMISSION WITH SUBJECT GRADES
   User sends meanGrade + subjectGrades array
============================= */
export const createStudentSubmissionWithGradesService = async ({
  meanGrade,
  subjectGrades,
}: {
  meanGrade: string;
  subjectGrades: { subjectID: number; grade: string }[];
}) => {
  // 1️⃣ Convert meanGrade → points
  const meanRecords = await db
    .select()
    .from(KCSEGradesTable)
    .where(eq(KCSEGradesTable.grade, meanGrade));

  const meanRecord = meanRecords[0];
  if (!meanRecord) throw new Error("Invalid mean grade");

  // 2️⃣ Insert submission
  const [submission] = await db
    .insert(StudentSubmissionsTable)
    .values({ meanPoints: meanRecord.points })
    .returning();

  const submissionID = submission.submissionID;

  // 3️⃣ Insert all subject grades
  const gradesToInsert = [];

  for (const sg of subjectGrades) {
    // Convert grade → points
    const gradeRecords = await db
      .select()
      .from(KCSEGradesTable)
      .where(eq(KCSEGradesTable.grade, sg.grade));

    const gradeRecord = gradeRecords[0];
    if (!gradeRecord) throw new Error(`Invalid grade for subjectID ${sg.subjectID}`);

    gradesToInsert.push({
      submissionID,
      subjectID: sg.subjectID,
      gradePoints: gradeRecord.points,
    });
  }

  const insertedGrades = await db
    .insert(StudentSubjectGradesTable)
    .values(gradesToInsert)
    .returning();

  return {
    submission,
    grades: insertedGrades,
  };
};

/* =============================
   GET ALL SUBMISSIONS
============================= */
export const getAllStudentSubmissionsService = async () => {
  return db
    .select()
    .from(StudentSubmissionsTable)
    .orderBy(desc(StudentSubmissionsTable.submittedAt));
};

/* =============================
   GET SUBMISSION BY ID
   (WITH SUBJECT GRADES)
============================= */
export const getStudentSubmissionByIdService = async (
  submissionID: number
) => {
  const [submission] = await db
    .select()
    .from(StudentSubmissionsTable)
    .where(eq(StudentSubmissionsTable.submissionID, submissionID));

  if (!submission) return null;

  const subjectGrades = await db
    .select()
    .from(StudentSubjectGradesTable)
    .where(eq(StudentSubjectGradesTable.submissionID, submissionID));

  return {
    ...submission,
    subjectGrades,
  };
};

/* =============================
   DELETE SUBMISSION
============================= */
export const deleteStudentSubmissionService = async (
  submissionID: number
) => {
  return db
    .delete(StudentSubmissionsTable)
    .where(eq(StudentSubmissionsTable.submissionID, submissionID));
};

/* =============================
   FILTER SUBMISSIONS
============================= */
export const filterStudentSubmissionsService = async (filters: {
  minMeanPoints?: number;
  maxMeanPoints?: number;
}) => {
  const conditions: SQL[] = [];

  if (filters.minMeanPoints !== undefined) {
    conditions.push(
      gte(StudentSubmissionsTable.meanPoints, filters.minMeanPoints)
    );
  }

  if (filters.maxMeanPoints !== undefined) {
    conditions.push(
      lte(StudentSubmissionsTable.meanPoints, filters.maxMeanPoints)
    );
  }

  return db
    .select()
    .from(StudentSubmissionsTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(StudentSubmissionsTable.submittedAt));
};
