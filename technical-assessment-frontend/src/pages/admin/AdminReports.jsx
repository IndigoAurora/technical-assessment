import React, { useMemo } from "react";
import {
  Users,
  FileText,
  CheckCircle,
  Clock,
  TrendingUp,
  Award,
  Activity,
} from "lucide-react";

// Move static configurations outside the component footprint to avoid memory re-allocations on re-render
const STATS_CONFIG = [
  {
    title: "Total Candidates",
    value: "124",
    icon: Users,
    color: "text-blue-700", // Upgraded for 4.5:1 color contrast ratio compliance
    bg: "bg-blue-50",
  },
  {
    title: "Total Assessments",
    value: "18",
    icon: FileText,
    color: "text-purple-700", // Upgraded contrast
    bg: "bg-purple-50",
  },
  {
    title: "Pass Rate",
    value: "82%",
    icon: CheckCircle,
    color: "text-green-700", // Upgraded contrast
    bg: "bg-green-50",
  },
  {
    title: "Average Score",
    value: "76%",
    icon: TrendingUp,
    color: "text-orange-700", // Upgraded contrast
    bg: "bg-orange-50",
  },
];

const TOP_CANDIDATES = [
  { name: "Priya Sharma", role: "Frontend Developer", score: "95%" },
  { name: "Rahul Verma", role: "React Developer", score: "91%" },
  { name: "Neha Singh", role: "UI/UX Designer", score: "89%" },
  { name: "Amit Kumar", role: "Backend Developer", score: "87%" },
];

const ASSESSMENTS = [
  { name: "Frontend Developer Test", assigned: 25, completed: 21, avgScore: "81%" },
  { name: "React Assessment", assigned: 18, completed: 15, avgScore: "77%" },
  { name: "JavaScript Assessment", assigned: 22, completed: 19, avgScore: "84%" },
];

const RECENT_ACTIVITY = [
  "Priya Sharma completed Frontend Assessment",
  "Rahul Verma assigned React Assessment",
  "Neha Singh result generated",
  "Amit Kumar completed JavaScript Assessment",
  "Assessment report exported by Admin",
];

const RECENT_RESULTS = [
  { candidate: "Priya Sharma", assessment: "Frontend Test", score: "95%", status: "Pass" },
  { candidate: "Rahul Verma", assessment: "React Assessment", score: "91%", status: "Pass" },
  { candidate: "Neha Singh", assessment: "UI Assessment", score: "89%", status: "Pass" },
  { candidate: "Rohit Gupta", assessment: "Python Assessment", score: "58%", status: "Fail" },
];

