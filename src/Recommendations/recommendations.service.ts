import { eq, and, type SQL, gte, lte, desc } from "drizzle-orm";
import db from "../Drizzle/db";
import { RecommendationsTable, ProgrammesTable } from "../Drizzle/schema";

/* =============================
   CREATE RECOMMENDATION AND RETURN FULL INFO
============================= */
export const createRecommendationService = async ({
  submissionID,
  programmeID,
  matchScore,
  qualified = true,
}: {
  submissionID: number;
  programmeID: number;
  matchScore: number;
  qualified?: boolean;
}) => {
  // Convert matchScore to string for insertion
  const matchScoreStr = matchScore.toString();

  // 1️⃣ Insert the recommendation and get inserted ID
  const [inserted] = await db
    .insert(RecommendationsTable)
    .values({
      submissionID,
      programmeID,
      matchScore: matchScoreStr,
      qualified,
    })
    .returning({ recommendationID: RecommendationsTable.recommendationID });

  if (!inserted) throw new Error("Failed to insert recommendation");

  // 2️⃣ Fetch the inserted recommendation with programmeName and programmeLevel
  const [created] = await db
    .select({
      recommendationID: RecommendationsTable.recommendationID,
      submissionID: RecommendationsTable.submissionID,
      programmeID: RecommendationsTable.programmeID,
      matchScore: RecommendationsTable.matchScore,
      qualified: RecommendationsTable.qualified,
      programmeName: ProgrammesTable.programmeName,
      programmeLevel: ProgrammesTable.programmeLevel, // ✅ added
    })
    .from(RecommendationsTable)
    .leftJoin(
      ProgrammesTable,
      eq(RecommendationsTable.programmeID, ProgrammesTable.programmeID)
    )
    .where(eq(RecommendationsTable.recommendationID, inserted.recommendationID));

  return created;
};

/* =============================
   GET ALL RECOMMENDATIONS WITH PROGRAMME NAMES AND LEVEL
============================= */
export const getAllRecommendationsService = async () => {
  return db
    .select({
      recommendationID: RecommendationsTable.recommendationID,
      submissionID: RecommendationsTable.submissionID,
      programmeID: RecommendationsTable.programmeID,
      matchScore: RecommendationsTable.matchScore,
      qualified: RecommendationsTable.qualified,
      programmeName: ProgrammesTable.programmeName,
      programmeLevel: ProgrammesTable.programmeLevel, // ✅ added
    })
    .from(RecommendationsTable)
    .leftJoin(
      ProgrammesTable,
      eq(RecommendationsTable.programmeID, ProgrammesTable.programmeID)
    )
    .orderBy(desc(RecommendationsTable.matchScore));
};

/* =============================
   GET RECOMMENDATION BY ID
============================= */
export const getRecommendationByIdService = async (recommendationID: number) => {
  const [recommendation] = await db
    .select({
      recommendationID: RecommendationsTable.recommendationID,
      submissionID: RecommendationsTable.submissionID,
      programmeID: RecommendationsTable.programmeID,
      matchScore: RecommendationsTable.matchScore,
      qualified: RecommendationsTable.qualified,
      programmeName: ProgrammesTable.programmeName,
      programmeLevel: ProgrammesTable.programmeLevel, // ✅ added
    })
    .from(RecommendationsTable)
    .leftJoin(
      ProgrammesTable,
      eq(RecommendationsTable.programmeID, ProgrammesTable.programmeID)
    )
    .where(eq(RecommendationsTable.recommendationID, recommendationID));

  return recommendation ?? null;
};

/* =============================
   UPDATE RECOMMENDATION
============================= */
export const updateRecommendationService = async (
  recommendationID: number,
  updates: {
    submissionID?: number;
    programmeID?: number;
    matchScore?: number;
    qualified?: boolean;
  }
) => {
  const safeUpdates: {
    submissionID?: number;
    programmeID?: number;
    matchScore?: string;
    qualified?: boolean;
  } = {};

  if (updates.submissionID !== undefined) safeUpdates.submissionID = updates.submissionID;
  if (updates.programmeID !== undefined) safeUpdates.programmeID = updates.programmeID;
  if (updates.matchScore !== undefined) safeUpdates.matchScore = updates.matchScore.toString(); // convert to string
  if (updates.qualified !== undefined) safeUpdates.qualified = updates.qualified;

  return db
    .update(RecommendationsTable)
    .set(safeUpdates)
    .where(eq(RecommendationsTable.recommendationID, recommendationID));
};

/* =============================
   DELETE RECOMMENDATION
============================= */
export const deleteRecommendationService = async (recommendationID: number) =>
  db
    .delete(RecommendationsTable)
    .where(eq(RecommendationsTable.recommendationID, recommendationID));

/* =============================
   FILTER RECOMMENDATIONS WITH PROGRAMME NAMES AND LEVEL
============================= */
export const filterRecommendationsService = async (filters: {
  submissionID?: number;
  programmeID?: number;
  minScore?: number;
  maxScore?: number;
  qualified?: boolean;
}) => {
  const conditions: SQL[] = [];

  if (filters.submissionID !== undefined) {
    conditions.push(eq(RecommendationsTable.submissionID, filters.submissionID));
  }

  if (filters.programmeID !== undefined) {
    conditions.push(eq(RecommendationsTable.programmeID, filters.programmeID));
  }

  if (filters.minScore !== undefined) {
    conditions.push(gte(RecommendationsTable.matchScore, filters.minScore.toString()));
  }

  if (filters.maxScore !== undefined) {
    conditions.push(lte(RecommendationsTable.matchScore, filters.maxScore.toString()));
  }

  if (filters.qualified !== undefined) {
    conditions.push(eq(RecommendationsTable.qualified, filters.qualified));
  }

  return db
    .select({
      recommendationID: RecommendationsTable.recommendationID,
      submissionID: RecommendationsTable.submissionID,
      programmeID: RecommendationsTable.programmeID,
      matchScore: RecommendationsTable.matchScore,
      qualified: RecommendationsTable.qualified,
      programmeName: ProgrammesTable.programmeName,
      programmeLevel: ProgrammesTable.programmeLevel, // ✅ added
    })
    .from(RecommendationsTable)
    .leftJoin(
      ProgrammesTable,
      eq(RecommendationsTable.programmeID, ProgrammesTable.programmeID)
    )
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(RecommendationsTable.matchScore));
};

/* =============================
   GET RECOMMENDATIONS WITH PROGRAMME NAMES AND LEVEL
============================= */
export const getRecommendationsWithProgrammesService = async () => {
  return db
    .select({
      recommendationID: RecommendationsTable.recommendationID,
      submissionID: RecommendationsTable.submissionID,
      programmeID: RecommendationsTable.programmeID,
      matchScore: RecommendationsTable.matchScore,
      qualified: RecommendationsTable.qualified,
      programmeName: ProgrammesTable.programmeName,
      programmeLevel: ProgrammesTable.programmeLevel, // ✅ added
    })
    .from(RecommendationsTable)
    .leftJoin(
      ProgrammesTable,
      eq(RecommendationsTable.programmeID, ProgrammesTable.programmeID)
    )
    .orderBy(desc(RecommendationsTable.matchScore));
};
