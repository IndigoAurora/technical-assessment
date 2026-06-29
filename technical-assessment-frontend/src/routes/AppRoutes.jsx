import { Routes, Route } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import Assessment from "../pages/Assessment";
import AssessmentStart from "../pages/AssessmentStart";
import Instructions from "../pages/Instructions";
import Submitted from "../pages/Submitted";
import Profile from "../pages/Profile";
import Support from "../pages/Support";

import Layout from "../components/layout/Layout";

const AppRoutes = () => {
  return (
    <Routes>

      <Route
        path="/"
        element={
          <Layout>
            <Dashboard />
          </Layout>
        }
      />

      {/* Assessment Landing Page */}
      <Route
        path="/assessment"
        element={
          <Layout>
            <AssessmentStart />
          </Layout>
        }
      />

      {/* Actual Assessment Page */}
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

    </Routes>
  );
};

export default AppRoutes;