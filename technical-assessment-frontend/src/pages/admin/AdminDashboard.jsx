import React, { useEffect, useState, useCallback, useMemo } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Users,
  FileText,
  BookOpen,
  UserPlus,
  PlusCircle,
  Monitor,
  ShieldAlert,
  FileBarChart,
  MoreVertical,
  ArrowRight,
} from "lucide-react";

// Toggle flag to use mock demo data when the backend is not ready
const USE_FAKE_DATA = true;

// Sub-component for individual Quick Action item to improve rendering scope
const QuickActionButton = React.memo(({ icon: Icon, title, subtitle, colorClass, onClick }) => (
  <button
    onClick={onClick}
    className={`group p-4 rounded-2xl border border-slate-100 hover:border-${colorClass}-100 text-left bg-[#F8FAFC] hover:bg-white transition shadow-2xs hover:shadow-md flex flex-col justify-between min-h-[105px] focus:outline-hidden focus:ring-2 focus:ring-blue-500`}
    aria-label={`${title} - ${subtitle}`}
  >
    <div className={`w-8 h-8 rounded-xl bg-${colorClass}-50 text-${colorClass}-600 flex items-center justify-center`}>
      <Icon size={16} aria-hidden="true" />
    </div>
    <div className="mt-3 w-full">
      <h3 className="font-bold text-xs text-slate-800 flex items-center justify-between w-full">
        {title}
        <span className="text-slate-300 group-hover:translate-x-0.5 transition text-[10px]" aria-hidden="true">➔</span>
      </h3>
      <p className="text-[10px] text-slate-400 mt-0.5 font-medium">{subtitle}</p>
    </div>
  </button>
));
QuickActionButton.displayName = "QuickActionButton";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [dashboardStats, setDashboardStats] = useState({
    total_candidates: 0,
    total_assessments: 0,
    total_questions: 0,
    today_candidates: 0,
    today_assessments: 0,
    today_questions: 0,
    violations_today: 0,
  });

  const [recentCandidates, setRecentCandidates] = useState([]);

  const fetchDashboardData = useCallback(async () => {
    if (USE_FAKE_DATA) {
      setDashboardStats({
        total_candidates: 24,
        total_assessments: 8,
        total_questions: 156,
        today_candidates: 3,
        today_assessments: 1,
        today_questions: 12,
        violations_today: 4,
      });

      setRecentCandidates([
        {
          id: "CAN-001",
          name: "Priya Sharma",
          email: "priya.sharma@gmail.com",
          date: "04 Jul 2026",
          status: "Active",
          initial: "P",
          initialBg: "bg-blue-100 text-blue-700",
        },
        {
          id: "CAN-002",
          name: "Rahul Verma",
          email: "rahul.verma@gmail.com",
          date: "04 Jul 2026",
          status: "Active",
          initial: "R",
          initialBg: "bg-emerald-100 text-emerald-700",
        },
        {
          id: "CAN-003",
          name: "Neha Singh",
          email: "neha.singh@gmail.com",
          date: "03 Jul 2026",
          status: "Completed",
          initial: "N",
          initialBg: "bg-purple-100 text-purple-700",
        },
      ]);
      return;
    }

    try {
      const [dashboardRes, candidatesRes] = await Promise.all([
        axios.get("http://127.0.0.1:8000/api/admin/dashboard"),
        axios.get("http://127.0.0.1:8000/api/admin/candidates")
      ]);

      setDashboardStats(dashboardRes.data);
      setRecentCandidates(candidatesRes.data.data?.slice(0, 5) || []);
    } catch (error) {
      console.error("Dashboard API Error:", error);
      // Fallback architecture to keep screen operational
      setDashboardStats({
        total_candidates: 24,
        total_assessments: 8,
        total_questions: 156,
        today_candidates: 3,
        today_assessments: 1,
        today_questions: 12,
        violations_today: 4,
      });
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  // Handle analytical panel clicks gracefully via keyboard or click actions
  const handleNavigation = useCallback((path) => {
    navigate(path);
  }, [navigate]);

  return (
    <main className="flex-1 bg-[#F8FAFC] px-4 sm:px-6 lg:px-8 pt-4 pb-8 w-full max-w-full overflow-x-hidden">
      {/* Page Content Greeting Header */}
      <header className="mb-6">
        <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#081B4B] flex flex-wrap items-center gap-2 leading-tight">
          Welcome back, Admin! <span role="img" aria-label="Waving hand">👋</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-500 mt-1">
          Manage assessments, candidates, monitoring and reports.
        </p>
      </header>

      {/* Top Section Layout: Three Analytical Counters + Today's Activity */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-6" aria-label="Statistical Overview">
        {/* Total Candidates Block */}
        <div
          onClick={() => handleNavigation("/admin/candidates/all")}
          onKeyDown={(e) => e.key === 'Enter' && handleNavigation("/admin/candidates/all")}
          role="button"
          tabIndex={0}
          className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-xs flex flex-col justify-between cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
          aria-label={`Total Candidates: ${dashboardStats.total_candidates}. ${dashboardStats.today_candidates} added today.`}
        >
          <div>
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center">
                <Users className="text-blue-600" size={22} aria-hidden="true" />
              </div>
              <div className="text-[11px] font-bold text-blue-600 flex items-center gap-1 mt-1">
                <span className="text-sm font-normal">{dashboardStats.today_candidates}</span> added today
              </div>
            </div>
            <p className="text-sm font-semibold text-slate-800 mt-4">Total Candidates</p>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-800 mt-1">{dashboardStats.total_candidates}</h2>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNavigation("/admin/candidates/all");
            }}
            className="mt-6 w-full py-2.5 rounded-xl border border-blue-50 text-xs font-bold text-blue-600 hover:bg-blue-50/50 transition flex items-center justify-center gap-1 focus:outline-hidden"
          >
            View Candidates <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>

        {/* Total Assessments Block */}
        <div
          onClick={() => handleNavigation("/admin/assessments")}
          onKeyDown={(e) => e.key === 'Enter' && handleNavigation("/admin/assessments")}
          role="button"
          tabIndex={0}
          className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-xs flex flex-col justify-between cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
          aria-label={`Total Assessments: ${dashboardStats.total_assessments}.`}
        >
          <div>
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center">
                <FileText className="text-emerald-600" size={22} aria-hidden="true" />
              </div>
              <div className="text-[11px] font-bold text-emerald-600 flex items-center gap-1.5 mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" aria-hidden="true"></span> active assessments
              </div>
            </div>
            <p className="text-sm font-semibold text-slate-900 mt-4">Total Assessments</p>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-800 mt-1">{dashboardStats.total_assessments}</h2>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNavigation("/admin/assessments");
            }}
            className="mt-6 w-full py-2.5 rounded-xl border border-emerald-50 text-xs font-bold text-emerald-600 hover:bg-emerald-50/50 transition flex items-center justify-center gap-1 focus:outline-hidden"
          >
            View Assessments <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>

        {/* Total Questions Block */}
        <div
          onClick={() => handleNavigation("/admin/questions")}
          onKeyDown={(e) => e.key === 'Enter' && handleNavigation("/admin/questions")}
          role="button"
          tabIndex={0}
          className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-xs flex flex-col justify-between cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
          aria-label={`Total Questions: ${dashboardStats.total_questions}. ${dashboardStats.today_questions} added today.`}
        >
          <div>
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center">
                <BookOpen className="text-purple-600" size={22} aria-hidden="true" />
              </div>
              <div className="text-[11px] font-bold text-purple-600 flex items-center gap-1 mt-1">
                <span className="text-sm font-normal">{dashboardStats.today_questions}</span> added today
              </div>
            </div>
            <p className="text-sm font-semibold text-slate-900 mt-4">Total Questions</p>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-800 mt-1">{dashboardStats.total_questions}</h2>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNavigation("/admin/questions");
            }}
            className="mt-6 w-full py-2.5 rounded-xl border border-purple-50 text-xs font-bold text-purple-600 hover:bg-purple-50/50 transition flex items-center justify-center gap-1 focus:outline-hidden"
          >
            View Questions <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>

        {/* Today's Activity Dashboard Module */}
        <div className="bg-gradient-to-br from-[#081B4B] to-[#112F76] text-white rounded-3xl p-5 sm:p-6 shadow-sm flex flex-col justify-between">
          <h3 className="font-bold text-base text-white/95">Today's Activity</h3>
          <div className="mt-4 space-y-3 text-xs">
            <div className="flex justify-between items-center text-slate-300">
              <div className="flex items-center gap-2">
                <Users size={14} className="opacity-60" aria-hidden="true" />
                <span>Candidates Added</span>
              </div>
              <span className="font-bold text-white text-sm">{dashboardStats.today_candidates}</span>
            </div>
            <div className="flex justify-between items-center text-slate-300">
              <div className="flex items-center gap-2">
                <FileText size={14} className="opacity-60" aria-hidden="true" />
                <span>Assessments Created</span>
              </div>
              <span className="font-bold text-white text-sm">{dashboardStats.today_assessments}</span>
            </div>
            <div className="flex justify-between items-center text-slate-300">
              <div className="flex items-center gap-2">
                <BookOpen size={14} className="opacity-60" aria-hidden="true" />
                <span>Questions Added</span>
              </div>
              <span className="font-bold text-white text-sm">{dashboardStats.today_questions}</span>
            </div>
            <div className="flex justify-between items-center text-slate-300">
              <div className="flex items-center gap-2">
                <ShieldAlert size={14} className="opacity-60" aria-hidden="true" />
                <span>Violations Detected</span>
              </div>
              <span className="font-bold text-white text-sm">{dashboardStats.violations_today}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Structural Layout Blocks: Recent Table Grid + Action Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Candidates Database View Container */}
        <section className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col justify-between" aria-label="Recent Enrollments">
          <div>
            <div className="flex justify-between items-center p-4 sm:p-6 pb-4">
              <h2 className="text-base font-bold text-slate-800">Recently Added Candidates</h2>
              <button 
                onClick={() => handleNavigation("/admin/candidates")}
                className="text-xs font-bold px-3 py-1.5 bg-slate-50 text-blue-600 rounded-xl hover:bg-slate-100 transition focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              >
                View All
              </button>
            </div>

            {/* Optimized Scroll and Responsive Mobile List Representation */}
            <div className="w-full overflow-x-auto touch-pan-x">
              {recentCandidates.length === 0 ? (
                <div className="text-center p-6 text-xs text-slate-500 font-medium">No records found</div>
              ) : (
                <>
                  {/* Desktop and Tablet View */}
                  <table className="w-full text-left text-xs min-w-[500px] hidden sm:table">
                    <thead className="bg-[#F8FAFC] text-slate-400 text-[10px] font-bold uppercase tracking-wider border-b border-slate-50">
                      <tr>
                        <th className="py-3 px-6" scope="col">Candidate</th>
                        <th className="py-3 px-4" scope="col">Email</th>
                        <th className="py-3 px-4" scope="col">Added On</th>
                        <th className="py-3 px-4" scope="col">Status</th>
                        <th className="py-3 px-6 text-right" scope="col">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100/60">
                      {recentCandidates.map((candidate) => (
                        <tr key={candidate.id} className="hover:bg-slate-50/40 transition-colors">
                          <td className="py-3.5 px-6">
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-full font-bold text-xs flex items-center justify-center shadow-2xs ${candidate.initialBg || 'bg-slate-100 text-slate-600'}`}>
                                {candidate.initial || candidate.name?.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <p className="font-bold text-slate-800 text-xs">{candidate.name}</p>
                                <p className="text-[10px] text-slate-400 font-medium mt-0.5">ID: {candidate.id}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-slate-500 font-medium">{candidate.email}</td>
                          <td className="py-3.5 px-4 text-slate-500 font-medium">{candidate.date}</td>
                          <td className="py-3.5 px-4">
                            <span className="bg-emerald-50 text-emerald-600 font-bold px-2.5 py-1 rounded-md text-[10px]">
                              {candidate.status || 'Active'}
                            </span>
                          </td>
                          <td className="py-3.5 px-6 text-right">
                            <div className="relative group inline-block">
                              <button 
                                className="text-slate-400 hover:text-slate-600 transition p-1 focus:outline-hidden focus:ring-2 focus:ring-blue-500 rounded-md"
                                aria-label={`Actions for ${candidate.name}`}
                              >
                                <MoreVertical size={14} />
                              </button>
                              <div className="absolute right-0 top-6 hidden group-hover:block group-focus-within:block z-20">
                                <div className="bg-white border border-slate-200 rounded-xl shadow-lg py-2 min-w-[180px]">
                                  <button
                                    onClick={() => handleNavigation(`/admin/candidates/${candidate.id}`)}
                                    className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors focus:bg-slate-50 focus:outline-hidden"
                                  >
                                    View Full Profile
                                  </button>
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {/* Fallback Mobile Stack Cards (for screens down to 320px) */}
                  <div className="sm:hidden divide-y divide-slate-100 p-4 pt-0">
                    {recentCandidates.map((candidate) => (
                      <div key={candidate.id} className="py-3.5 flex flex-col gap-2">
                        <div className="flex justify-between items-start">
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full font-bold text-xs flex items-center justify-center ${candidate.initialBg || 'bg-slate-100 text-slate-600'}`}>
                              {candidate.initial || candidate.name?.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <h3 className="font-bold text-slate-800 text-xs">{candidate.name}</h3>
                              <p className="text-[10px] text-slate-400 font-medium">ID: {candidate.id}</p>
                            </div>
                          </div>
                          <span className="bg-emerald-50 text-emerald-600 font-bold px-2 py-0.5 rounded-md text-[10px]">
                            {candidate.status || 'Active'}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 space-y-0.5 pl-11">
                          <p><span className="font-medium text-slate-400">Email:</span> {candidate.email}</p>
                          <p><span className="font-medium text-slate-400">Date:</span> {candidate.date}</p>
                        </div>
                        <div className="flex justify-end pl-11 mt-1">
                          <button
                            onClick={() => handleNavigation(`/admin/candidates/${candidate.id}`)}
                            className="text-xs text-blue-600 font-semibold py-1 px-3 border border-slate-100 rounded-lg bg-slate-50 hover:bg-slate-100"
                          >
                            View Profile
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Quick Action Navigation Grid Interface Panel */}
        <section className="bg-white rounded-3xl border border-slate-100 shadow-sm p-5 sm:p-6" aria-label="Control Tools">
          <h2 className="text-base font-bold text-slate-800 mb-5">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <QuickActionButton icon={UserPlus} title="Add Candidate" subtitle="Create new candidate" colorClass="blue" onClick={() => handleNavigation("/admin/candidates/new")} />
            <QuickActionButton icon={PlusCircle} title="Add Assessment" subtitle="Create new assessment" colorClass="emerald" onClick={() => handleNavigation("/admin/assessments/new")} />
            <QuickActionButton icon={BookOpen} title="Add Question" subtitle="Add questions to bank" colorClass="amber" onClick={() => handleNavigation("/admin/questions/new")} />
            <QuickActionButton icon={Monitor} title="Live Monitoring" subtitle="Monitor live sessions" colorClass="purple" onClick={() => handleNavigation("/admin/live-monitoring")} />
            <QuickActionButton icon={ShieldAlert} title="View Violations" subtitle="Review system alerts" colorClass="red" onClick={() => handleNavigation("/admin/violations")} />
            <QuickActionButton icon={FileBarChart} title="Generate Report" subtitle="Export detailed reports" colorClass="orange" onClick={() => handleNavigation("/admin/reports")} />
          </div>
        </section>
      </div>

      {/* System Overview Bottom Informational Row */}
      <section aria-label="System Metrics Summary">
        <h2 className="text-base font-bold text-slate-800 mb-4">System Overview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* Active Candidates Component */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Users size={18} aria-hidden="true" />
            </div>
            <div>
              <p className="text-xl font-black text-slate-800 leading-none">{dashboardStats.total_candidates}</p>
              <h3 className="text-sm font-semibold text-slate-900 mt-1">Active Candidates</h3>
              <p className="text-[10px] text-slate-400 font-medium leading-tight mt-0.5">Candidates currently in the system</p>
            </div>
          </div>

          {/* Active Assessments Component */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <FileText size={18} aria-hidden="true" />
            </div>
            <div>
              <p className="text-xl font-black text-slate-800 leading-none">{dashboardStats.total_assessments}</p>
              <h3 className="text-sm font-semibold text-slate-900 mt-1">Active Assessments</h3>
              <p className="text-[10px] text-slate-400 font-medium leading-tight mt-0.5">Assessments currently running</p>
            </div>
          </div>

          {/* Question Bank Component */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
              <BookOpen size={18} aria-hidden="true" />
            </div>
            <div>
              <p className="text-xl font-black text-slate-800 leading-none">{dashboardStats.total_questions}</p>
              <h3 className="text-sm font-semibold text-slate-900 mt-1">Question Bank</h3>
              <p className="text-[10px] text-slate-400 font-medium leading-tight mt-0.5">Total questions in bank</p>
            </div>
          </div>

          {/* Violations Today Component */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-red-500 flex items-center justify-center shrink-0">
              <ShieldAlert size={18} aria-hidden="true" />
            </div>
            <div>
              <p className="text-xl font-black text-slate-800 leading-none">{dashboardStats.violations_today}</p>
              <h3 className="text-sm font-semibold text-slate-900 mt-1">Violations Today</h3>
              <p className="text-[10px] text-slate-400 font-medium leading-tight mt-0.5">Alerts detected today</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AdminDashboard;