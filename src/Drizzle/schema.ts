import { relations } from "drizzle-orm";
import {
  text,
  varchar,
  serial,
  pgTable,
  decimal,
  integer,
  boolean,
  date,
  timestamp
} from "drizzle-orm/pg-core";

/* =====================================================
   1️⃣ KCSE GRADE POINTS TABLE
===================================================== */
export const KCSEGradesTable = pgTable("kcse_grades", {
  gradeID: serial("GradeID").primaryKey(),
  grade: varchar("Grade", { length: 2 }).notNull().unique(),
  points: integer("Points").notNull()
});

/* =====================================================
   2️⃣ PROGRAMMES TABLE
===================================================== */
export const ProgrammesTable = pgTable("programmes", {
  programmeID: serial("ProgrammeID").primaryKey(),
  programmeName: varchar("ProgrammeName", { length: 150 }).notNull(),
  programmeCode: varchar("ProgrammeCode", { length: 20 }).unique(),
  programmeLevel: varchar("ProgrammeLevel", { length: 50 }).notNull(),
  minimumMeanPoints: integer("MinimumMeanPoints").notNull(),
  clusterType: varchar("ClusterType", { length: 100 }),
  isActive: boolean("IsActive").default(true),
  createdAt: timestamp("CreatedAt").defaultNow(),

  description: text("Description"),
  duration: varchar("Duration", { length: 50 }),
  careerOpportunities: text("CareerOpportunities"),
  entryRequirements: text("EntryRequirements"),
  tuitionFee: integer("TuitionFee"),
  modeOfStudy: varchar("ModeOfStudy", { length: 50 }),
  highlights: text("Highlights")
});

/* =====================================================
   3️⃣ SUBJECTS TABLE
===================================================== */
export const SubjectsTable = pgTable("subjects", {
  subjectID: serial("SubjectID").primaryKey(),
  subjectName: varchar("SubjectName", { length: 100 }).notNull().unique()
});

/* =====================================================
   4️⃣ PROGRAMME SUBJECT REQUIREMENTS TABLE
===================================================== */
export const ProgrammeSubjectRequirementsTable = pgTable(
  "programme_subject_requirements",
  {
    requirementID: serial("RequirementID").primaryKey(),

    programmeID: integer("ProgrammeID")
      .notNull()
      .references(() => ProgrammesTable.programmeID, {
        onDelete: "cascade"
      }),

    subjectID: integer("SubjectID")
      .notNull()
      .references(() => SubjectsTable.subjectID, {
        onDelete: "cascade"
      }),

    minimumPoints: integer("MinimumPoints").notNull(),
    isMandatory: boolean("IsMandatory").default(true)
  }
);

/* =====================================================
   5️⃣ STUDENT SUBMISSIONS TABLE
===================================================== */
export const StudentSubmissionsTable = pgTable("student_submissions", {
  submissionID: serial("SubmissionID").primaryKey(),
  meanPoints: integer("MeanPoints").notNull(),
  submittedAt: timestamp("SubmittedAt").defaultNow()
});

/* =====================================================
   6️⃣ STUDENT SUBJECT GRADES TABLE
===================================================== */
export const StudentSubjectGradesTable = pgTable("student_subject_grades", {
  id: serial("ID").primaryKey(),

  submissionID: integer("SubmissionID")
    .notNull()
    .references(() => StudentSubmissionsTable.submissionID, {
      onDelete: "cascade"
    }),

  subjectID: integer("SubjectID")
    .notNull()
    .references(() => SubjectsTable.subjectID, {
      onDelete: "cascade"
    }),

  gradePoints: integer("GradePoints").notNull()
});

/* =====================================================
   7️⃣ RECOMMENDATION RESULTS TABLE
===================================================== */
export const RecommendationsTable = pgTable("recommendations", {
  recommendationID: serial("RecommendationID").primaryKey(),

  submissionID: integer("SubmissionID")
    .notNull()
    .references(() => StudentSubmissionsTable.submissionID, {
      onDelete: "cascade"
    }),

  programmeID: integer("ProgrammeID")
    .notNull()
    .references(() => ProgrammesTable.programmeID, {
      onDelete: "cascade"
    }),

  matchScore: decimal("MatchScore", { precision: 5, scale: 2 }).notNull(),
  qualified: boolean("Qualified").default(true)
});

