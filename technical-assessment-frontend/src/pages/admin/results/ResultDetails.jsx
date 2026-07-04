import React, { useMemo, useCallback } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Mail,
  Briefcase,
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

  // Optimized: useMemo guarantees reference stability across component lifecycle updates
  const result = useMemo(() => ({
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
  }), [id]);

  // Optimized: Memoized callback prevents unnecessary recreational costs
  const handleBackNavigation = useCallback(() => {
    if (location.state?.fromAssessmentMonitoring) {
      navigate("/admin/assessment-monitoring");
    } else if (location.state?.fromViolation) {
      navigate(`/admin/violations/${location.state.violationId}`);
    } else {
      navigate("/admin/results");
    }
  }, [navigate, location.state]);

  const handleViewAnswers = useCallback(() => {
    navigate(`/admin/results/${id}/answers`);
  }, [navigate, id]);

  return (
    <main className="p-3 sm:p-4 md:p-6 bg-[#F8FAFC] min-h-screen space-y-4 sm:space-y-6 max-w-7xl mx-auto w-full">
      {/* Header section with responsive flex wrap */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-4">
        <div className="flex items-start gap-3">
          <button
            onClick={handleBackNavigation}
            className="p-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Navigate back to previous page list"
          >
            <ArrowLeft size={20} aria-hidden="true" />
          </button>

          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
              Result Details
            </h1>
            <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
              Assessment performance overview for candidate
            </p>
          </div>
        </div>

        {/* Action controls wrap neatly on narrow windows */}
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button
            onClick={handleViewAnswers}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white font-medium text-sm rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 min-h-[44px]"
            aria-label="View candidate answers page"
          >
            <Eye size={16} aria-hidden="true" />
            <span>View Answers</span>
          </button>

          <button 
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-200 bg-white text-slate-700 font-medium text-sm rounded-lg hover:bg-slate-50 active:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 min-h-[44px]"
            aria-label="Download detailed report PDF"
          >
            <Download size={16} aria-hidden="true" />
            <span>Download Report</span>
          </button>
        </div>
      </header>

      {/* Candidate Information Cards Grid */}
      <section 
        className="bg-white rounded-xl sm:rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm"
        aria-labelledby="candidate-info-heading"
      >
        <h2 id="candidate-info-heading" className="text-base sm:text-lg font-bold text-slate-900 mb-4">
          Candidate Information
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-50/50 sm:bg-transparent">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0">
              <User size={18} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Candidate Name</p>
              <p className="font-semibold text-slate-800 text-sm sm:text-base truncate">{result.candidateName}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-50/50 sm:bg-transparent">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0">
              <Mail size={18} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Email Address</p>
              <p className="font-semibold text-slate-800 text-sm sm:text-base truncate">{result.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-50/50 sm:bg-transparent sm:col-span-2 md:col-span-1">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0">
              <Briefcase size={18} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Applied Role</p>
              <p className="font-semibold text-slate-800 text-sm sm:text-base truncate">{result.role}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Assessment Information Profile */}
      <section 
        className="bg-white rounded-xl sm:rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm"
        aria-labelledby="assessment-info-heading"
      >
        <h2 id="assessment-info-heading" className="text-base sm:text-lg font-bold text-slate-900 mb-4">
          Assessment Information
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          <div className="p-3 bg-slate-50/50 rounded-xl border border-slate-100">
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-0.5">Assessment</p>
            <p className="font-semibold text-slate-800 text-sm sm:text-base">{result.assessment}</p>
          </div>

          <div className="p-3 bg-slate-50/50 rounded-xl border border-slate-100">
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-0.5">Submitted Date</p>
            <p className="font-semibold text-slate-800 text-sm sm:text-base">{result.submittedDate}</p>
          </div>

          <div className="p-3 bg-slate-50/50 rounded-xl border border-slate-100">
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-0.5">Duration</p>
            <p className="font-semibold text-slate-800 text-sm sm:text-base">{result.duration}</p>
          </div>
        </div>
      </section>

      {/* Metrics Metrics Score Dashboard Cards */}
      <section 
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        aria-label="Performance Metrics Summary"
      >
        <div className="bg-white rounded-xl sm:rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col justify-between">
          <Award className="text-blue-600 mb-2 shrink-0" size={24} aria-hidden="true" />
          <div>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Final Score</p>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 mt-0.5">{result.score}%</h3>
          </div>
        </div>

        <div className="bg-white rounded-xl sm:rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col justify-between">
          <CheckCircle className="text-emerald-600 mb-2 shrink-0" size={24} aria-hidden="true" />
          <div>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Status</p>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-emerald-600 mt-0.5">{result.status}</h3>
          </div>
        </div>

        <div className="bg-white rounded-xl sm:rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col justify-between">
          <ShieldAlert className="text-red-600 mb-2 shrink-0" size={24} aria-hidden="true" />
          <div>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Violations</p>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 mt-0.5">{result.violations}</h3>
          </div>
        </div>

        <div className="bg-white rounded-xl sm:rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col justify-between">
          <Trophy className="text-yellow-600 mb-2 shrink-0" size={24} aria-hidden="true" />
          <div>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Rank Achieved</p>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 mt-0.5">#{result.rank}</h3>
          </div>
        </div>
      </section>

      {/* Evaluation Assessment Summary Text */}
      <section 
        className="bg-white rounded-xl sm:rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm"
        aria-labelledby="evaluation-summary-heading"
      >
        <h2 id="evaluation-summary-heading" className="text-base sm:text-lg font-bold text-slate-900 mb-3">
          Evaluation Summary
        </h2>
        <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
          {result.summary}
        </p>
      </section>

      {/* Quick Interactive Actions Row */}
      <nav 
        className="bg-white rounded-xl sm:rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm"
        aria-labelledby="quick-actions-heading"
      >
        <h2 id="quick-actions-heading" className="text-base sm:text-lg font-bold text-slate-900 mb-4">
          Quick Actions
        </h2>

        <div className="flex flex-col sm:flex-row flex-wrap gap-3">
          <button
            onClick={handleViewAnswers}
            className="w-full sm:w-auto text-center px-4 py-2.5 bg-blue-600 text-white font-medium text-sm rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 min-h-[44px]"
          >
            View Candidate Answers
          </button>

          <button className="w-full sm:w-auto text-center px-4 py-2.5 border border-slate-200 bg-white text-slate-700 font-medium text-sm rounded-lg hover:bg-slate-50 active:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 min-h-[44px]">
            Download PDF Report
          </button>

          <button className="w-full sm:w-auto text-center px-4 py-2.5 border border-slate-200 bg-white text-slate-700 font-medium text-sm rounded-lg hover:bg-slate-50 active:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 min-h-[44px]">
            Export Result
          </button>
        </div>
      </nav>
    </main>
  );
};

export default ResultDetails;