CREATE TABLE "admin_users" (
	"AdminID" serial PRIMARY KEY NOT NULL,
	"FullName" varchar(150) NOT NULL,
	"Email" varchar(150) NOT NULL,
	"Password" text NOT NULL,
	"Role" varchar(50) DEFAULT 'admin' NOT NULL,
	"IsActive" boolean DEFAULT true,
	"LastLogin" timestamp,
	"ImageURL" text,
	"CreatedAt" timestamp DEFAULT now(),
	CONSTRAINT "admin_users_Email_unique" UNIQUE("Email")
);
--> statement-breakpoint
CREATE TABLE "kcse_grades" (
	"GradeID" serial PRIMARY KEY NOT NULL,
	"Grade" varchar(2) NOT NULL,
	"Points" integer NOT NULL,
	CONSTRAINT "kcse_grades_Grade_unique" UNIQUE("Grade")
);
--> statement-breakpoint
CREATE TABLE "programme_subject_requirements" (
	"RequirementID" serial PRIMARY KEY NOT NULL,
	"ProgrammeID" integer NOT NULL,
	"SubjectID" integer NOT NULL,
	"MinimumPoints" integer NOT NULL,
	"IsMandatory" boolean DEFAULT true
);
--> statement-breakpoint
CREATE TABLE "programmes" (
	"ProgrammeID" serial PRIMARY KEY NOT NULL,
	"ProgrammeName" varchar(150) NOT NULL,
	"ProgrammeCode" varchar(20),
	"ProgrammeLevel" varchar(50) NOT NULL,
	"MinimumMeanPoints" integer NOT NULL,
	"ClusterType" varchar(100),
	"IsActive" boolean DEFAULT true,
	"CreatedAt" timestamp DEFAULT now(),
	"Description" text,
	"Duration" varchar(50),
	"CareerOpportunities" text,
	"EntryRequirements" text,
	"TuitionFee" integer,
	"ModeOfStudy" varchar(50),
	"Highlights" text,
	CONSTRAINT "programmes_ProgrammeCode_unique" UNIQUE("ProgrammeCode")
);
--> statement-breakpoint
CREATE TABLE "recommendations" (
	"RecommendationID" serial PRIMARY KEY NOT NULL,
	"SubmissionID" integer NOT NULL,
	"ProgrammeID" integer NOT NULL,
	"MatchScore" numeric(5, 2) NOT NULL,
	"Qualified" boolean DEFAULT true
);
--> statement-breakpoint
CREATE TABLE "student_subject_grades" (
	"ID" serial PRIMARY KEY NOT NULL,
	"SubmissionID" integer NOT NULL,
	"SubjectID" integer NOT NULL,
	"GradePoints" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "student_submissions" (
	"SubmissionID" serial PRIMARY KEY NOT NULL,
	"MeanPoints" integer NOT NULL,
	"SubmittedAt" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "subjects" (
	"SubjectID" serial PRIMARY KEY NOT NULL,
	"SubjectName" varchar(100) NOT NULL,
	CONSTRAINT "subjects_SubjectName_unique" UNIQUE("SubjectName")
);
--> statement-breakpoint
CREATE TABLE "system_logs" (
	"LogID" serial PRIMARY KEY NOT NULL,
	"AdminID" integer,
	"Action" varchar(50) NOT NULL,
	"Module" varchar(100) NOT NULL,
	"Description" text,
	"IPAddress" varchar(100),
	"CreatedAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "programme_subject_requirements" ADD CONSTRAINT "programme_subject_requirements_ProgrammeID_programmes_ProgrammeID_fk" FOREIGN KEY ("ProgrammeID") REFERENCES "public"."programmes"("ProgrammeID") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "programme_subject_requirements" ADD CONSTRAINT "programme_subject_requirements_SubjectID_subjects_SubjectID_fk" FOREIGN KEY ("SubjectID") REFERENCES "public"."subjects"("SubjectID") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "recommendations" ADD CONSTRAINT "recommendations_SubmissionID_student_submissions_SubmissionID_fk" FOREIGN KEY ("SubmissionID") REFERENCES "public"."student_submissions"("SubmissionID") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "recommendations" ADD CONSTRAINT "recommendations_ProgrammeID_programmes_ProgrammeID_fk" FOREIGN KEY ("ProgrammeID") REFERENCES "public"."programmes"("ProgrammeID") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "student_subject_grades" ADD CONSTRAINT "student_subject_grades_SubmissionID_student_submissions_SubmissionID_fk" FOREIGN KEY ("SubmissionID") REFERENCES "public"."student_submissions"("SubmissionID") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "student_subject_grades" ADD CONSTRAINT "student_subject_grades_SubjectID_subjects_SubjectID_fk" FOREIGN KEY ("SubjectID") REFERENCES "public"."subjects"("SubjectID") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "system_logs" ADD CONSTRAINT "system_logs_AdminID_admin_users_AdminID_fk" FOREIGN KEY ("AdminID") REFERENCES "public"."admin_users"("AdminID") ON DELETE set null ON UPDATE no action;