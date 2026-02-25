// src/dashboard/dashboard.service.ts
import db from "../Drizzle/db";
import {
  ProgrammesTable,
  SubjectsTable,
  StudentSubmissionsTable,
  StudentSubjectGradesTable,
  RecommendationsTable,
} from "../Drizzle/schema";
import { eq, sql } from "drizzle-orm";

// ✅ ================= MAIN DASHBOARD TOTALS =================
export const getDashboardStatsService = async () => {
  // Total Programmes
  const programmes = await db.query.ProgrammesTable.findMany();

  // Total Subjects
  const subjects = await db.query.SubjectsTable.findMany();

  // Total Student Submissions
  const submissions = await db.query.StudentSubmissionsTable.findMany();

  // Total Recommendations
  const recommendations = await db.query.RecommendationsTable.findMany();

  return {
    totalProgrammes: programmes.length,
    totalSubjects: subjects.length,
    totalSubmissions: submissions.length,
    totalRecommendations: recommendations.length,
  };
};

// ✅ ================= ANALYTICS: GROUPED DATA =================

// 🔹 Submissions grouped by day (Line Chart)
export const getSubmissionsPerDayService = async () => {
  return await db
    .select({
      day: sql`TO_CHAR(${StudentSubmissionsTable.submittedAt}, 'YYYY-MM-DD')`.as(
        "day"
      ),
      count: sql<number>`COUNT(*)`.as("count"),
    })
    .from(StudentSubmissionsTable)
    .groupBy(sql`TO_CHAR(${StudentSubmissionsTable.submittedAt}, 'YYYY-MM-DD')`)
    .orderBy(sql`TO_CHAR(${StudentSubmissionsTable.submittedAt}, 'YYYY-MM-DD')`);
};

// 🔹 Top recommended programmes (Bar Chart)
export const getTopProgrammesService = async () => {
  return await db
    .select({
      programmeName: ProgrammesTable.programmeName,
      total: sql<number>`COUNT(${RecommendationsTable.recommendationID})`.as(
        "total"
      ),
    })
    .from(RecommendationsTable)
    .leftJoin(
      ProgrammesTable,
      eq(RecommendationsTable.programmeID, ProgrammesTable.programmeID)
    )
    .groupBy(ProgrammesTable.programmeName)
    .orderBy(sql`COUNT(${RecommendationsTable.recommendationID}) DESC`);
};

// 🔹 Subject performance (Average Points) (Horizontal Bar Chart)
export const getSubjectPerformanceService = async () => {
  return await db
    .select({
      subjectName: SubjectsTable.subjectName,
      averagePoints: sql<number>`AVG(${StudentSubjectGradesTable.gradePoints})`.as(
        "averagePoints"
      ),
    })
    .from(StudentSubjectGradesTable)
    .leftJoin(
      SubjectsTable,
      eq(StudentSubjectGradesTable.subjectID, SubjectsTable.subjectID)
    )
    .groupBy(SubjectsTable.subjectName)
    .orderBy(sql`AVG(${StudentSubjectGradesTable.gradePoints}) DESC`);
};

// ✅ ================= COMBINED DASHBOARD ANALYTICS =================
export const getDashboardAnalyticsService = async () => {
  const [submissionTrend, topProgrammes, subjectPerformance] = await Promise.all([
    getSubmissionsPerDayService(),
    getTopProgrammesService(),
    getSubjectPerformanceService(),
  ]);

  return {
    submissionTrend,
    topProgrammes,
    subjectPerformance,
  };
};