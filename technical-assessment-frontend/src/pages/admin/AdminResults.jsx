import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Download,
  ChevronDown,
  Users,
  CheckCircle,
  XCircle,
  Award,
  Search,
  RotateCcw,
  Eye,
  FileText,
  MoreVertical,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

const AdminResults = () => {
  const navigate = useNavigate();

  // Filter States
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedAssessment, setSelectedAssessment] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // Dummy Result Data
  const resultList = [
    { id: "RES-001", candidateName: "Priya Sharma", email: "priya@gmail.com", assessment: "Frontend Developer Test", score: 85, status: "Passed", violations: 1, date: "Today, 10:24 AM", initial: "P", color: "bg-purple-100 text-purple-600" },
    { id: "RES-002", candidateName: "Rohit Verma", email: "rohit@gmail.com", assessment: "React Architecture Test", score: 78, status: "Passed", violations: 0, date: "Yesterday, 04:35 PM", initial: "R", color: "bg-blue-100 text-blue-600" },
    { id: "RES-003", candidateName: "Sneha Patel", email: "sneha@gmail.com", assessment: "JavaScript Core Test", score: 45, status: "Failed", violations: 4, date: "Today, 09:15 AM", initial: "S", color: "bg-orange-100 text-orange-600" },
    { id: "RES-004", candidateName: "Amit Kumar", email: "amit@gmail.com", assessment: "Frontend Developer Test", score: 65, status: "Under Review", violations: 2, date: "Jun 23, 2026, 11:20 AM", initial: "A", color: "bg-red-100 text-red-600" },
    { id: "RES-005", candidateName: "Neha Singh", email: "neha@gmail.com", assessment: "UI/UX Foundations", score: 88, status: "Passed", violations: 0, date: "Today, 08:45 AM", initial: "N", color: "bg-teal-100 text-teal-600" },
    { id: "RES-006", candidateName: "Vikram Joshi", email: "vikram@gmail.com", assessment: "Backend Node.js Test", score: 92, status: "Passed", violations: 1, date: "Jun 22, 2026, 03:10 PM", initial: "V", color: "bg-purple-100 text-purple-600" },
    { id: "RES-007", candidateName: "Karan Mehta", email: "karan@gmail.com", assessment: "Python Frameworks", score: 38, status: "Failed", violations: 5, date: "Jun 21, 2026, 01:45 PM", initial: "K", color: "bg-blue-100 text-blue-600" },
    { id: "RES-008", candidateName: "Ananya Rao", email: "ananya@gmail.com", assessment: "JavaScript Core Test", score: 71, status: "Under Review", violations: 0, date: "Jun 20, 2026, 04:15 PM", initial: "A", color: "bg-emerald-100 text-emerald-600" },
  ];

  // Dynamic Metrics Calculation
  const totalResults = resultList.length;
  const passedResults = resultList.filter((r) => r.status === "Passed").length;
  const failedResults = resultList.filter((r) => r.status === "Failed").length;
  const averageScore = totalResults > 0 
    ? Math.round(resultList.reduce((sum, r) => sum + r.score, 0) / totalResults) 
    : 0;

  // Dynamic Assessment Extract
  const assessments = [
    ...new Set(resultList.map((result) => result.assessment)),
  ];

  // Dynamic Filtering Logic
  let filteredResults = resultList;

  if (selectedStatus) {
    filteredResults = filteredResults.filter(
      (result) => result.status === selectedStatus
    );
  }

  if (selectedAssessment) {
    filteredResults = filteredResults.filter(
      (result) => result.assessment === selectedAssessment
    );
  }

  if (searchTerm) {
    filteredResults = filteredResults.filter(
      (result) =>
        result.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        result.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        result.assessment.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  return (
    <div className="p-4 pt-1 space-y-3 w-full bg-[#F8FAFC] font-sans antialiased">
      {/* Upper Main Toolbar Frame */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Results</h1>
          <p className="text-slate-400 text-[11px] font-medium mt-0">
            View and manage all assessment results
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 bg-white rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-50 transition shadow-2xs">
            <Download size={13} className="text-slate-400" />
            Export
            <ChevronDown size={11} className="text-slate-400 ml-0.5" />
          </button>
        </div>
      </div>

      {/* Analytics Summary Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-1">
        {/* Card 1: Total Results */}
        <div 
          onClick={() => setSelectedStatus("")}
          className={`bg-white rounded-xl px-5 py-4 border shadow-sm cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ${selectedStatus === "" ? "border-blue-500 ring-1 ring-blue-500/20" : "border-slate-200 hover:border-blue-400"}`}
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">{totalResults}</h2>
              <p className="text-sm font-semibold text-slate-800 mt-1">Total Results</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center">
              <Users size={22} className="text-blue-600" />
            </div>
          </div>
        </div>

        {/* Card 2: Passed Candidates */}
        <div 
          onClick={() => setSelectedStatus("Passed")}
          className={`bg-white rounded-xl px-5 py-4 border shadow-sm cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ${selectedStatus === "Passed" ? "border-emerald-500 ring-1 ring-emerald-500/20" : "border-slate-200 hover:border-emerald-400"}`}
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">{passedResults}</h2>
              <p className="text-sm font-semibold text-slate-800 mt-1">Passed Candidates</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center">
              <CheckCircle size={22} className="text-emerald-600" />
            </div>
          </div>
        </div>

        {/* Card 3: Failed Candidates */}
        <div 
          onClick={() => setSelectedStatus("Failed")}
          className={`bg-white rounded-xl px-5 py-4 border shadow-sm cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ${selectedStatus === "Failed" ? "border-red-500 ring-1 ring-red-500/20" : "border-slate-200 hover:border-red-400"}`}
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">{failedResults}</h2>
              <p className="text-sm font-semibold text-slate-800 mt-1">Failed Candidates</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center">
              <XCircle size={22} className="text-red-600" />
            </div>
          </div>
        </div>

        {/* Card 4: Average Score */}
        <div 
          onClick={() => setSelectedStatus("")}
          className="bg-white rounded-xl px-5 py-4 border border-slate-200 shadow-sm cursor-pointer hover:shadow-lg hover:-translate-y-1 hover:border-purple-400 transition-all duration-300"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">{averageScore}%</h2>
              <p className="text-sm font-semibold text-slate-800 mt-1">Average Score</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center">
              <Award size={22} className="text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Filter Options Ribbon */}
      <div className="bg-white p-2 rounded-xl border border-slate-100 shadow-3xs flex flex-wrap items-center justify-between gap-2">
        <div className="relative flex-1 min-w-[240px] max-w-sm">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, email or assessment..."
            className="w-full pl-8 pr-3 py-1.5 bg-slate-50/50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:bg-white placeholder-slate-400 text-slate-700 font-medium"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 font-medium cursor-pointer hover:bg-slate-50 focus:outline-none"
          >
            <option value="">All Status</option>
            <option value="Passed">Passed</option>
            <option value="Failed">Failed</option>
            <option value="Under Review">Under Review</option>
          </select>

          <select
            value={selectedAssessment}
            onChange={(e) => setSelectedAssessment(e.target.value)}
            className="px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 font-medium cursor-pointer hover:bg-slate-50 focus:outline-none"
          >
            <option value="">All Assessments</option>
            {assessments.map((assessment) => (
              <option key={assessment} value={assessment}>
                {assessment}
              </option>
            ))}
          </select>

          <div className="h-5 w-px bg-slate-200/60 mx-0.5"></div>
          
          <button
            onClick={() => {
              setSelectedStatus("");
              setSelectedAssessment("");
              setSearchTerm("");
            }}
            className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 px-1 py-1.5"
          >
            <RotateCcw size={12} />
            Reset
          </button>
        </div>
      </div>

      {/* Results Records Table Card Container */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100/60">
          <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Assessment Results</h2>
        </div>

        <div className="overflow-x-auto">
          {filteredResults.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-8 text-slate-500 text-sm">
              <span className="font-semibold text-slate-700">No results found</span>
              <p className="text-xs text-slate-400 mt-1">Try adjusting or resetting your applied filters.</p>
            </div>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAFC] text-slate-400 text-[10px] font-bold uppercase tracking-wider border-b border-slate-100">
                <tr>
                  <th className="py-2.5 px-4">Candidate</th>
                  <th className="py-2.5 px-4">Assessment</th>
                  <th className="py-2.5 px-4">Score</th>
                  <th className="py-2.5 px-4">Status</th>
                  <th className="py-2.5 px-4">Violations</th>
                  <th className="py-2.5 px-4">Date</th>
                  <th className="py-2.5 px-4 text-right text-slate-900 font-bold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100/70">
                {filteredResults.map((result, i) => (
                  <tr key={i} className="hover:bg-slate-50/40 transition-colors">
                    <td className="py-2.5 px-4">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-7 h-7 rounded-full font-bold text-[11px] flex items-center justify-center shrink-0 ${result.color}`}>
                          {result.initial}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800 text-xs leading-tight">{result.candidateName}</p>
                          <p className="text-[10px] text-slate-400 font-medium mt-0.5">ID: {result.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 px-4 text-slate-600 font-medium">{result.assessment}</td>
                    <td className="py-2.5 px-4">
                      <div className="flex items-center gap-2 max-w-[100px]">
                        <span className="font-bold text-slate-700 min-w-[22px] text-right text-[11px]">{result.score}%</span>
                        <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${result.status === "Passed" ? "bg-emerald-500" : result.status === "Failed" ? "bg-red-500" : "bg-orange-500"}`} 
                            style={{ width: `${result.score}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 px-4">
                      <span 
                        className={`font-semibold px-2 py-0.5 rounded text-[10px] inline-flex items-center gap-1 ${
                          result.status === "Passed" 
                            ? "bg-emerald-50 text-emerald-600" 
                            : result.status === "Failed"
                            ? "bg-red-50 text-red-600"
                            : "bg-orange-50 text-orange-500"
                        }`}
                      >
                        <span className={`w-1 h-1 rounded-full ${result.status === "Passed" ? "bg-emerald-500" : result.status === "Failed" ? "bg-red-500" : "bg-orange-400"}`}></span>
                        {result.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-4">
                      <span className={`inline-flex items-center justify-center px-2 py-0.5 text-[10px] font-bold rounded-md ${result.violations > 2 ? "bg-red-100 text-red-700" : "bg-slate-100 text-slate-700"}`}>
                        {result.violations}
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-slate-500 font-medium text-[11px] whitespace-nowrap">
                      {result.date}
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => navigate(`/admin/results/${result.id}`)}
                          className="p-1 text-slate-900 hover:text-black border border-slate-200 bg-slate-50/50 rounded-md transition shadow-3xs"
                          title="View Result"
                        >
                          <Eye size={12} />
                        </button>
                        <button
                          onClick={() => navigate(`/admin/results/${result.id}/answers`)}
                          className="p-1 text-slate-900 hover:text-black border border-slate-200 bg-slate-50/50 rounded-md transition shadow-3xs"
                          title="View Answers"
                        >
                          <FileText size={12} />
                        </button>
                        
                        {/* Interactive Context Dropdown Wrapper */}
                        <div className="relative inline-block group text-left">
                          <button className="p-1 text-slate-900 hover:text-black transition">
                            <MoreVertical size={13} />
                          </button>
                          
                          <div className="absolute right-0 top-full mt-1 w-36 bg-white rounded-lg border border-slate-100 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50 text-left py-1">
                            <button onClick={() => navigate(`/admin/results/${result.id}`)} className="w-full text-left px-3 py-1.5 text-[11px] font-medium text-slate-600 hover:bg-slate-50">View Result</button>
                            <button onClick={() => navigate(`/admin/results/${result.id}/answers`)} className="w-full text-left px-3 py-1.5 text-[11px] font-medium text-slate-600 hover:bg-slate-50">View Answers</button>
                            <button className="w-full text-left px-3 py-1.5 text-[11px] font-medium text-slate-600 hover:bg-slate-50">Download Report</button>
                            <button className="w-full text-left px-3 py-1.5 text-[11px] font-medium text-slate-600 hover:bg-slate-50">Download PDF</button>
                            <div className="border-t border-slate-100 my-0.5"></div>
                            <button className="w-full text-left px-3 py-1.5 text-[11px] font-semibold text-red-500 hover:bg-red-50">Delete Result</button>
                          </div>
                        </div>

                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Dynamic Pagination Controls Row */}
        <div className="px-4 py-3 bg-white border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-medium">
          <p>
            Showing 1 to {filteredResults.length} of {filteredResults.length} results
          </p>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-0.5">
              <button className="p-1 rounded-md text-slate-300 hover:text-slate-500 transition">
                <ChevronLeft size={13} />
              </button>
              <button className="w-5 h-5 rounded-md bg-blue-600 text-white font-bold flex items-center justify-center text-[10px]">1</button>
              <button className="w-5 h-5 rounded-md text-slate-600 hover:bg-slate-50 font-semibold flex items-center justify-center text-[10px]">2</button>
              <button className="w-5 h-5 rounded-md text-slate-600 hover:bg-slate-50 font-semibold flex items-center justify-center text-[10px]">3</button>
              <span className="px-1 text-[9px] tracking-widest text-slate-300">...</span>
              <button className="w-5 h-5 rounded-md text-slate-600 hover:bg-slate-50 font-semibold flex items-center justify-center text-[10px]">25</button>
              <button className="p-1 rounded-md text-slate-400 hover:text-slate-600 transition">
                <ChevronRight size={13} />
              </button>
            </div>

            <div className="flex items-center gap-1 px-2 py-1 bg-white border border-slate-200 rounded-lg font-semibold text-slate-600 cursor-pointer hover:bg-slate-50 text-[11px]">
              <span>10 / page</span>
              <ChevronDown size={11} className="text-slate-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminResults;