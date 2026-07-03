import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import Assessment from "../pages/Assessment";
import AssessmentStart from "../pages/AssessmentStart";
import Instructions from "../pages/Instructions";
import Submitted from "../pages/Submitted";
import Profile from "../pages/Profile";
import Support from "../pages/Support";
import AdminAssessmentMonitoring from "../pages/AdminAssessmentMonitoring";

import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminCandidates from "../pages/admin/AdminCandidates";
import AdminAssessments from "../pages/admin/AdminAssessments";
import AdminQuestions from "../pages/admin/AdminQuestions";
import AdminLiveMonitoring from "../pages/admin/AdminLiveMonitoring";
import AdminViolations from "../pages/admin/AdminViolations";
import AdminResults from "../pages/admin/AdminResults";
import AdminReports from "../pages/admin/AdminReports";
import AdminSettings from "../pages/admin/AdminSettings";

/* Candidates */
import AllCandidates from "../pages/admin/candidates/AllCandidates";
import CandidateProfile from "../pages/admin/candidates/CandidateProfile";
import EditCandidate from "../pages/admin/candidates/EditCandidate";
import AddCandidates from "../pages/admin/candidates/AddCandidates";

/* Results */
import ResultDetails from "../pages/admin/results/ResultDetails";
import CandidateAnswers from "../pages/admin/results/CandidateAnswers";

/* Questions */
import QuestionDetails from "../pages/admin/questions/QuestionDetails";
import EditQuestion from "../pages/admin/questions/EditQuestion";
import CreateQuestion from "../pages/admin/questions/CreateQuestion";

import Layout from "../components/layout/Layout";
import AdminLayout from "../components/layout/AdminLayout";

import AddAssessment from "../pages/admin/assessments/AddAssessment";
import AssessmentDetails from "../pages/admin/assessments/AssessmentDetails";
import EditAssessment from "../pages/admin/assessments/EditAssessment";
import AssignCandidates from "../pages/admin/assessments/AssignCandidates";

import ViolationDetails from "../pages/admin/violations/ViolationDetails";


const AppRoutes = () => {
  return (
    <Routes>
      {/* =========================
          Candidate Routes
      ========================= */}

      <Route
        path="/"
        element={
          <Layout>
            <Dashboard />
          </Layout>
        }
      />

      <Route
        path="/assessment"
        element={
          <Layout>
            <AssessmentStart />
          </Layout>
        }
      />

      <Route
        path="/assessment-test"
        element={
          <Layout>
            <Assessment />
          </Layout>
        }
      />

      <Route
        path="/instructions"
        element={
          <Layout>
            <Instructions />
          </Layout>
        }
      />

      <Route
        path="/profile"
        element={
          <Layout>
            <Profile />
          </Layout>
        }
      />

      <Route
        path="/support"
        element={
          <Layout>
            <Support />
          </Layout>
        }
      />

      <Route
        path="/submitted"
        element={
          <Layout>
            <Submitted />
          </Layout>
        }
      />

      {/* =========================
          Admin Routes
      ========================= */}

      <Route
        path="/admin"
        element={<AdminLayout />}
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
        <Route
           path="/admin/assessment-monitoring"
           element={
              <AdminAssessmentMonitoring />
          }
        />

        {/* =========================
            Candidates
        ========================= */}

        <Route
          path="candidates"
          element={<AdminCandidates />}
        />

        <Route
          path="candidates/all"
          element={<AllCandidates />}
        />

        <Route
          path="candidates/active"
          element={<AllCandidates />}
        />

        <Route
          path="candidates/completed"
          element={<AllCandidates />}
        />

        <Route
          path="candidates/pending"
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

        {/* =========================
            Assessments
        ========================= */}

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

        {/* =========================
            Questions
        ========================= */}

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

        {/* =========================
            Live Monitoring
        ========================= */}

        <Route
          path="live-monitoring"
          element={<AdminLiveMonitoring />}
        />

        {/* =========================
            Violations
        ========================= */}

        <Route
          path="violations"
          element={<AdminViolations />}
        />

        <Route
          path="violations/:id"
          element={<ViolationDetails />}
        />

        {/* =========================
            Results
        ========================= */}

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

        {/* =========================
            Reports
        ========================= */}

        <Route
          path="reports"
          element={<AdminReports />}
        />

        {/* =========================
            Settings
        ========================= */}

        <Route
          path="settings"
          element={<AdminSettings />}
        />
      </Route>

      {/* =========================
          Fallback Route
      ========================= */}

      <Route
        path="*"
        element={
          <Navigate
            to="/"
            replace
          />
        }
      />
    </Routes>
  );
};

export default AppRoutes;