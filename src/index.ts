// src/index.ts
import express from "express";
import cors from "cors";

// =============================
// ROUTE IMPORTS
// =============================
import KcseResultsRoutes from "./Results/results.router";
import SubjectsRoutes from "./Subjects/subjects.router";
import ProgrammesRoutes from "./Programmes/programmes.router";
import StudentSubmissionsRoutes from "./Submission/submission.router";
import StudentSubjectGradesRoutes from "./StudentSubjectGrades/studentsubjectgrades.router";
import RecommendationsCRUDRoutes from "./Recommendations/recommendations.router";
import RecommendationsEngineRoutes from "./recommendationEngine/recommendationEngine.router";
import ProgrammeSubjectRequirementsRoutes from "./ProgrammeSubject/ProgramSubject.router";

// ✅ Dashboard routes
import DashboardRoutes from "./Dashboard/dashboard.router";

// ✅ Admin Users route
import AdminUsersRoutes from "./AdminUser/AdminUser.router";

// ✅ Logs route (NEW)
import LogRoutes from "./logs/logs.router";

// =============================
// APP SETUP
// =============================
const app = express();

// Parse JSON bodies
app.use(express.json());

// Enable CORS for your frontend
app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// =============================
// ROOT ROUTE
// =============================
app.get("/", (_req, res) => {
  res.send("🎓 Zetech Clustering API is live");
});

// =============================
// REGISTER ROUTES
// =============================
KcseResultsRoutes(app);
SubjectsRoutes(app);
ProgrammesRoutes(app);
StudentSubmissionsRoutes(app);
StudentSubjectGradesRoutes(app);

// ✅ Engine routes (generate recommendations for a submission)
RecommendationsEngineRoutes(app);

// ✅ CRUD routes (admin: view, update, delete recommendations)
RecommendationsCRUDRoutes(app);

ProgrammeSubjectRequirementsRoutes(app); // REGISTER PROGRAMME-SUBJECT ROUTES

// ✅ Dashboard routes (admin analytics & totals)
DashboardRoutes(app);

// ✅ Admin Users routes (login, CRUD)
// Routes inside already start with /admins
AdminUsersRoutes(app);

// ✅ Logs routes (admin activity logs)
LogRoutes(app);

// =============================
// SERVER
// =============================
const PORT = 8081;

app.listen(PORT, () => {
  console.log(`🎓 Zetech Clustering backend running on http://localhost:${PORT}`);
});

export default app;