/* =====================================================
   8️⃣ ADMIN USERS TABLE
===================================================== */
export const AdminUsersTable = pgTable("admin_users", {
  adminID: serial("AdminID").primaryKey(),

  fullName: varchar("FullName", { length: 150 }).notNull(),

  email: varchar("Email", { length: 150 })
    .notNull()
    .unique(),

  password: text("Password").notNull(),

  role: varchar("Role", { length: 50 })
    .default("admin")
    .notNull(),

  isActive: boolean("IsActive").default(true),

  lastLogin: timestamp("LastLogin"),

  createdAt: timestamp("CreatedAt").defaultNow()
});

/* =====================================================
   9️⃣ SYSTEM LOGS TABLE (NEW)
===================================================== */
export const SystemLogsTable = pgTable("system_logs", {
  logID: serial("LogID").primaryKey(),

  adminID: integer("AdminID")
    .references(() => AdminUsersTable.adminID, {
      onDelete: "set null"
    }),

  action: varchar("Action", { length: 50 }).notNull(),
  // CREATE / UPDATE / DELETE / LOGIN / LOGOUT

  module: varchar("Module", { length: 100 }).notNull(),
  // PROGRAMME / SUBJECT / AUTH / SYSTEM

  description: text("Description"),

  ipAddress: varchar("IPAddress", { length: 100 }),

  createdAt: timestamp("CreatedAt").defaultNow().notNull()
});

/* =====================================================
   🔗 RELATIONSHIPS
===================================================== */

// Programmes Relations
export const ProgrammesRelations = relations(
  ProgrammesTable,
  ({ many }) => ({
    subjectRequirements: many(ProgrammeSubjectRequirementsTable),
    recommendations: many(RecommendationsTable)
  })
);

// Subjects Relations 
export const SubjectsRelations = relations(
  SubjectsTable,
  ({ many }) => ({
    programmeRequirements: many(ProgrammeSubjectRequirementsTable),
    studentGrades: many(StudentSubjectGradesTable)
  })
);

// Programme Subject Requirements Relations
export const ProgrammeSubjectRequirementsRelations = relations(
  ProgrammeSubjectRequirementsTable,
  ({ one }) => ({
    programme: one(ProgrammesTable, {
      fields: [ProgrammeSubjectRequirementsTable.programmeID],
      references: [ProgrammesTable.programmeID]
    }),
    subject: one(SubjectsTable, {
      fields: [ProgrammeSubjectRequirementsTable.subjectID],
      references: [SubjectsTable.subjectID]
    })
  })
);

// Student Submission Relations
export const StudentSubmissionRelations = relations(
  StudentSubmissionsTable,
  ({ many }) => ({
    subjectGrades: many(StudentSubjectGradesTable),
    recommendations: many(RecommendationsTable)
  })
);

// Student Subject Grades Relations
export const StudentSubjectGradesRelations = relations(
  StudentSubjectGradesTable,
  ({ one }) => ({
    submission: one(StudentSubmissionsTable, {
      fields: [StudentSubjectGradesTable.submissionID],
      references: [StudentSubmissionsTable.submissionID]
    }),
    subject: one(SubjectsTable, {
      fields: [StudentSubjectGradesTable.subjectID],
      references: [SubjectsTable.subjectID]
    })
  })
);

// Recommendations Relations
export const RecommendationsRelations = relations(
  RecommendationsTable,
  ({ one }) => ({
    submission: one(StudentSubmissionsTable, {
      fields: [RecommendationsTable.submissionID],
      references: [StudentSubmissionsTable.submissionID]
    }),
    programme: one(ProgrammesTable, {
      fields: [RecommendationsTable.programmeID],
      references: [ProgrammesTable.programmeID]
    })
  })
);

// Admin Users Relations
export const AdminUsersRelations = relations(
  AdminUsersTable,
  ({ many }) => ({
    logs: many(SystemLogsTable)
  })
);

// System Logs Relations
export const SystemLogsRelations = relations(
  SystemLogsTable,
  ({ one }) => ({
    admin: one(AdminUsersTable, {
      fields: [SystemLogsTable.adminID],
      references: [AdminUsersTable.adminID]
    })
  })
);