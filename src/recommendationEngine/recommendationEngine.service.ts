import { eq, and, desc } from "drizzle-orm";
import db from "../Drizzle/db";
import {
  ProgrammesTable,
  ProgrammeSubjectRequirementsTable,
  StudentSubmissionsTable,
  StudentSubjectGradesTable,
  RecommendationsTable,
} from "../Drizzle/schema";

/* =====================================================
   🔥 INTERNAL CACHE (SAFE – DOES NOT CHANGE API)
===================================================== */

// Cached data (lives in memory while server runs)
let cachedProgrammes:
  | typeof ProgrammesTable.$inferSelect[]
  | null = null;

let cachedRequirementsMap:
  | Map<number, typeof ProgrammeSubjectRequirementsTable.$inferSelect[]>
  | null = null;

/* Optional: Call this after admin updates programmes/requirements */
export const clearProgrammeCache = () => {
  cachedProgrammes = null;
  cachedRequirementsMap = null;
};

/* =============================
   GENERATE RECOMMENDATIONS FOR A SUBMISSION
   (OPTIMIZED + CACHED + SAFE)
============================= */
export const generateRecommendationsForSubmission = async (
  submissionID: number
) => {
  /* 1️⃣ Get submission (UNCHANGED) */
  const [submission] = await db
    .select()
    .from(StudentSubmissionsTable)
    .where(eq(StudentSubmissionsTable.submissionID, submissionID));

  if (!submission) {
    throw new Error("Submission not found");
  }

  /* 2️⃣ Get all grades (UNCHANGED) */
  const grades = await db
    .select()
    .from(StudentSubjectGradesTable)
    .where(eq(StudentSubjectGradesTable.submissionID, submissionID));

  const gradesMap = new Map<number, number>();
  for (const g of grades) {
    gradesMap.set(g.subjectID, g.gradePoints);
  }

  /* 3️⃣ Delete old recommendations (UNCHANGED) */
  await db
    .delete(RecommendationsTable)
    .where(eq(RecommendationsTable.submissionID, submissionID));

  /* =====================================================
     4️⃣ LOAD PROGRAMMES (CACHED)
  ===================================================== */
  if (!cachedProgrammes) {
    cachedProgrammes = await db.select().from(ProgrammesTable);
  }

  const programmes = cachedProgrammes;

  /* =====================================================
     5️⃣ LOAD REQUIREMENTS + BUILD MAP (CACHED)
  ===================================================== */
  if (!cachedRequirementsMap) {
    const allRequirements = await db
      .select()
      .from(ProgrammeSubjectRequirementsTable);

    const map = new Map<
      number,
      typeof ProgrammeSubjectRequirementsTable.$inferSelect[]
    >();

    for (const req of allRequirements) {
      if (!map.has(req.programmeID)) {
        map.set(req.programmeID, []);
      }
      map.get(req.programmeID)!.push(req);
    }

    cachedRequirementsMap = map;
  }

  const requirementsMap = cachedRequirementsMap;

  /* =====================================================
     6️⃣ EVALUATE PROGRAMMES (UNCHANGED LOGIC)
  ===================================================== */
  const recommendationsToInsert: {
    submissionID: number;
    programmeID: number;
    matchScore: string;
    qualified: boolean;
  }[] = [];

  for (const programme of programmes) {
    const requirements =
      requirementsMap.get(programme.programmeID) || [];

    if (requirements.length === 0) continue;

    let qualified = true;
    let matchedSubjects = 0;

    for (const req of requirements) {
      const studentMark = gradesMap.get(req.subjectID) || 0;

      if (studentMark >= req.minimumPoints) {
        matchedSubjects++;
      } else if (req.isMandatory) {
        qualified = false;
      }
    }

    const matchScore =
      (matchedSubjects / requirements.length) * 100;

    recommendationsToInsert.push({
      submissionID,
      programmeID: programme.programmeID,
      matchScore: matchScore.toString(), // KEEP STRING (schema compatibility)
      qualified,
    });
  }

  /* =====================================================
     7️⃣ BULK INSERT (UNCHANGED)
  ===================================================== */
  if (recommendationsToInsert.length > 0) {
    await db.insert(RecommendationsTable).values(recommendationsToInsert);
  }

  /* =====================================================
     8️⃣ RETURN STRUCTURE (100% UNCHANGED)
  ===================================================== */
  return db
    .select({
      recommendationID: RecommendationsTable.recommendationID,
      submissionID: RecommendationsTable.submissionID,
      programmeID: RecommendationsTable.programmeID,
      matchScore: RecommendationsTable.matchScore,
      qualified: RecommendationsTable.qualified,
      programmeName: ProgrammesTable.programmeName,
      programmeLevel: ProgrammesTable.programmeLevel,
    })
    .from(RecommendationsTable)
    .leftJoin(
      ProgrammesTable,
      eq(
        RecommendationsTable.programmeID,
        ProgrammesTable.programmeID
      )
    )
    .where(
      and(
        eq(RecommendationsTable.submissionID, submissionID),
        eq(RecommendationsTable.qualified, true)
      )
    )
    .orderBy(desc(RecommendationsTable.matchScore));
};