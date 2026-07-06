import { Routes, Route, Navigate } from "react-router-dom";

import AdminLayout from "../components/layout/AdminLayout";

import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminCandidates from "../pages/admin/AdminCandidates";
import AdminAssessments from "../pages/admin/AdminAssessments";
import AdminQuestions from "../pages/admin/AdminQuestions";
import AdminLiveMonitoring from "../pages/admin/AdminLiveMonitoring";
import AdminViolations from "../pages/admin/AdminViolations";
import AdminResults from "../pages/admin/AdminResults";
import AdminReports from "../pages/admin/AdminReports";
import AdminSettings from "../pages/admin/AdminSettings";
import AdminAssessmentMonitoring from "../pages/AdminAssessmentMonitoring";

/* Admin Login */
import AdminLogin from "../pages/admin/AdminLogin";

/* Candidates */
import AllCandidates from "../pages/admin/candidates/AllCandidates";
import CandidateProfile from "../pages/admin/candidates/CandidateProfile";
import EditCandidate from "../pages/admin/candidates/EditCandidate";
import AddCandidates from "../pages/admin/candidates/AddCandidates";

/* Assessments */
import AddAssessment from "../pages/admin/assessments/AddAssessment";
import AssessmentDetails from "../pages/admin/assessments/AssessmentDetails";
import EditAssessment from "../pages/admin/assessments/EditAssessment";
import AssignCandidates from "../pages/admin/assessments/AssignCandidates";

/* Questions */
import QuestionDetails from "../pages/admin/questions/QuestionDetails";
import EditQuestion from "../pages/admin/questions/EditQuestion";
import CreateQuestion from "../pages/admin/questions/CreateQuestion";

/* Results */
import ResultDetails from "../pages/admin/results/ResultDetails";
import CandidateAnswers from "../pages/admin/results/CandidateAnswers";

/* Violations */
import ViolationDetails from "../pages/admin/violations/ViolationDetails";

// Updated with console.logs for debugging
const ProtectedAdminRoute = ({ children }) => {
  const token = localStorage.getItem("adminToken");

  console.log("Admin Token:", token);

  if (!token) {
    console.log("Redirecting to login");
    return (
      <Navigate
        to="/admin/login"
        replace
      />
    );
  }

  console.log("Access Granted");
  return children;
};

const AdminRoutes = () => {
  return (
    <Routes>
      {/* Login Route */}
      <Route
        path="/login"
        element={<AdminLogin />}
      />

      {/* Protected Admin Routes Layout Wrapper */}
      <Route
        element={
          <ProtectedAdminRoute>
            <AdminLayout />
          </ProtectedAdminRoute>
        }
      >
        <Route
          index
          element={
            <Navigate
              to="/admin/dashboard"
              replace
            />
          }
        />

        {/* Dashboard */}
        <Route
          path="dashboard"
          element={<AdminDashboard />}
        />

        {/* Assessment Monitoring */}
        <Route
          path="assessment-monitoring"
          element={
            <AdminAssessmentMonitoring />
          }
        />

        {/* Candidates */}
        <Route
          path="candidates"
          element={<AdminCandidates />}
        />

        <Route
          path="candidates/all"
          element={<AllCandidates />}
        />

        <Route
          path="candidates/add"
          element={<AddCandidates />}
        />

        <Route
          path="candidates/:id"
          element={<CandidateProfile />}
        />

        <Route
          path="candidates/:id/edit"
          element={<EditCandidate />}
        />

        {/* Assessments */}
        <Route
          path="assessments"
          element={<AdminAssessments />}
        />

        <Route
          path="assessments/add"
          element={<AddAssessment />}
        />

        <Route
          path="assessments/:id"
          element={<AssessmentDetails />}
        />

        <Route
          path="assessments/:id/edit"
          element={<EditAssessment />}
        />

        <Route
          path="assessments/:id/assign"
          element={<AssignCandidates />}
        />

        {/* Questions */}
        <Route
          path="questions"
          element={<AdminQuestions />}
        />

        <Route
          path="questions/create"
          element={<CreateQuestion />}
        />

        <Route
          path="questions/:id"
          element={<QuestionDetails />}
        />

        <Route
          path="questions/:id/edit"
          element={<EditQuestion />}
        />

        {/* Live Monitoring */}
        <Route
          path="live-monitoring"
          element={<AdminLiveMonitoring />}
        />

        {/* Violations */}
        <Route
          path="violations"
          element={<AdminViolations />}
        />

        <Route
          path="violations/:id"
          element={<ViolationDetails />}
        />

        {/* Results */}
        <Route
          path="results"
          element={<AdminResults />}
        />

        <Route
          path="results/:id"
          element={<ResultDetails />}
        />

        <Route
          path="results/:id/answers"
          element={<CandidateAnswers />}
        />

        {/* Reports */}
        <Route
          path="reports"
          element={<AdminReports />}
        />

        {/* Settings */}
        <Route
          path="settings"
          element={<AdminSettings />}
        />
      </Route>

      {/* Updated Fallback Catch-All Route */}
      <Route
        path="*"
        element={
          <Navigate
            to="/admin/login"
            replace
          />
        }
      />
    </Routes>
  );
};

export default AdminRoutes;