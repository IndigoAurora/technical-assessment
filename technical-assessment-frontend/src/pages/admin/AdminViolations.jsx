import React, { useState, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  ShieldAlert,
  Search,
  Eye,
  User,
  MoreVertical,
  RotateCcw,
  AlertTriangle,
  CheckCircle,
  Clock,
  Download,
  X
} from "lucide-react";

// Immutable Dataset pulled outside component execution path to prevent re-allocation triggers
const INITIAL_VIOLATIONS = [
  {
    id: "V-001",
    candidateId: "CAN-001",
    candidate: "Priya Sharma",
    role: "Frontend Developer",
    assessment: "Frontend Developer Test",
    score: 78,
    violations: 2,
    risk: "Medium",
    status: "Reviewed",
    lastActivity: "Today, 10:24 AM",
  },
  {
    id: "V-002",
    candidateId: "CAN-002",
    candidate: "Rahul Verma",
    role: "Frontend Developer",
    assessment: "React Assessment",
    score: 45,
    violations: 6,
    risk: "High",
    status: "Pending",
    lastActivity: "Today, 10:38 AM",
  },
  {
    id: "V-003",
    candidateId: "CAN-003",
    candidate: "Neha Singh",
    role: "Frontend Developer",
    assessment: "JavaScript Assessment",
    score: 92,
    violations: 5,
    risk: "High",
    status: "Escalated",
    lastActivity: "Today, 11:12 AM",
  },
  {
    id: "V-004",
    candidateId: "CAN-004",
    candidate: "Amit Kumar",
    role: "Frontend Developer",
    assessment: "Python Assessment",
    score: 85,
    violations: 1,
    risk: "Low",
    status: "Reviewed",
    lastActivity: "Today, 09:15 AM",
  },
  {
    id: "V-005",
    candidateId: "CAN-005",
    candidate: "Rohit Gupta",
    role: "Frontend Developer",
    assessment: "React Assessment",
    score: 64,
    violations: 3,
    risk: "Medium",
    status: "Pending",
    lastActivity: "Today, 11:45 AM",
  },
];

