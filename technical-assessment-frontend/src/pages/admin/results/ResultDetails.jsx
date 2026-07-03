import React from "react";
import { useLocation } from "react-router-dom";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Mail,
  Briefcase,
  FileText,
  Award,
  ShieldAlert,
  Clock,
  Trophy,
  CheckCircle,
  Download,
  Eye,
} from "lucide-react";

const ResultDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();

  const result = {
    id,
    candidateName: "Priya Sharma",
    email: "priya@gmail.com",
    role: "Frontend Developer",
    assessment: "Frontend Developer Test",
    submittedDate: "02 Jul 2026",
    duration: "60 Minutes",
    score: 85,
    rank: 12,
    status: "Passed",
    violations: 1,
    summary:
      "Candidate demonstrated strong React fundamentals, component architecture knowledge, and problem-solving skills. Performance was above average with minimal violations.",
  };

  return (
    <div className="p-4 bg-[#F8FAFC] min-h-screen space-y-4">
      {/* Header */}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
           onClick={() => {
  if (location.state?.fromAssessmentMonitoring) {
    navigate("/admin/assessment-monitoring");
  } else if (location.state?.fromViolation) {
    navigate(
      `/admin/violations/${location.state.violationId}`
    );
  } else {
    navigate("/admin/results");
  }
}}     
           className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50"
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Result Details
            </h1>

            <p className="text-slate-500 text-sm">
              Assessment performance overview
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() =>
              navigate(`/admin/results/${id}/answers`)
            }
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Eye size={14} />
            View Answers
          </button>

          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 bg-white rounded-lg hover:bg-slate-50">
            <Download size={14} />
            Download Report
          </button>
        </div>
      </div>

      {/* Candidate Information */}

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-5">
          Candidate Information
        </h2>

        <div className="grid md:grid-cols-3 gap-5">
          <div className="flex items-center gap-3">
            <User className="text-blue-600" size={18} />
            <div>
              <p className="text-xs text-slate-400">
                Candidate Name
              </p>
              <p className="font-semibold">
                {result.candidateName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Mail className="text-blue-600" size={18} />
            <div>
              <p className="text-xs text-slate-400">
                Email
              </p>
              <p className="font-semibold">
                {result.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Briefcase
              className="text-blue-600"
              size={18}
            />
            <div>
              <p className="text-xs text-slate-400">
                Applied Role
              </p>
              <p className="font-semibold">
                {result.role}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Assessment Information */}

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-5">
          Assessment Information
        </h2>

        <div className="grid md:grid-cols-3 gap-5">
          <div>
            <p className="text-xs text-slate-400">
              Assessment
            </p>
            <p className="font-semibold">
              {result.assessment}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-400">
              Submitted Date
            </p>
            <p className="font-semibold">
              {result.submittedDate}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-400">
              Duration
            </p>
            <p className="font-semibold">
              {result.duration}
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}

      <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <Award
            className="text-blue-600 mb-2"
            size={22}
          />
          <p className="text-xs text-slate-400">
            Final Score
          </p>
          <h3 className="text-3xl font-bold">
            {result.score}%
          </h3>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <CheckCircle
            className="text-emerald-600 mb-2"
            size={22}
          />
          <p className="text-xs text-slate-400">
            Status
          </p>
          <h3 className="text-xl font-bold text-emerald-600">
            {result.status}
          </h3>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <ShieldAlert
            className="text-red-600 mb-2"
            size={22}
          />
          <p className="text-xs text-slate-400">
            Violations
          </p>
          <h3 className="text-3xl font-bold">
            {result.violations}
          </h3>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <Trophy
            className="text-yellow-600 mb-2"
            size={22}
          />
          <p className="text-xs text-slate-400">
            Rank
          </p>
          <h3 className="text-3xl font-bold">
            #{result.rank}
          </h3>
        </div>
      </div>

      {/* Evaluation Summary */}

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4">
          Evaluation Summary
        </h2>

        <p className="text-slate-600 leading-7">
          {result.summary}
        </p>
      </div>

      {/* Quick Actions */}

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4">
          Quick Actions
        </h2>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() =>
              navigate(`/admin/results/${id}/answers`)
            }
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            View Candidate Answers
          </button>

          <button className="px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50">
            Download PDF Report
          </button>

          <button className="px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50">
            Export Result
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultDetails;