import React, { useState, useMemo } from "react";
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

  // Static Data array memorized to prevent reference allocation drops on re-render
  const resultList = useMemo(() => [
    { id: "RES-001", candidateName: "Priya Sharma", email: "priya@gmail.com", assessment: "Frontend Developer Test", score: 85, status: "Passed", violations: 1, date: "Today, 10:24 AM", initial: "P", color: "bg-purple-100 text-purple-600" },
    { id: "RES-002", candidateName: "Rohit Verma", email: "rohit@gmail.com", assessment: "React Architecture Test", score: 78, status: "Passed", violations: 0, date: "Yesterday, 04:35 PM", initial: "R", color: "bg-blue-100 text-blue-600" },
    { id: "RES-003", candidateName: "Sneha Patel", email: "sneha@gmail.com", assessment: "JavaScript Core Test", score: 45, status: "Failed", violations: 4, date: "Today, 09:15 AM", initial: "S", color: "bg-orange-100 text-orange-600" },
    { id: "RES-004", candidateName: "Amit Kumar", email: "amit@gmail.com", assessment: "Frontend Developer Test", score: 65, status: "Under Review", violations: 2, date: "Jun 23, 2026, 11:20 AM", initial: "A", color: "bg-red-100 text-red-600" },
    { id: "RES-005", candidateName: "Neha Singh", email: "neha@gmail.com", assessment: "UI/UX Foundations", score: 88, status: "Passed", violations: 0, date: "Today, 08:45 AM", initial: "N", color: "bg-teal-100 text-teal-600" },
    { id: "RES-006", candidateName: "Vikram Joshi", email: "vikram@gmail.com", assessment: "Backend Node.js Test", score: 92, status: "Passed", violations: 1, date: "Jun 22, 2026, 03:10 PM", initial: "V", color: "bg-purple-100 text-purple-600" },
    { id: "RES-007", candidateName: "Karan Mehta", email: "karan@gmail.com", assessment: "Python Frameworks", score: 38, status: "Failed", violations: 5, date: "Jun 21, 2026, 01:45 PM", initial: "K", color: "bg-blue-100 text-blue-600" },
    { id: "RES-008", candidateName: "Ananya Rao", email: "ananya@gmail.com", assessment: "JavaScript Core Test", score: 71, status: "Under Review", violations: 0, date: "Jun 20, 2026, 04:15 PM", initial: "A", color: "bg-emerald-100 text-emerald-600" },
  ], []);

  // Dynamic Metrics Calculation - useMemo to prevent computation unless resultList changes
  const metrics = useMemo(() => {
    const total = resultList.length;
    const passed = resultList.filter((r) => r.status === "Passed").length;
    const failed = resultList.filter((r) => r.status === "Failed").length;
    const avg = total > 0 ? Math.round(resultList.reduce((sum, r) => sum + r.score, 0) / total) : 0;
    return { total, passed, failed, avg };
  }, [resultList]);

  // Dynamic Assessment Extract
  const assessments = useMemo(() => {
    return [...new Set(resultList.map((result) => result.assessment))];
  }, [resultList]);

  // Dynamic Filtering Logic
  const filteredResults = useMemo(() => {
    return resultList.filter((result) => {
      const matchStatus = !selectedStatus || result.status === selectedStatus;
      const matchAssessment = !selectedAssessment || result.assessment === selectedAssessment;
      const matchSearch = !searchTerm || 
        result.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        result.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        result.assessment.toLowerCase().includes(searchTerm.toLowerCase());
      return matchStatus && matchAssessment && matchSearch;
    });
  }, [resultList, selectedStatus, selectedAssessment, searchTerm]);

  return (
    <div className="p-4 md:p-6 space-y-6 w-full bg-[#F8FAFC] font-sans antialiased min-h-screen">
      
      {/* Upper Main Toolbar Frame */}
      <header className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Results</h1>
          <p className="text-slate-500 text-xs md:text-sm font-medium mt-1">
            View and manage all assessment results
          </p>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button 
            type="button"
            aria-label="Export Results Data"
            className="flex items-center gap-1.5 px-3 py-2 border border-slate-200 bg-white rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition shadow-xs"
          >
            <Download size={14} className="text-slate-400" aria-hidden="true" />
            <span>Export</span>
            <ChevronDown size={12} className="text-slate-400 ml-0.5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Analytics Summary Row */}
      <section aria-label="Metrics Quick Summary" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Results */}
        <button
          type="button"
          onClick={() => setSelectedStatus("")}
          aria-label={`Show all results. Total results count is ${metrics.total}`}
          className={`bg-white text-left w-full rounded-xl px-5 py-4 border shadow-xs hover:shadow-md transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
            selectedStatus === "" ? "border-blue-500 ring-1 ring-blue-500/20" : "border-slate-200 hover:border-blue-400"
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="text-3xl font-bold text-slate-900 block">{metrics.total}</span>
              <span className="text-sm font-semibold text-slate-600 mt-1 block">Total Results</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0" aria-hidden="true">
              <Users size={22} className="text-blue-600" />
            </div>
          </div>
        </button>

        {/* Card 2: Passed Candidates */}
        <button 
          type="button"
          onClick={() => setSelectedStatus("Passed")}
          aria-label={`Filter by passed results. Passed candidates count is ${metrics.passed}`}
          className={`bg-white text-left w-full rounded-xl px-5 py-4 border shadow-xs hover:shadow-md transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
            selectedStatus === "Passed" ? "border-emerald-500 ring-1 ring-emerald-500/20" : "border-slate-200 hover:border-emerald-400"
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="text-3xl font-bold text-slate-900 block">{metrics.passed}</span>
              <span className="text-sm font-semibold text-slate-600 mt-1 block">Passed Candidates</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0" aria-hidden="true">
              <CheckCircle size={22} className="text-emerald-600" />
            </div>
          </div>
        </button>

        {/* Card 3: Failed Candidates */}
        <button 
          type="button"
          onClick={() => setSelectedStatus("Failed")}
          aria-label={`Filter by failed results. Failed candidates count is ${metrics.failed}`}
          className={`bg-white text-left w-full rounded-xl px-5 py-4 border shadow-xs hover:shadow-md transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
            selectedStatus === "Failed" ? "border-red-500 ring-1 ring-red-500/20" : "border-slate-200 hover:border-red-400"
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="text-3xl font-bold text-slate-900 block">{metrics.failed}</span>
              <span className="text-sm font-semibold text-slate-600 mt-1 block">Failed Candidates</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center shrink-0" aria-hidden="true">
              <XCircle size={22} className="text-red-600" />
            </div>
          </div>
        </button>

        {/* Card 4: Average Score */}
        <div className="bg-white rounded-xl px-5 py-4 border border-slate-200 shadow-xs hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-3xl font-bold text-slate-900 block">{metrics.avg}%</span>
              <span className="text-sm font-semibold text-slate-600 mt-1 block">Average Score</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center shrink-0" aria-hidden="true">
              <Award size={22} className="text-purple-600" />
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Filter Options Ribbon */}
      <section aria-label="Table Query Controls" className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <label htmlFor="search-input" className="sr-only">Search results</label>
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            id="search-input"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, email or assessment..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50/50 border border-slate-200 rounded-lg text-xs font-medium placeholder-slate-400 text-slate-700 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex-1 min-w-[120px]">
            <label htmlFor="status-select" className="sr-only">Filter by Status</label>
            <select
              id="status-select"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-2.5 py-2 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 font-medium cursor-pointer hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            >
              <option value="">All Status</option>
              <option value="Passed">Passed</option>
              <option value="Failed">Failed</option>
              <option value="Under Review">Under Review</option>
            </select>
          </div>

          <div className="flex-1 min-w-[150px]">
            <label htmlFor="assessment-select" className="sr-only">Filter by Assessment</label>
            <select
              id="assessment-select"
              value={selectedAssessment}
              onChange={(e) => setSelectedAssessment(e.target.value)}
              className="w-full px-2.5 py-2 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 font-medium cursor-pointer hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            >
              <option value="">All Assessments</option>
              {assessments.map((assessment) => (
                <option key={assessment} value={assessment}>
                  {assessment}
                </option>
              ))}
            </select>
          </div>

          { (searchTerm || selectedStatus || selectedAssessment) && (
            <button
              type="button"
              onClick={() => {
                setSelectedStatus("");
                setSelectedAssessment("");
                setSearchTerm("");
              }}
              className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 focus-visible:outline-none focus-visible:underline px-2 py-2"
            >
              <RotateCcw size={12} aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </section>

      {/* Results Records Container */}
      <section aria-label="Detailed Results Records" className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50/50">
          <h2 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Assessment Results</h2>
        </div>

        {filteredResults.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-slate-500 text-center">
            <span className="font-semibold text-slate-700 text-base">No results found</span>
            <p className="text-xs text-slate-400 mt-1 max-w-xs">
              Try adjusting your lookup keywords or clearing your active filters.
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Table View Layout - Screen targets greater than 768px viewports */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs table-auto">
                <thead className="bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th scope="col" className="py-3 px-4">Candidate</th>
                    <th scope="col" className="py-3 px-4">Assessment</th>
                    <th scope="col" className="py-3 px-4">Score</th>
                    <th scope="col" className="py-3 px-4">Status</th>
                    <th scope="col" className="py-3 px-4">Violations</th>
                    <th scope="col" className="py-3 px-4">Date</th>
                    <th scope="col" className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredResults.map((result) => (
                    <tr key={result.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full font-bold text-xs flex items-center justify-center shrink-0 select-none ${result.color}`}>
                            {result.initial}
                          </div>
                          <div>
                            <span className="font-semibold text-slate-800 block text-sm">{result.candidateName}</span>
                            <span className="text-[11px] text-slate-400 block font-medium mt-0.5">ID: {result.id}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-slate-600 font-medium">{result.assessment}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2 max-w-[120px]">
                          <span className="font-bold text-slate-700 min-w-[32px] text-right">{result.score}%</span>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden" aria-hidden="true">
                            <div 
                              className={`h-full rounded-full ${
                                result.status === "Passed" ? "bg-emerald-500" : result.status === "Failed" ? "bg-red-500" : "bg-orange-500"
                              }`} 
                              style={{ width: `${result.score}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span 
                          className={`font-semibold px-2 py-0.5 rounded-full text-[11px] inline-flex items-center gap-1.5 ${
                            result.status === "Passed" 
                              ? "bg-emerald-50 text-emerald-700" 
                              : result.status === "Failed"
                              ? "bg-red-50 text-red-700"
                              : "bg-orange-50 text-orange-700"
                          }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${result.status === "Passed" ? "bg-emerald-500" : result.status === "Failed" ? "bg-red-500" : "bg-orange-500"}`} aria-hidden="true"></span>
                          {result.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center justify-center px-2 py-0.5 text-[11px] font-bold rounded-md ${result.violations > 2 ? "bg-red-100 text-red-700" : "bg-slate-100 text-slate-700"}`}>
                          {result.violations}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-500 font-medium whitespace-nowrap">
                        {result.date}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => navigate(`/admin/results/${result.id}`)}
                            className="p-1.5 text-slate-600 hover:text-slate-900 border border-slate-200 bg-white rounded-md transition shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                            title={`View Report for ${result.candidateName}`}
                          >
                            <Eye size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => navigate(`/admin/results/${result.id}/answers`)}
                            className="p-1.5 text-slate-600 hover:text-slate-900 border border-slate-200 bg-white rounded-md transition shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                            title={`View Answers for ${result.candidateName}`}
                          >
                            <FileText size={14} />
                          </button>
                          
                          <div className="relative inline-block group text-left">
                            <button 
                              type="button"
                              aria-label="More operations"
                              className="p-1.5 text-slate-600 hover:text-slate-900 border border-slate-200 bg-white rounded-md transition shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                            >
                              <MoreVertical size={14} />
                            </button>
                            
                            <div className="absolute right-0 top-full mt-1 w-40 bg-white rounded-lg border border-slate-200 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-150 z-50 text-left py-1">
                              <button type="button" onClick={() => navigate(`/admin/results/${result.id}`)} className="w-full text-left px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:bg-slate-50">View Result</button>
                              <button type="button" onClick={() => navigate(`/admin/results/${result.id}/answers`)} className="w-full text-left px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:bg-slate-50">View Answers</button>
                              <button type="button" className="w-full text-left px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:bg-slate-50">Download Report</button>
                              <button type="button" className="w-full text-left px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:bg-slate-50">Download PDF</button>
                              <div className="border-t border-slate-200 my-1"></div>
                              <button type="button" className="w-full text-left px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 focus:outline-none focus:bg-red-50">Delete Result</button>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Card View - Render layout on screen spaces up to 768px viewports */}
            <div className="block md:hidden divide-y divide-slate-100">
              {filteredResults.map((result) => (
                <article key={result.id} className="p-4 space-y-3 bg-white hover:bg-slate-50/30 transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-full font-bold text-sm flex items-center justify-center shrink-0 select-none ${result.color}`}>
                        {result.initial}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-sm">{result.candidateName}</h3>
                        <span className="text-[11px] text-slate-400 block font-medium mt-0.5">ID: {result.id}</span>
                      </div>
                    </div>
                    
                    <span 
                      className={`font-semibold px-2 py-0.5 rounded-full text-[10px] inline-flex items-center gap-1 ${
                        result.status === "Passed" 
                          ? "bg-emerald-50 text-emerald-700" 
                          : result.status === "Failed"
                          ? "bg-red-50 text-red-700"
                          : "bg-orange-50 text-orange-700"
                      }`}
                    >
                      {result.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-xs pt-1">
                    <div>
                      <span className="text-slate-400 font-medium block text-[10px] uppercase tracking-tight">Assessment</span>
                      <span className="text-slate-700 font-semibold mt-0.5 block truncate max-w-[150px]">{result.assessment}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium block text-[10px] uppercase tracking-tight">Date / Time</span>
                      <span className="text-slate-600 font-medium mt-0.5 block whitespace-nowrap">{result.date}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium block text-[10px] uppercase tracking-tight">Score Metrics</span>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="font-bold text-slate-800">{result.score}%</span>
                        <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden" aria-hidden="true">
                          <div 
                            className={`h-full rounded-full ${result.status === "Passed" ? "bg-emerald-500" : result.status === "Failed" ? "bg-red-500" : "bg-orange-500"}`} 
                            style={{ width: `${result.score}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium block text-[10px] uppercase tracking-tight">Violations</span>
                      <span className={`inline-block px-1.5 py-0.2 mt-0.5 text-[11px] font-bold rounded ${result.violations > 2 ? "bg-red-100 text-red-700" : "bg-slate-100 text-slate-700"}`}>
                        {result.violations} Proctors
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => navigate(`/admin/results/${result.id}`)}
                      className="flex-1 py-1.5 border border-slate-200 rounded-md text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 transition flex items-center justify-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                      <Eye size={12} aria-hidden="true" />
                      <span>View Report</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate(`/admin/results/${result.id}/answers`)}
                      className="flex-1 py-1.5 border border-slate-200 rounded-md text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 transition flex items-center justify-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                      <FileText size={12} aria-hidden="true" />
                      <span>Answers</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {/* Dynamic Pagination Controls Row */}
        <footer className="px-4 py-3.5 bg-slate-50/50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 font-medium">
          <p className="order-2 sm:order-1 text-center sm:text-left">
            Showing 1 to {filteredResults.length} of {filteredResults.length} results
          </p>
          
          <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto order-1 sm:order-2">
            <nav aria-label="Pagination Navigation" className="flex items-center gap-0.5">
              <button type="button" aria-label="Previous Page" className="p-1 rounded-md text-slate-400 hover:text-slate-600 transition disabled:opacity-40" disabled>
                <ChevronLeft size={14} aria-hidden="true" />
              </button>
              <button type="button" aria-current="page" aria-label="Page 1" className="w-6 h-6 rounded-md bg-blue-600 text-white font-bold flex items-center justify-center text-xs">1</button>
              <button type="button" aria-label="Page 2" className="w-6 h-6 rounded-md text-slate-700 hover:bg-slate-100 font-semibold flex items-center justify-center text-xs">2</button>
              <button type="button" aria-label="Page 3" className="w-6 h-6 rounded-md text-slate-700 hover:bg-slate-100 font-semibold flex items-center justify-center text-xs">3</button>
              <span className="px-1 text-slate-400 select-none text-[10px] tracking-widest" aria-hidden="true">...</span>
              <button type="button" aria-label="Page 25" className="w-6 h-6 rounded-md text-slate-700 hover:bg-slate-100 font-semibold flex items-center justify-center text-xs">25</button>
              <button type="button" aria-label="Next Page" className="p-1 rounded-md text-slate-400 hover:text-slate-600 transition">
                <ChevronRight size={14} aria-hidden="true" />
              </button>
            </nav>

            <div className="relative">
              <label htmlFor="per-page-select" className="sr-only">Items per page</label>
              <select
                id="per-page-select"
                defaultValue="10"
                className="appearance-none pl-2.5 pr-6 py-1.5 bg-white border border-slate-200 rounded-lg font-semibold text-slate-700 cursor-pointer hover:bg-slate-50 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              >
                <option value="10">10 / page</option>
                <option value="20">20 / page</option>
                <option value="50">50 / page</option>
              </select>
              <ChevronDown size={11} className="text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            </div>
          </div>
        </footer>
      </section>
    </div>
  );
};

export default AdminResults;