const AdminViolations = () => {
  const navigate = useNavigate();
  
  // Search and Filtering State Management
  const [searchTerm, setSearchTerm] = useState("");
  const [severityFilter, setSeverityFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [assessmentFilter, setAssessmentFilter] = useState("");
  const [openDropdownId, setOpenDropdownId] = useState(null);

  // Memoized compilation of global dataset statistics
  const stats = useMemo(() => {
    const flagged = INITIAL_VIOLATIONS.filter((v) => v.violations > 0).length;
    const highRisk = INITIAL_VIOLATIONS.filter((v) => v.risk === "High").length;
    const reviewed = INITIAL_VIOLATIONS.filter((v) => v.status === "Reviewed").length;
    const pending = INITIAL_VIOLATIONS.filter((v) => v.status === "Pending").length;
    const totalViolations = INITIAL_VIOLATIONS.reduce((acc, item) => acc + item.violations, 0);
    const averageViolations = INITIAL_VIOLATIONS.length > 0 
      ? (totalViolations / INITIAL_VIOLATIONS.length).toFixed(1) 
      : "0.0";

    return { flagged, highRisk, reviewed, pending, averageViolations };
  }, []);

  // Memoized unique option mapping for input selectors
  const uniqueAssessments = useMemo(() => {
    return Array.from(new Set(INITIAL_VIOLATIONS.map((v) => v.assessment)));
  }, []);

  // Optimized operational dataset sorting and filtering query pipelines
  const filteredViolations = useMemo(() => {
    const cleanSearch = searchTerm.trim().toLowerCase();
    return INITIAL_VIOLATIONS.filter((item) => {
      const matchesSearch = !cleanSearch ||
        item.candidate.toLowerCase().includes(cleanSearch) ||
        item.id.toLowerCase().includes(cleanSearch) ||
        item.candidateId.toLowerCase().includes(cleanSearch);

      const matchesSeverity = !severityFilter || item.risk === severityFilter;
      const matchesStatus = !statusFilter || item.status === statusFilter;
      const matchesAssessment = !assessmentFilter || item.assessment === assessmentFilter;

      return matchesSearch && matchesSeverity && matchesStatus && matchesAssessment;
    });
  }, [searchTerm, severityFilter, statusFilter, assessmentFilter]);

  // Stable handler references preventing component mount leak loops
  const handleResetFilters = useCallback(() => {
    setSearchTerm("");
    setSeverityFilter("");
    setStatusFilter("");
    setAssessmentFilter("");
    setOpenDropdownId(null);
  }, []);

  const toggleDropdown = useCallback((id) => {
    setOpenDropdownId((prev) => (prev === id ? null : id));
  }, []);

  return (
    <main className="p-4 sm:p-6 bg-slate-50 min-h-screen space-y-6 text-slate-800 antialiased">
      
      {/* Structural Header Area */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Violations Console</h1>
          <p className="text-sm text-slate-500 mt-1">Review, track, and audit candidate assessment exceptions</p>
        </div>
        <button 
          type="button"
          aria-label="Export execution records as CSV"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition active:scale-98"
        >
          <Download size={16} aria-hidden="true" />
          <span>Export Records</span>
        </button>
      </header>

      {/* KPI Performance Metrics Section */}
      <section aria-label="Statistical Overview Breakdown" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        
        {/* Metric Element: Flagged */}
        <div className="bg-white rounded-2xl border border-blue-100 shadow-xs p-5 flex justify-between items-start transition-all hover:shadow-md">
          <div>
            <p className="text-slate-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">Flagged Candidates</p>
            <h2 className="text-2xl sm:text-3xl font-bold mt-2 text-slate-900 tracking-tight">{stats.flagged}</h2>
          </div>
          <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl" aria-hidden="true">
            <ShieldAlert size={20} />
          </div>
        </div>

        {/* Metric Element: High Risk */}
        <div className="bg-white rounded-2xl border border-rose-100 shadow-xs p-5 flex justify-between items-start transition-all hover:shadow-md">
          <div>
            <p className="text-slate-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">High Risk Cases</p>
            <h2 className="text-2xl sm:text-3xl font-bold mt-2 text-rose-600 tracking-tight">{stats.highRisk}</h2>
          </div>
          <div className="p-2.5 bg-rose-50 text-rose-600 rounded-xl" aria-hidden="true">
            <AlertTriangle size={20} />
          </div>
        </div>

        {/* Metric Element: Reviewed */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 flex justify-between items-start transition-all hover:shadow-md">
          <div>
            <p className="text-slate-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">Reviewed Cases</p>
            <h2 className="text-2xl sm:text-3xl font-bold mt-2 text-slate-900 tracking-tight">{stats.reviewed}</h2>
          </div>
          <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl" aria-hidden="true">
            <CheckCircle size={20} />
          </div>
        </div>

        {/* Metric Element: Pending */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 flex justify-between items-start transition-all hover:shadow-md">
          <div>
            <p className="text-slate-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">Pending Cases</p>
            <h2 className="text-2xl sm:text-3xl font-bold mt-2 text-slate-900 tracking-tight">{stats.pending}</h2>
          </div>
          <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl" aria-hidden="true">
            <Clock size={20} />
          </div>
        </div>

        {/* Metric Element: Averages */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 flex justify-between items-start transition-all hover:shadow-md sm:col-span-2 lg:col-span-1">
          <div>
            <p className="text-slate-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">Avg Violations</p>
            <h2 className="text-2xl sm:text-3xl font-bold mt-2 text-slate-900 tracking-tight">{stats.averageViolations}</h2>
          </div>
          <div className="p-2.5 bg-purple-50 text-purple-600 rounded-xl" aria-hidden="true">
            <ShieldAlert size={20} />
          </div>
        </div>
      </section>

      {/* Controls & Filter Matrix */}
      <section aria-label="Query Refinement Controls" className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center">
          
          {/* Text Input Search Query */}
          <div className="relative flex-1">
            <label htmlFor="search-input" className="sr-only">Search candidates, assessments, or ID tokens</label>
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              id="search-input"
              type="text"
              placeholder="Search candidate, assessment or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm placeholder-slate-400 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
            />
          </div>

          {/* Form Matrix Controls Container */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-2">
            <div>
              <label htmlFor="assessment-select" className="sr-only">Filter by specific assessment name</label>
              <select
                id="assessment-select"
                value={assessmentFilter}
                onChange={(e) => setAssessmentFilter(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
              >
                <option value="">All Assessments</option>
                {uniqueAssessments.map((acc) => (
                  <option key={acc} value={acc}>{acc}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="severity-select" className="sr-only">Filter by calculated risk level tier</label>
              <select
                id="severity-select"
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
              >
                <option value="">All Risks</option>
                <option value="Low">Low Risk</option>
                <option value="Medium">Medium Risk</option>
                <option value="High">High Risk</option>
              </select>
            </div>

            <div>
              <label htmlFor="status-select" className="sr-only">Filter by operational resolution status</label>
              <select
                id="status-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
              >
                <option value="">All Statuses</option>
                <option value="Reviewed">Reviewed</option>
                <option value="Pending">Pending</option>
                <option value="Escalated">Escalated</option>
              </select>
            </div>
          </div>

          {/* Clear Filter Triggers */}
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition active:scale-98"
          >
            <RotateCcw size={15} aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </section>

      {/* Data Results Layout Wrapper */}
      <section aria-label="Violation Log Information" className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        
        {/* Sub-header Context Bar */}
        <div className="flex justify-between items-center p-4 sm:p-5 border-b border-slate-100 bg-slate-50/50">
          <h2 className="font-bold text-base sm:text-lg text-slate-900">Violation Records Database</h2>
          <span className="text-xs font-semibold px-2.5 py-1 bg-slate-200/70 text-slate-700 rounded-full">
            {filteredViolations.length} {filteredViolations.length === 1 ? "Record" : "Records"} Found
          </span>
        </div>

        {/* 1. Desktop & Tablet Viewport Matrix Layout (Hidden below md: Breakpoints) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead className="bg-slate-50/70 text-[11px] uppercase tracking-wider text-slate-500 border-b border-slate-200 font-semibold select-none">
              <tr>
                <th scope="col" className="p-4">Candidate</th>
                <th scope="col" className="p-4">Assessment Path</th>
                <th scope="col" className="p-4">Final Score</th>
                <th scope="col" className="p-4">Infractions</th>
                <th scope="col" className="p-4">Risk Weight</th>
                <th scope="col" className="p-4">Resolution</th>
                <th scope="col" className="p-4">Last Event Activity</th>
                <th scope="col" className="p-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredViolations.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors group">
                  
                  {/* Candidate Grid Cell */}
                  <td className="p-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-xs shadow-xs" aria-hidden="true">
                        {item.candidate.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 leading-tight">{item.candidate}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{item.candidateId}</p>
                      </div>
                    </div>
                  </td>

                  {/* Assessment Cell */}
                  <td className="p-4">
                    <div className="max-w-[200px] truncate">
                      <p className="font-medium text-slate-800 truncate">{item.assessment}</p>
                      <p className="text-xs text-slate-400 mt-0.5 truncate">{item.role}</p>
                    </div>
                  </td>

                  {/* Dynamic Score Indicator Element */}
                  <td className="p-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-slate-700 min-w-[32px]">{item.score}%</span>
                      <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200/50" aria-hidden="true">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            item.score >= 75 ? "bg-emerald-500" : item.score >= 50 ? "bg-blue-500" : "bg-rose-500"
                          }`}
                          style={{ width: `${item.score}%` }}
                        />
                      </div>
                    </div>
                  </td>

                  {/* Counter Infraction Actions trigger */}
                  <td className="p-4 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => navigate(`/admin/violations/${item.id}`)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition border shadow-xs ${
                        item.violations >= 5
                          ? "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100"
                          : item.violations >= 2
                          ? "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100"
                          : "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                      }`}
                    >
                      {item.violations} {item.violations === 1 ? "Violation" : "Violations"}
                    </button>
                  </td>

                  {/* Risk Tier Mapping Badge */}
                  <td className="p-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                        item.risk === "High"
                          ? "bg-rose-50 text-rose-700 border-rose-200"
                          : item.risk === "Medium"
                          ? "bg-amber-50 text-amber-700 border-amber-200"
                          : "bg-emerald-50 text-emerald-700 border-emerald-200"
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                        item.risk === "High" ? "bg-rose-600" : item.risk === "Medium" ? "bg-amber-500" : "bg-emerald-500"
                      }`} aria-hidden="true" />
                      {item.risk}
                    </span>
                  </td>

                  {/* Verification Resolution Badge */}
                  <td className="p-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                        item.status === "Reviewed"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                          : item.status === "Pending"
                          ? "bg-amber-50 text-amber-700 border-amber-100"
                          : "bg-rose-50 text-rose-700 border-rose-100"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  {/* Activity Timestamp Label */}
                  <td className="p-4 whitespace-nowrap text-xs text-slate-500 font-medium">
                    {item.lastActivity}
                  </td>

                  {/* Context Interactive Dropdown Control Matrix */}
                  <td className="p-4 text-right whitespace-nowrap relative">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => navigate(`/admin/violations/${item.id}`)}
                        className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition"
                        title="View Incident Trace Log Details"
                        aria-label={`View violation details for ${item.candidate}`}
                      >
                        <Eye size={16} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate(`/admin/candidates/${item.candidateId}`)}
                        className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition"
                        title="View Profile Metrics Portfolio"
                        aria-label={`View candidate profile for ${item.candidate}`}
                      >
                        <User size={16} aria-hidden="true" />
                      </button>
                      
                      <div className="relative">
                        <button
                          type="button"
                          aria-haspopup="menu"
                          aria-expanded={openDropdownId === item.id}
                          aria-label={`Open structural actions options context menu for ${item.candidate}`}
                          onClick={() => toggleDropdown(item.id)}
                          className={`p-1.5 rounded-lg transition ${openDropdownId === item.id ? "bg-slate-200 text-slate-900" : "text-slate-500 hover:bg-slate-100"}`}
                        >
                          <MoreVertical size={16} aria-hidden="true" />
                        </button>
                        
                        {openDropdownId === item.id && (
                          <React.Fragment>
                            {/* Backdrop overlay layer to facilitate click dismissal hooks safely */}
                            <div className="fixed inset-0 z-30" onClick={() => setOpenDropdownId(null)} />
                            <div 
                              role="menu"
                              className="absolute right-0 mt-1.5 w-48 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-40 text-left text-xs font-semibold text-slate-700 focus:outline-none animate-in fade-in slide-in-from-top-1 duration-100"
                            >
                              <button role="menuitem" onClick={() => { navigate(`/admin/violations/${item.id}`); setOpenDropdownId(null); }} className="w-full px-3 py-2 hover:bg-slate-50 flex items-center gap-2">View Details Log</button>
                              <button role="menuitem" onClick={() => { navigate(`/admin/candidates/${item.candidateId}`); setOpenDropdownId(null); }} className="w-full px-3 py-2 hover:bg-slate-50 flex items-center gap-2">View Candidate Profile</button>
                              <hr className="my-1 border-slate-100" />
                              <button role="menuitem" onClick={() => setOpenDropdownId(null)} className="w-full px-3 py-2 hover:bg-emerald-50 text-emerald-600 flex items-center gap-2">Mark as Resolved</button>
                              <button role="menuitem" onClick={() => setOpenDropdownId(null)} className="w-full px-3 py-2 hover:bg-rose-50 text-rose-600 flex items-center gap-2">Escalate to Board</button>
                              <button role="menuitem" onClick={() => setOpenDropdownId(null)} className="w-full px-3 py-2 hover:bg-slate-50 text-slate-400 flex items-center gap-2">Archive Record</button>
                            </div>
                          </React.Fragment>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 2. Mobile Responsive Card Deck Matrix (Rendered exclusively between 320px and 767px) */}
        <div className="block md:hidden divide-y divide-slate-100">
          {filteredViolations.map((item) => (
            <article key={item.id} className="p-4 space-y-4 bg-white hover:bg-slate-50/50 transition">
              
              {/* Card Meta Details Header */}
              <div className="flex justify-between items-start gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-sm shadow-xs" aria-hidden="true">
                    {item.candidate.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 leading-tight">{item.candidate}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">{item.candidateId} · {item.role}</p>
                  </div>
                </div>

                {/* Dropdown Action Controls (Mobile variant mapping handles viewport confinement issues via right positioning rules) */}
                <div className="relative">
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={openDropdownId === item.id}
                    aria-label="Actions structural options"
                    onClick={() => toggleDropdown(item.id)}
                    className="p-1.5 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-lg border border-slate-200 transition"
                  >
                    <MoreVertical size={16} aria-hidden="true" />
                  </button>
                  {openDropdownId === item.id && (
                    <React.Fragment>
                      <div className="fixed inset-0 z-30" onClick={() => setOpenDropdownId(null)} />
                      <div role="menu" className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-40 text-xs font-semibold text-slate-700 animate-in fade-in slide-in-from-top-1 duration-100">
                        <button role="menuitem" onClick={() => { navigate(`/admin/violations/${item.id}`); setOpenDropdownId(null); }} className="w-full text-left px-3 py-2 hover:bg-slate-50">View Details Log</button>
                        <button role="menuitem" onClick={() => { navigate(`/admin/candidates/${item.candidateId}`); setOpenDropdownId(null); }} className="w-full text-left px-3 py-2 hover:bg-slate-50">View Candidate Profile</button>
                        <hr className="my-1 border-slate-100" />
                        <button role="menuitem" onClick={() => setOpenDropdownId(null)} className="w-full text-left px-3 py-2 hover:bg-emerald-50 text-emerald-600">Mark as Resolved</button>
                        <button role="menuitem" onClick={() => setOpenDropdownId(null)} className="w-full text-left px-3 py-2 hover:bg-rose-50 text-rose-600">Escalate to Board</button>
                      </div>
                    </React.Fragment>
                  )}
                </div>
              </div>

              {/* Information Traversal Block Row */}
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400 font-medium">Assessment Path:</span>
                  <span className="font-semibold text-slate-800 text-right max-w-[180px] truncate">{item.assessment}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-medium">Performance Score:</span>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-slate-800">{item.score}%</span>
                    <div className="w-12 h-1.5 bg-slate-200 rounded-full overflow-hidden" aria-hidden="true">
                      <div className="h-full bg-blue-600" style={{ width: `${item.score}%` }} />
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-medium">Infractions Count:</span>
                  <span className={`px-2 py-0.5 rounded-md font-bold ${
                    item.violations >= 5 ? "bg-rose-100 text-rose-700" : item.violations >= 2 ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
                  }`}>{item.violations} Logged</span>
                </div>
              </div>

              {/* Status Operational Metadata Row */}
              <div className="flex items-center justify-between gap-2 pt-1">
                <div className="flex gap-1.5">
                  <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide uppercase border ${
                    item.risk === "High" ? "bg-rose-50 text-rose-700 border-rose-100" : item.risk === "Medium" ? "bg-amber-50 text-amber-700 border-amber-100" : "bg-emerald-50 text-emerald-700 border-emerald-100"
                  }`}>{item.risk} Risk</span>
                  
                  <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide uppercase border ${
                    item.status === "Reviewed" ? "bg-emerald-50 text-emerald-700 border-emerald-100" : item.status === "Pending" ? "bg-amber-50 text-amber-700 border-amber-100" : "bg-rose-50 text-rose-700 border-rose-100"
                  }`}>{item.status}</span>
                </div>
                <time className="text-[11px] text-slate-400 font-medium">{item.lastActivity}</time>
              </div>

            </article>
          ))}
        </div>

        {/* Empty States Layout Flag */}
        {filteredViolations.length === 0 && (
          <div className="p-12 text-center text-slate-400 text-sm flex flex-col items-center justify-center space-y-2">
            <Search size={28} className="text-slate-300 stroke-[1.5]" aria-hidden="true" />
            <p className="font-medium text-slate-500">No matching system violation records discovered.</p>
            <p className="text-xs text-slate-400">Try adjusting your active filtration matrix settings above.</p>
          </div>
        )}
      </section>
    </main>
  );
};

export default AdminViolations;