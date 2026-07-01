import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import Assessment from "../pages/Assessment";
import AssessmentStart from "../pages/AssessmentStart";
import Instructions from "../pages/Instructions";
import Submitted from "../pages/Submitted";
import Profile from "../pages/Profile";
import Support from "../pages/Support";

import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminCandidates from "../pages/admin/AdminCandidates";
import AdminAssessments from "../pages/admin/AdminAssessments";
import AdminQuestions from "../pages/admin/AdminQuestions";
import AdminLiveMonitoring from "../pages/admin/AdminLiveMonitoring";
import AdminViolations from "../pages/admin/AdminViolations";
import AdminResults from "../pages/admin/AdminResults";
import AdminReports from "../pages/admin/AdminReports";
import AdminSettings from "../pages/admin/AdminSettings";

import Layout from "../components/layout/Layout";
import AdminLayout from "../components/layout/AdminLayout";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Candidate Routes */}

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

      {/* Admin Routes */}

      <Route path="/admin" element={<AdminLayout />}>
        <Route
          index
          element={
            <Navigate
              to="/admin/dashboard"
              replace
            />
          }
        />

        <Route
          path="dashboard"
          element={<AdminDashboard />}
        />

        <Route
          path="candidates"
          element={<AdminCandidates />}
        />

        <Route
          path="assessments"
          element={<AdminAssessments />}
        />

        <Route
          path="questions"
          element={<AdminQuestions />}
        />

        <Route
          path="live-monitoring"
          element={<AdminLiveMonitoring />}
        />

        <Route
          path="violations"
          element={<AdminViolations />}
        />

        <Route
          path="results"
          element={<AdminResults />}
        />

        <Route
          path="reports"
          element={<AdminReports />}
        />

        <Route
          path="settings"
          element={<AdminSettings />}
        />
      </Route>
    </Routes>
  );
};

export default AppRoutes;