const AdminReports = () => {
  // Prevent any future accidental computation spikes
  const stats = useMemo(() => STATS_CONFIG, []);
  const topCandidates = useMemo(() => TOP_CANDIDATES, []);
  const assessments = useMemo(() => ASSESSMENTS, []);
  const recentActivity = useMemo(() => RECENT_ACTIVITY, []);
  const recentResults = useMemo(() => RECENT_RESULTS, []);

  return (
    <main className="p-4 sm:p-6 bg-slate-50 min-h-screen space-y-6" aria-labelledby="page-title">
      {/* Header with SEO semantic structure */}
      <header className="border-b border-slate-200 pb-4">
        <h1 id="page-title" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Reports
        </h1>
        <p className="text-sm sm:text-base text-slate-500 mt-1">
          Analytics and performance overview for the SHNOOR Assessment System
        </p>
      </header>

      {/* Stats Cards Grid - Highly responsive grid layout scales cleanly from 320px up to 1440px+ */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5" aria-label="Key Metrics Summary">
        {stats.map((item, index) => {
          const Icon = item.icon;
          return (
            <article
              key={index}
              className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex items-center justify-between shadow-sm transition-transform duration-200 hover:scale-[1.01]"
            >
              <div>
                <p className="text-xs sm:text-sm font-medium text-slate-500 tracking-wide uppercase">
                  {item.title}
                </p>
                <p className="text-2xl sm:text-3xl font-extrabold mt-1 text-slate-900">
                  {item.value}
                </p>
              </div>
              <div
                className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${item.bg}`}
                aria-hidden="true"
              >
                <Icon size={20} className={item.color} />
              </div>
            </article>
          );
        })}
      </section>

      {/* Executive Summary */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm" aria-labelledby="summary-title">
        <div className="flex items-center gap-2 mb-3">
          <Award size={20} className="text-blue-700 flex-shrink-0" aria-hidden="true" />
          <h2 id="summary-title" className="text-base sm:text-lg font-bold text-slate-900">
            Executive Summary
          </h2>
        </div>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-4xl">
          Candidate performance remains strong across all assessments. Pass rate has reached 82% with an
          average score of 76%. Frontend Developer Test continues to show the highest completion rate and
          best candidate performance overall.
        </p>
      </section>

      {/* Dual Column Layout - Responsive Flex/Grid flow */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Candidates Block */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm" aria-labelledby="top-candidates-title">
          <div className="p-4 sm:p-5 border-b border-slate-100">
            <h2 id="top-candidates-title" className="font-bold text-base sm:text-lg text-slate-900">
              Top Performing Candidates
            </h2>
          </div>
          <div className="divide-y divide-slate-100">
            {topCandidates.map((candidate, index) => (
              <div key={index} className="p-4 flex items-center justify-between transition-colors hover:bg-slate-50/50">
                <div className="min-w-0 pr-3">
                  <h3 className="font-semibold text-sm sm:text-base text-slate-800 truncate">
                    {candidate.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 truncate">
                    {candidate.role}
                  </p>
                </div>
                <div className="text-green-700 font-bold text-base sm:text-lg flex-shrink-0" aria-label={`Score: ${candidate.score}`}>
                  {candidate.score}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Activity Timeline */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm" aria-labelledby="activity-title">
          <div className="p-4 sm:p-5 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Activity size={18} className="text-purple-700 flex-shrink-0" aria-hidden="true" />
              <h2 id="activity-title" className="font-bold text-base sm:text-lg text-slate-900">
                Recent Activity
              </h2>
            </div>
          </div>
          <div className="p-4 sm:p-5 space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start gap-3 group">
                <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-purple-50 transition-colors">
                  <Clock size={12} className="text-slate-400 group-hover:text-purple-600 transition-colors" aria-hidden="true" />
                </div>
                <span className="text-xs sm:text-sm text-slate-700 leading-normal">
                  {activity}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Assessment Statistics Table (Horizontal overflow containers prevent viewport breaks) */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden" aria-labelledby="assessments-table-title">
        <div className="p-4 sm:p-5 border-b border-slate-100">
          <h2 id="assessments-table-title" className="font-bold text-base sm:text-lg text-slate-900">
            Assessment Statistics
          </h2>
        </div>
        <div className="overflow-x-auto scrollbar-thin border-t border-slate-100">
          <table className="w-full min-w-[600px] border-collapse">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-200 text-slate-700 text-xs sm:text-sm font-semibold">
                <th scope="col" className="text-left p-4">Assessment</th>
                <th scope="col" className="text-left p-4">Assigned</th>
                <th scope="col" className="text-left p-4">Completed</th>
                <th scope="col" className="text-left p-4">Average Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm text-slate-600">
              {assessments.map((assessment, index) => (
                <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-4 font-semibold text-slate-800">{assessment.name}</td>
                  <td className="p-4">{assessment.assigned}</td>
                  <td className="p-4">{assessment.completed}</td>
                  <td className="p-4 text-green-700 font-bold">{assessment.avgScore}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recent Results Section with High Contrast Badges */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden" aria-labelledby="results-table-title">
        <div className="p-4 sm:p-5 border-b border-slate-100">
          <h2 id="results-table-title" className="font-bold text-base sm:text-lg text-slate-900">
            Recent Results
          </h2>
        </div>
        <div className="overflow-x-auto scrollbar-thin border-t border-slate-100">
          <table className="w-full min-w-[600px] border-collapse">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-200 text-slate-700 text-xs sm:text-sm font-semibold">
                <th scope="col" className="text-left p-4">Candidate</th>
                <th scope="col" className="text-left p-4">Assessment</th>
                <th scope="col" className="text-left p-4">Score</th>
                <th scope="col" className="text-left p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm text-slate-600">
              {recentResults.map((result, index) => (
                <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-4 font-medium text-slate-800">{result.candidate}</td>
                  <td className="p-4">{result.assessment}</td>
                  <td className="p-4 font-bold text-slate-900">{result.score}</td>
                  <td className="p-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide ${
                        result.status === "Pass"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {result.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
};

// React.memo wrapper prevents the component from re-rendering if parent layout contexts change without props modifications
export default React.memo(AdminReports);