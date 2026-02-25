import { eq, and, type SQL, gte, lte, desc } from "drizzle-orm";
import db from "../Drizzle/db";
import {
  StudentSubjectGradesTable,
  StudentSubmissionsTable,
  KCSEGradesTable,
  SubjectsTable,
} from "../Drizzle/schema";

/* =====================================================
   HELPER: Resolve Grade Points (Letter OR Numeric)
===================================================== */
const resolveGradePoints = async (
  grade?: string,
  gradePoints?: number
): Promise<number> => {
  if (grade) {
    const [record] = await db
      .select()
      .from(KCSEGradesTable)
      .where(eq(KCSEGradesTable.grade, grade));

    if (!record) throw new Error("Invalid grade letter");
    return record.points;
  }

  if (gradePoints !== undefined) {
    const [record] = await db
      .select()
      .from(KCSEGradesTable)
      .where(eq(KCSEGradesTable.points, gradePoints));

    if (!record) throw new Error("Invalid grade points");
    return record.points;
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
  const points = await resolveGradePoints(grade, gradePoints);

  const [created] = await db
    .insert(StudentSubjectGradesTable)
    .values({
      submissionID,
      subjectID,
      gradePoints: points,
    })
    .returning({
      id: StudentSubjectGradesTable.id,
      submissionID: StudentSubjectGradesTable.submissionID,
      subjectID: StudentSubjectGradesTable.subjectID,
      gradePoints: StudentSubjectGradesTable.gradePoints,
    });

  return created;
};

/* =====================================================
   CREATE FULL STUDENT SUBMISSION WITH GRADES
===================================================== */
export const createStudentSubmissionWithGradesService = async ({
  grades,
}: {
  grades: { subjectID: number; grade?: string; gradePoints?: number }[];
}) => {
  if (!grades || grades.length === 0)
    throw new Error("Grades array is required");

  /* ---------- Calculate Mean Points ---------- */
  let totalPoints = 0;

  for (const g of grades) {
    const points = await resolveGradePoints(g.grade, g.gradePoints);
    totalPoints += points;
  }

  const meanPoints = Math.round(totalPoints / grades.length);

  /* ---------- Insert Submission (FIXED RETURNING) ---------- */
  const [submission] = await db
    .insert(StudentSubmissionsTable)
    .values({ meanPoints })
    .returning({
      submissionID: StudentSubmissionsTable.submissionID,
      meanPoints: StudentSubmissionsTable.meanPoints,
      submittedAt: StudentSubmissionsTable.submittedAt,
    });

  if (!submission?.submissionID) {
    throw new Error("Failed to create submission");
  }

  const submissionID = submission.submissionID;

  /* ---------- Insert All Subject Grades ---------- */
  const createdGrades = [];

  for (const gradeObj of grades) {
    const created = await createStudentSubjectGradeService({
      submissionID,
      subjectID: gradeObj.subjectID,
      grade: gradeObj.grade,
      gradePoints: gradeObj.gradePoints,
    });

    createdGrades.push(created);
  }

  return {
    submission,
    grades: createdGrades,
  };
};

/* =====================================================
   GET ALL STUDENT SUBJECT GRADES
===================================================== */
export const getAllStudentSubjectGradesService = async () => {
  return db
    .select({
      id: StudentSubjectGradesTable.id,
      submissionID: StudentSubjectGradesTable.submissionID,
      subjectID: StudentSubjectGradesTable.subjectID,
      subjectName: SubjectsTable.subjectName,
      gradePoints: StudentSubjectGradesTable.gradePoints,
    })
    .from(StudentSubjectGradesTable)
    .innerJoin(
      SubjectsTable,
      eq(StudentSubjectGradesTable.subjectID, SubjectsTable.subjectID)
    )
    .orderBy(desc(StudentSubjectGradesTable.id));
};

/* =====================================================
   GET GRADES BY SUBMISSION
===================================================== */
export const getStudentGradesBySubmissionService = async (
  submissionID: number
) => {
  return db
    .select({
      id: StudentSubjectGradesTable.id,
      subjectID: StudentSubjectGradesTable.subjectID,
      subjectName: SubjectsTable.subjectName,
      gradePoints: StudentSubjectGradesTable.gradePoints,
    })
    .from(StudentSubjectGradesTable)
    .innerJoin(
      SubjectsTable,
      eq(StudentSubjectGradesTable.subjectID, SubjectsTable.subjectID)
    )
    .where(eq(StudentSubjectGradesTable.submissionID, submissionID))
    .orderBy(desc(StudentSubjectGradesTable.id));
};

/* =====================================================
   GET SINGLE GRADE BY ID
===================================================== */
export const getStudentSubjectGradeByIdService = async (id: number) => {
  const [grade] = await db
    .select({
      id: StudentSubjectGradesTable.id,
      submissionID: StudentSubjectGradesTable.submissionID,
      subjectID: StudentSubjectGradesTable.subjectID,
      subjectName: SubjectsTable.subjectName,
      gradePoints: StudentSubjectGradesTable.gradePoints,
    })
    .from(StudentSubjectGradesTable)
    .innerJoin(
      SubjectsTable,
      eq(StudentSubjectGradesTable.subjectID, SubjectsTable.subjectID)
    )
    .where(eq(StudentSubjectGradesTable.id, id));

  return grade ?? null;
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
  let updateData: {
    submissionID?: number;
    subjectID?: number;
    gradePoints?: number;
  } = {};

  if (updates.submissionID !== undefined)
    updateData.submissionID = updates.submissionID;

  if (updates.subjectID !== undefined)
    updateData.subjectID = updates.subjectID;

  if (updates.grade || updates.gradePoints !== undefined) {
    updateData.gradePoints = await resolveGradePoints(
      updates.grade,
      updates.gradePoints
    );
  }

  return db
    .update(StudentSubjectGradesTable)
    .set(updateData)
    .where(eq(StudentSubjectGradesTable.id, id));
};

/* =====================================================
   DELETE GRADE
===================================================== */
export const deleteStudentSubjectGradeService = async (id: number) =>
  db.delete(StudentSubjectGradesTable).where(
    eq(StudentSubjectGradesTable.id, id)
  );

/* =====================================================
   FILTER GRADES
===================================================== */
export const filterStudentSubjectGradesService = async (filters: {
  submissionID?: number;
  subjectID?: number;
  minPoints?: number;
  maxPoints?: number;
}) => {
  const conditions: SQL[] = [];

  if (filters.submissionID !== undefined)
    conditions.push(
      eq(StudentSubjectGradesTable.submissionID, filters.submissionID)
    );

  if (filters.subjectID !== undefined)
    conditions.push(
      eq(StudentSubjectGradesTable.subjectID, filters.subjectID)
    );

  if (filters.minPoints !== undefined)
    conditions.push(
      gte(StudentSubjectGradesTable.gradePoints, filters.minPoints)
    );

  if (filters.maxPoints !== undefined)
    conditions.push(
      lte(StudentSubjectGradesTable.gradePoints, filters.maxPoints)
    );

  return db
    .select({
      id: StudentSubjectGradesTable.id,
      submissionID: StudentSubjectGradesTable.submissionID,
      subjectID: StudentSubjectGradesTable.subjectID,
      subjectName: SubjectsTable.subjectName,
      gradePoints: StudentSubjectGradesTable.gradePoints,
    })
    .from(StudentSubjectGradesTable)
    .innerJoin(
      SubjectsTable,
      eq(StudentSubjectGradesTable.subjectID, SubjectsTable.subjectID)
    )
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(StudentSubjectGradesTable.id));
};
