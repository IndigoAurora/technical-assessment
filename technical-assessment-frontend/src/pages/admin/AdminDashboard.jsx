import React, { useEffect, useState } from "react";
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

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const dashboardRes = await axios.get(
        "http://127.0.0.1:8000/api/admin/dashboard"
      );

      const candidatesRes = await axios.get(
        "http://127.0.0.1:8000/api/admin/candidates"
      );

      setDashboardStats(dashboardRes.data);

      setRecentCandidates(
        candidatesRes.data.data?.slice(0, 5) || []
      );
    } catch (error) {
      console.error("Dashboard API Error:", error);
    }
  };

  return (
    <div className="flex-1 bg-[#F8FAFC] px-8 pt-3 pb-6">
      {/* Page Content Greeting Header */}
      <div className="mb-4">
        <h1 className="text-[34px] font-extrabold text-[#081B4B] flex items-center gap-2 leading-none">
          Welcome back, Admin! <span>👋</span>
        </h1>
        <p className="text-slate-500 mt-0.5 text-base">
          Manage assessments, candidates, monitoring and reports.
        </p>
      </div>

      {/* Top Section Layout: Three Analytical Counters + Today's Activity */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        {/* Total Candidates Block */}
        <div
          onClick={() => navigate("/admin/candidates")}
          className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs flex flex-col justify-between cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
        >
          <div>
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center">
                <Users className="text-blue-600" size={22} />
              </div>
              <div className="text-[11px] font-bold text-blue-600 flex items-center gap-1 mt-1">
                <span className="text-sm font-normal">{dashboardStats.today_candidates}</span> added today
              </div>
            </div>
            <p className="text-sm font-semibold text-slate-800 mt-4">
              Total Candidates
            </p>
            <h2 className="text-3xl font-black text-slate-800 mt-1">
              {dashboardStats.total_candidates}
            </h2>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate("/admin/candidates");
            }}
            className="mt-6 w-full py-2.5 rounded-xl border border-blue-50 text-xs font-bold text-blue-600 hover:bg-blue-50/50 transition flex items-center justify-center gap-1"
          >
            View Candidates <ArrowRight size={14} />
          </button>
        </div>

        {/* Total Assessments Block */}
        <div
          onClick={() => navigate("/admin/assessments")}
          className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs flex flex-col justify-between cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
        >
          <div>
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center">
                <FileText className="text-emerald-600" size={22} />
              </div>
              <div className="text-[11px] font-bold text-emerald-600 flex items-center gap-1.5 mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span>  active assessments
              </div>
            </div>
            <p className="text-base font-semibold text-slate-900 mt-4">
              Total Assessments
            </p>
            <h2 className="text-3xl font-black text-slate-800 mt-1">
              {dashboardStats.total_assessments}
            </h2>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate("/admin/assessments");
            }}
            className="mt-6 w-full py-2.5 rounded-xl border border-emerald-50 text-xs font-bold text-emerald-600 hover:bg-emerald-50/50 transition flex items-center justify-center gap-1"
          >
            View Assessments <ArrowRight size={14} />
          </button>
        </div>

        {/* Total Questions Block */}
        <div
          onClick={() => navigate("/admin/questions")}
          className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs flex flex-col justify-between cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
        >
          <div>
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center">
                <BookOpen className="text-purple-600" size={22} />
              </div>
              <div className="text-[11px] font-bold text-purple-600 flex items-center gap-1 mt-1">
                <span className="text-sm font-normal">{dashboardStats.today_questions}</span>  added today
              </div>
            </div>
            <p className="text-base font-semibold text-slate-900 mt-4">
              Total Questions
            </p>
            <h2 className="text-3xl font-black text-slate-800 mt-1">
              {dashboardStats.total_questions}
            </h2>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate("/admin/questions");
            }}
            className="mt-6 w-full py-2.5 rounded-xl border border-purple-50 text-xs font-bold text-purple-600 hover:bg-purple-50/50 transition flex items-center justify-center gap-1"
          >
            View Questions <ArrowRight size={14} />
          </button>
        </div>

        {/* Today's Activity Dark Blue Dashboard Module */}
        <div className="bg-gradient-to-br from-[#081B4B] to-[#112F76] text-white rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <h3 className="font-bold text-base text-white/95">
            Today's Activity
          </h3>
          <div className="mt-4 space-y-3 text-xs">
            <div className="flex justify-between items-center text-slate-300">
              <div className="flex items-center gap-2">
                <Users size={14} className="opacity-60" />
                <span>Candidates Added</span>
              </div>
              <span className="font-bold text-white text-sm">
                {dashboardStats.today_candidates}
              </span>
            </div>
            <div className="flex justify-between items-center text-slate-300">
              <div className="flex items-center gap-2">
                <FileText size={14} className="opacity-60" />
                <span>Assessments Created</span>
              </div>
              <span className="font-bold text-white text-sm">
                {dashboardStats.today_assessments}
              </span>
            </div>
            <div className="flex justify-between items-center text-slate-300">
              <div className="flex items-center gap-2">
                <BookOpen size={14} className="opacity-60" />
                <span>Questions Added</span>
              </div>
              <span className="font-bold text-white text-sm">
                {dashboardStats.today_questions}
              </span>
            </div>
            <div className="flex justify-between items-center text-slate-300">
              <div className="flex items-center gap-2">
                <ShieldAlert size={14} className="opacity-60" />
                <span>Violations Detected</span>
              </div>
              <span className="font-bold text-white text-sm">
                {dashboardStats.violations_today}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Structural Layout Blocks: Recent Table Grid + Action Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Candidates Live Database Snippet */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center p-6 pb-4">
              <h2 className="text-base font-bold text-slate-800">
                Recently Added Candidates
              </h2>
              <button className="text-xs font-bold px-3 py-1.5 bg-slate-50 text-blue-600 rounded-xl hover:bg-slate-100 transition">
                View All
              </button>
            </div>

            <div className="overflow-x-auto">
              {recentCandidates.length === 0 ? (
                <div className="text-center p-6 text-xs text-slate-500 font-medium">
                  No records found
                </div>
              ) : (
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F8FAFC] text-slate-400 text-[10px] font-bold uppercase tracking-wider border-b border-slate-50">
                    <tr>
                      <th className="py-3 px-6">Candidate</th>
                      <th className="py-3 px-4">Email</th>
                      <th className="py-3 px-4">Added On</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-6 text-right">Actions</th>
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
                              <p className="font-bold text-slate-800 text-xs">
                                {candidate.name}
                              </p>
                              <p className="text-[10px] text-slate-400 font-medium mt-0.5">
                                Candidate
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-slate-500 font-medium">
                          {candidate.email}
                        </td>
                        <td className="py-3.5 px-4 text-slate-500 font-medium">
                          {candidate.date || new Date(candidate.created_at).toLocaleDateString()}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="bg-emerald-50 text-emerald-600 font-bold px-2.5 py-1 rounded-md text-[10px]">
                            {candidate.status || 'Active'}
                          </span>
                        </td>
                        <td className="py-3.5 px-6 text-right">
                          <button className="text-slate-400 hover:text-slate-600 transition">
                            <MoreVertical size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>

        {/* Quick Action Navigation Grid Interface Panel */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
          <h2 className="text-base font-bold text-slate-800 mb-5">
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {/* Add Candidate */}
            <button className="group p-4 rounded-2xl border border-slate-100 hover:border-blue-100 text-left bg-[#F8FAFC] hover:bg-white transition shadow-2xs hover:shadow-md flex flex-col justify-between min-h-[105px]">
              <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <UserPlus size={16} />
              </div>
              <div className="mt-3">
                <h3 className="font-bold text-xs text-slate-800 flex items-center justify-between w-full">
                  Add Candidate
                  <span className="text-slate-300 group-hover:translate-x-0.5 transition text-[10px]">➔</span>
                </h3>
                <p className="text-[10px] text-slate-400 mt-0.5 font-medium">Create new candidate</p>
              </div>
            </button>

            {/* Add Assessment */}
            <button className="group p-4 rounded-2xl border border-slate-100 hover:border-emerald-100 text-left bg-[#F8FAFC] hover:bg-white transition shadow-2xs hover:shadow-md flex flex-col justify-between min-h-[105px]">
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <PlusCircle size={16} />
              </div>
              <div className="mt-3">
                <h3 className="font-bold text-xs text-slate-800 flex items-center justify-between w-full">
                  Add Assessment
                  <span className="text-slate-300 group-hover:translate-x-0.5 transition text-[10px]">➔</span>
                </h3>
                <p className="text-[10px] text-slate-400 mt-0.5 font-medium">Create new assessment</p>
              </div>
            </button>

            {/* Add Question */}
            <button className="group p-4 rounded-2xl border border-slate-100 hover:border-amber-100 text-left bg-[#F8FAFC] hover:bg-white transition shadow-2xs hover:shadow-md flex flex-col justify-between min-h-[105px]">
              <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center">
                <BookOpen size={16} />
              </div>
              <div className="mt-3">
                <h3 className="font-bold text-xs text-slate-800 flex items-center justify-between w-full">
                  Add Question
                  <span className="text-slate-300 group-hover:translate-x-0.5 transition text-[10px]">➔</span>
                </h3>
                <p className="text-[10px] text-slate-400 mt-0.5 font-medium">Add questions to bank</p>
              </div>
            </button>

            {/* Live Monitoring */}
            <button className="group p-4 rounded-2xl border border-slate-100 hover:border-purple-100 text-left bg-[#F8FAFC] hover:bg-white transition shadow-2xs hover:shadow-md flex flex-col justify-between min-h-[105px]">
              <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <Monitor size={16} />
              </div>
              <div className="mt-3">
                <h3 className="font-bold text-xs text-slate-800 flex items-center justify-between w-full">
                  Live Monitoring
                  <span className="text-slate-300 group-hover:translate-x-0.5 transition text-[10px]">➔</span>
                </h3>
                <p className="text-[10px] text-slate-400 mt-0.5 font-medium">Monitor live sessions</p>
              </div>
            </button>

            {/* View Violations */}
            <button className="group p-4 rounded-2xl border border-slate-100 hover:border-red-100 text-left bg-[#F8FAFC] hover:bg-white transition shadow-2xs hover:shadow-md flex flex-col justify-between min-h-[105px]">
              <div className="w-8 h-8 rounded-xl bg-red-50 text-red-500 flex items-center justify-center">
                <ShieldAlert size={16} />
              </div>
              <div className="mt-3">
                <h3 className="font-bold text-xs text-slate-800 flex items-center justify-between w-full">
                  View Violations
                  <span className="text-slate-300 group-hover:translate-x-0.5 transition text-[10px]">➔</span>
                </h3>
                <p className="text-[10px] text-slate-400 mt-0.5 font-medium">Review system alerts</p>
              </div>
            </button>

            {/* Generate Report */}
            <button className="group p-4 rounded-2xl border border-slate-100 hover:border-orange-100 text-left bg-[#F8FAFC] hover:bg-white transition shadow-2xs hover:shadow-md flex flex-col justify-between min-h-[105px]">
              <div className="w-8 h-8 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center">
                <FileBarChart size={16} />
              </div>
              <div className="mt-3">
                <h3 className="font-bold text-xs text-slate-800 flex items-center justify-between w-full">
                  Generate Report
                  <span className="text-slate-300 group-hover:translate-x-0.5 transition text-[10px]">➔</span>
                </h3>
                <p className="text-[10px] text-slate-400 mt-0.5 font-medium">Export detailed reports</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* System Overview Bottom Informational Row */}
      <div>
        <h2 className="text-base font-bold text-slate-800 mb-4">
          System Overview
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Active Candidates Component */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Users size={18} />
            </div>
            <div>
              <h4 className="text-xl font-black text-slate-800 leading-none">
                {dashboardStats.total_candidates}
              </h4>
              <p className="text-sm font-semibold text-slate-900 mt-1">Active Candidates</p>
              <p className="text-[10px] text-slate-400 font-medium leading-tight mt-0.5">Candidates currently in the system</p>
            </div>
          </div>

          {/* Active Assessments Component */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <FileText size={18} />
            </div>
            <div>
              <h4 className="text-xl font-black text-slate-800 leading-none">
                {dashboardStats.total_assessments}
              </h4>
              <p className="text-[11px] font-bold text-slate-700 mt-1">Active Assessments</p>
              <p className="text-[10px] text-slate-400 font-medium leading-tight mt-0.5">Assessments currently running</p>
            </div>
          </div>

          {/* Question Bank Component */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
              <BookOpen size={18} />
            </div>
            <div>
              <h4 className="text-xl font-black text-slate-800 leading-none">
                {dashboardStats.total_questions}
              </h4>
              <p className="text-[11px] font-bold text-slate-700 mt-1">Question Bank</p>
              <p className="text-[10px] text-slate-400 font-medium leading-tight mt-0.5">Total questions in bank</p>
            </div>
          </div>

          {/* Violations Today Component */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-red-500 flex items-center justify-center shrink-0">
              <ShieldAlert size={18} />
            </div>
            <div>
              <h4 className="text-xl font-black text-slate-800 leading-none">
                {dashboardStats.violations_today}
              </h4>
              <p className="text-[11px] font-bold text-slate-700 mt-1">Violations Today</p>
              <p className="text-[10px] text-slate-400 font-medium leading-tight mt-0.5">Alerts detected today</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;