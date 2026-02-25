import { eq, and, desc } from "drizzle-orm";
import db from "../Drizzle/db";
import {
  ProgrammesTable,
  ProgrammeSubjectRequirementsTable,
  StudentSubmissionsTable,
  StudentSubjectGradesTable,
  RecommendationsTable,
} from "../Drizzle/schema";
import { createRecommendationService } from "../Recommendations/recommendations.service";

/* =============================
   GENERATE RECOMMENDATIONS FOR A SUBMISSION
============================= */
export const generateRecommendationsForSubmission = async (
  submissionID: number
) => {
  // 1️⃣ Get submission
  const [submission] = await db
    .select()
    .from(StudentSubmissionsTable)
    .where(eq(StudentSubmissionsTable.submissionID, submissionID));

  if (!submission) {
    throw new Error("Submission not found");
  }

  // 2️⃣ Get all grades for this submission
  const grades = await db
    .select()
    .from(StudentSubjectGradesTable)
    .where(eq(StudentSubjectGradesTable.submissionID, submissionID));

  const gradesMap = new Map<number, number>();
  for (const g of grades) {
    gradesMap.set(g.subjectID, g.gradePoints);
  }

  // 3️⃣ Delete old recommendations
  await db
    .delete(RecommendationsTable)
    .where(eq(RecommendationsTable.submissionID, submissionID));

  // 4️⃣ Get all programmes
  const programmes = await db.select().from(ProgrammesTable);

  // 5️⃣ Get all requirements
  const allRequirements = await db
    .select()
    .from(ProgrammeSubjectRequirementsTable);

  const requirementsMap = new Map<number, typeof allRequirements>();
  for (const req of allRequirements) {
    if (!requirementsMap.has(req.programmeID)) requirementsMap.set(req.programmeID, []);
    requirementsMap.get(req.programmeID)!.push(req);
  }

  // 6️⃣ Evaluate each programme
  for (const programme of programmes) {
    const requirements = requirementsMap.get(programme.programmeID) || [];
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

    const matchScore = (matchedSubjects / requirements.length) * 100;

    await createRecommendationService({
      submissionID,
      programmeID: programme.programmeID,
      matchScore,
      qualified,
    });
  }

  // 7️⃣ Return only qualified programmes with programmeName AND programmeLevel
  return db
    .select({
      recommendationID: RecommendationsTable.recommendationID,
      submissionID: RecommendationsTable.submissionID,
      programmeID: RecommendationsTable.programmeID,
      matchScore: RecommendationsTable.matchScore,
      qualified: RecommendationsTable.qualified,
      programmeName: ProgrammesTable.programmeName,   // ✅ existing
      programmeLevel: ProgrammesTable.programmeLevel, // ✅ new field added
    })
    .from(RecommendationsTable)
    .leftJoin(
      ProgrammesTable,
      eq(RecommendationsTable.programmeID, ProgrammesTable.programmeID)
    )
    .where(
      and(
        eq(RecommendationsTable.submissionID, submissionID),
        eq(RecommendationsTable.qualified, true)
      )
    )
    .orderBy(desc(RecommendationsTable.matchScore));
};
