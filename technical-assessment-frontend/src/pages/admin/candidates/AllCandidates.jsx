import React, { useState, useMemo, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Download,
  ChevronDown,
  Plus,
  Search,
  RotateCcw,
  Eye,
  Edit2,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  Mail,
  FileSpreadsheet,
  PlusCircle,
  Trash2,
  X,
  ArrowUpDown,
  User,
  ShieldAlert,
  CheckCircle2,
  Clock,
  ClipboardList
} from "lucide-react";

const AllCandidates = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Basic Filters
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedAssessment, setSelectedAssessment] = useState("");
  const [selectedRole, setSelectedRole] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // New Dashboard States
  const [selectedCandidates, setSelectedCandidates] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [minScore, setMinScore] = useState("");
  const [maxScore, setMaxScore] = useState("");

  const [sortField, setSortField] = useState("");
  const [sortDirection, setSortDirection] = useState("asc");

  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeMenuId, setActiveMenuId] = useState(null);

  // Modal Workflow Control States
  const [activeModal, setActiveModal] = useState(null); // 'email' | 'assessment'
  const [emailForm, setEmailForm] = useState({ subject: "", message: "" });
  const [targetAssessment, setTargetAssessment] = useState("React Essentials");

  // Core Data Source Array
  const [candidates, setCandidates] = useState([
    { id: "CAN-001", name: "Priya Sharma", email: "priya@gmail.com", role: "Frontend Developer", assessment: "React Essentials", score: 85, status: "Active", violations: 0, completed: 100, lastLogin: "2 mins ago", loginWeight: 2, time: "Today, 10:24 AM", initial: "P", color: "bg-purple-100 text-purple-600" },
    { id: "CAN-002", name: "Rohit Verma", email: "rohit@gmail.com", role: "Fullstack Engineer", assessment: "NodeJS Mastery", score: 78, status: "Completed", violations: 2, completed: 100, lastLogin: "1 hour ago", loginWeight: 60, time: "Yesterday, 04:35 PM", initial: "R", color: "bg-blue-100 text-blue-600" },
    { id: "CAN-003", name: "Ananya Iyer", email: "ananya@live.com", role: "UI/UX Designer", assessment: "Figma Advanced", score: 92, status: "Completed", violations: 0, completed: 100, lastLogin: "5 mins ago", loginWeight: 5, time: "Today, 09:12 AM", initial: "A", color: "bg-pink-100 text-pink-600" },
    { id: "CAN-004", name: "Vikram Malhotra", email: "vikram@outlook.com", role: "DevOps Engineer", assessment: "AWS Cloud Infrastructure", score: 64, status: "Active", violations: 4, completed: 45, lastLogin: "Yesterday", loginWeight: 1440, time: "2 days ago", initial: "V", color: "bg-orange-100 text-orange-600" },
    { id: "CAN-005", name: "Siddharth Das", email: "sid.das@gmail.com", role: "Frontend Developer", assessment: "React Essentials", score: 45, status: "Pending", violations: 1, completed: 0, lastLogin: "3 days ago", loginWeight: 4320, time: "3 days ago", initial: "S", color: "bg-amber-100 text-amber-600" },
    { id: "CAN-006", name: "Meera Nair", email: "meera.n@gmail.com", role: "Backend Developer", assessment: "NodeJS Mastery", score: 81, status: "Completed", violations: 0, completed: 100, lastLogin: "1 hour ago", loginWeight: 60, time: "Yesterday, 11:20 AM", initial: "M", color: "bg-teal-100 text-teal-600" },
    { id: "CAN-007", name: "Arjun Reddy", email: "arjun.r@yahoo.com", role: "Fullstack Engineer", assessment: "NodeJS Mastery", score: 32, status: "Failed", violations: 3, completed: 100, lastLogin: "45 mins ago", loginWeight: 45, time: "Today, 08:44 AM", initial: "A", color: "bg-rose-100 text-rose-600" },
    { id: "CAN-008", name: "Kriti Deshmukh", email: "kriti@tech.com", role: "Data Scientist", assessment: "Python & ML", score: 95, status: "Completed", violations: 0, completed: 100, lastLogin: "10 mins ago", loginWeight: 10, time: "Today, 10:55 AM", initial: "K", color: "bg-rose-100 text-rose-600" },
    { id: "CAN-010", name: "Sneha Patil", email: "sneha.p@gmail.com", role: "UI/UX Designer", assessment: "Figma Advanced", score: 28, status: "Failed", violations: 1, completed: 100, lastLogin: "12 hours ago", loginWeight: 720, time: "Yesterday, 08:15 PM", initial: "S", color: "bg-cyan-100 text-cyan-600" }
  ]);

  // Performance Optimization: Memoize structural mappings to avoid re-allocation on every render phase
  const assessments = useMemo(() => [...new Set(candidates.map((c) => c.assessment))], [candidates]);
  const roles = useMemo(() => [...new Set(candidates.map((c) => c.role))], [candidates]);

  // Core Mutation Setters via structural callbacks
  const handleDeleteCandidates = useCallback((targetIds) => {
    setCandidates((prev) => prev.filter((c) => !targetIds.includes(c.id)));
    setSelectedCandidates((prev) => prev.filter((id) => !targetIds.includes(id)));
  }, []);

  const handleBulkAssessmentAssign = useCallback((assessmentName) => {
    setCandidates((prev) =>
      prev.map((c) =>
        selectedCandidates.includes(c.id)
          ? { ...c, assessment: assessmentName, score: 0, completed: 0, status: "Pending" }
          : c
      )
    );
    setActiveModal(null);
    setSelectedCandidates([]);
  }, [selectedCandidates]);

  const handleExportCSV = useCallback((targetRows) => {
    const headers = ["ID", "Name", "Email", "Role", "Assessment", "Score", "Completion %", "Violations", "Status", "Last Active"];
    const rows = targetRows.map(c => [c.id, c.name, c.email, c.role, c.assessment, `${c.score}%`, `${c.completed}%`, c.violations, c.status, c.lastLogin]);
    
    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map(e => e.map(val => `"${val}"`).join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `candidates_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  // Performance Optimization: Multi-step filter chain encapsulated inside useMemo cache grid
  const filteredCandidates = useMemo(() => {
    let result = [...candidates];

    if (location.pathname.includes("/active")) result = result.filter((c) => c.status === "Active");
    if (location.pathname.includes("/completed")) result = result.filter((c) => c.status === "Completed");
    if (location.pathname.includes("/pending")) result = result.filter((c) => c.status === "Pending");
    if (location.pathname.includes("/failed")) result = result.filter((c) => c.status === "Failed");
    
    if (selectedStatus) result = result.filter((c) => c.status === selectedStatus);
    if (selectedAssessment) result = result.filter((c) => c.assessment === selectedAssessment);
    if (selectedRole) result = result.filter((c) => c.role === selectedRole);
    if (minScore) result = result.filter((c) => c.score >= Number(minScore));
    if (maxScore) result = result.filter((c) => c.score <= Number(maxScore));
    
    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(lowerSearch) ||
          c.email.toLowerCase().includes(lowerSearch)
      );
    }

    if (sortField) {
      result.sort((a, b) => {
        let valA = sortField === "lastLogin" ? a.loginWeight : a[sortField];
        let valB = sortField === "lastLogin" ? b.loginWeight : b[sortField];

        if (typeof valA === "string") {
          return sortDirection === "asc" ? valA.localeCompare(valB) : valB.localeCompare(valA);
        } else {
          return sortDirection === "asc" ? valA - valB : valB - valA;
        }
      });
    }

    return result;
  }, [candidates, location.pathname, selectedStatus, selectedAssessment, selectedRole, minScore, maxScore, searchTerm, sortField, sortDirection]);

  // Pagination Math Frame
  const totalItems = filteredCandidates.length;
  const totalPages = useMemo(() => Math.ceil(totalItems / itemsPerPage) || 1, [totalItems, itemsPerPage]);
  const startIndex = useMemo(() => (currentPage - 1) * itemsPerPage, [currentPage, itemsPerPage]);
  const paginatedCandidates = useMemo(() => filteredCandidates.slice(startIndex, startIndex + itemsPerPage), [filteredCandidates, startIndex, itemsPerPage]);

  // Row Selection Handlers
  const handleSelectAll = useCallback((e) => {
    if (e.target.checked) {
      const pageIds = paginatedCandidates.map((c) => c.id);
      setSelectedCandidates((prev) => [...new Set([...prev, ...pageIds])]);
    } else {
      const pageIds = paginatedCandidates.map((c) => c.id);
      setSelectedCandidates((prev) => prev.filter((id) => !pageIds.includes(id)));
    }
  }, [paginatedCandidates]);

  const handleSelectRow = useCallback((id) => {
    setSelectedCandidates((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const handleSort = useCallback((field) => {
    setSortField((currentField) => {
      if (currentField === field) {
        setSortDirection((currentDir) => (currentDir === "asc" ? "desc" : "asc"));
        return field;
      }
        setSortDirection("asc");
        return field;
    });
  }, []);

  const getViolationBadge = (count) => {
    if (count === 0) return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-green-50 text-green-700 border border-green-200">Clean</span>;
    if (count <= 2) return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">Warning</span>;
    return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-50 text-rose-700 border border-rose-200">High Risk</span>;
  };

  return (
    <div className="p-3 sm:p-4 pt-1 space-y-3 w-full bg-[#F8FAFC] font-sans antialiased relative min-h-screen">
      {/* Header Context Frame */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900">All Candidates</h1>
          <p className="text-slate-400 text-[11px] font-medium mt-0">View and manage all registered candidates</p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <button 
            onClick={() => handleExportCSV(filteredCandidates)}
            aria-label="Export all candidate profiles to CSV"
            className="flex items-center justify-center gap-1.5 px-3 py-1.5 border border-slate-200 bg-white rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-50 transition shadow-2xs cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <Download size={13} aria-hidden="true" /> <span className="inline">Export All</span>
          </button>
          <button 
            onClick={() => navigate("/admin/candidates/add")} 
            aria-label="Register a new system candidate"
            className="flex items-center justify-center gap-1.5 px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition shadow-2xs cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <Plus size={14} aria-hidden="true" /> <span>Add Candidate</span>
          </button>
        </div>
      </div>

      {/* Ribbon Search & Comprehensive Parameter Filter Controls */}
      <div className="bg-white p-2 rounded-xl border border-slate-100 shadow-xs flex flex-col lg:flex-row items-stretch lg:items-center gap-2">
        <div className="relative flex-1 min-w-0 lg:max-w-xs">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            placeholder="Search by name, email..."
            aria-label="Search candidates by name or email address"
            className="w-full pl-8 pr-3 py-1.5 bg-slate-50/60 border border-slate-200 rounded-lg text-xs font-medium focus:outline-none focus:bg-white text-slate-700 placeholder-slate-400 transition focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
          <div className="w-full sm:w-auto">
            <select
              value={selectedStatus}
              onChange={(e) => { setSelectedStatus(e.target.value); setCurrentPage(1); }}
              aria-label="Filter candidates by verification status"
              className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 font-medium cursor-pointer focus:outline-none hover:bg-slate-50 focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
              <option value="Failed">Failed</option>
            </select>
          </div>

          <div className="w-full sm:w-auto">
            <select
              value={selectedAssessment}
              onChange={(e) => { setSelectedAssessment(e.target.value); setCurrentPage(1); }}
              aria-label="Filter candidates by assigned assessment environment"
              className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 font-medium cursor-pointer focus:outline-none hover:bg-slate-50 focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Assessments</option>
              {assessments.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </div>

          <div className="w-full sm:w-auto">
            <select
              value={selectedRole}
              onChange={(e) => { setSelectedRole(e.target.value); setCurrentPage(1); }}
              aria-label="Filter candidates by engineering role"
              className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 font-medium cursor-pointer focus:outline-none hover:bg-slate-50 focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Roles</option>
              {roles.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </div>

          <div className="col-span-2 sm:col-span-1 flex items-center justify-between sm:justify-start gap-1.5 border border-slate-200 rounded-lg px-2 py-1 bg-slate-50/40 w-full sm:w-auto">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Score:</span>
            <div className="flex items-center gap-1">
              <input
                type="number"
                placeholder="Min"
                value={minScore}
                onChange={(e) => { setMinScore(e.target.value); setCurrentPage(1); }}
                aria-label="Minimum evaluation score threshold"
                className="w-12 px-1 py-0.5 bg-white border border-slate-200 rounded text-[11px] font-semibold text-center focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <span className="text-slate-300 text-xs">-</span>
              <input
                type="number"
                placeholder="Max"
                value={maxScore}
                onChange={(e) => { setMaxScore(e.target.value); setCurrentPage(1); }}
                aria-label="Maximum evaluation score threshold"
                className="w-12 px-1 py-0.5 bg-white border border-slate-200 rounded text-[11px] font-semibold text-center focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <button
            onClick={() => {
              setSelectedStatus(""); setSelectedAssessment(""); setSelectedRole("");
              setSearchTerm(""); setMinScore(""); setMaxScore(""); setSortField("");
              setSelectedCandidates([]); setCurrentPage(1);
            }}
            aria-label="Reset all search matrices and multi-select filters"
            className="col-span-2 sm:col-span-1 flex items-center justify-center gap-1 text-xs font-semibold text-blue-600 px-2 py-1.5 hover:text-blue-700 rounded-lg hover:bg-blue-50 transition w-full sm:w-auto cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <RotateCcw size={12} aria-hidden="true" /> Reset
          </button>
        </div>
      </div>

      {/* Contextual Bulk Action Command Ribbon */}
      {selectedCandidates.length > 0 && (
        <div className="bg-blue-50/80 border border-blue-100 rounded-xl px-3 py-2 flex flex-col md:flex-row items-start md:items-center justify-between gap-2 md:gap-0 transition-all duration-200">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 bg-blue-600 text-white rounded-full flex items-center justify-center text-[11px] font-bold shadow-xs" role="status">
              {selectedCandidates.length}
            </span>
            <p className="text-xs font-semibold text-blue-900">Selected Candidate Profiles</p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto justify-start md:justify-end">
            <button 
              onClick={() => handleExportCSV(candidates.filter(c => selectedCandidates.includes(c.id)))}
              className="flex items-center gap-1 px-2 py-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-[11px] rounded-md transition shadow-3xs cursor-pointer focus:ring-1 focus:ring-blue-500 focus:outline-none"
            >
              <FileSpreadsheet size={12} className="text-slate-400" aria-hidden="true" /> <span>Export</span>
            </button>
            <button 
              onClick={() => setActiveModal("email")}
              className="flex items-center gap-1 px-2 py-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-[11px] rounded-md transition shadow-3xs cursor-pointer focus:ring-1 focus:ring-blue-500 focus:outline-none"
            >
              <Mail size={12} className="text-slate-400" aria-hidden="true" /> <span>Email</span>
            </button>
            <button 
              onClick={() => setActiveModal("assessment")}
              className="flex items-center gap-1 px-2 py-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-[11px] rounded-md transition shadow-3xs cursor-pointer focus:ring-1 focus:ring-blue-500 focus:outline-none"
            >
              <PlusCircle size={12} className="text-slate-400" aria-hidden="true" /> <span>Assign</span>
            </button>
            <button 
              onClick={() => handleDeleteCandidates(selectedCandidates)}
              className="flex items-center gap-1 px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white font-semibold text-[11px] rounded-md transition shadow-3xs cursor-pointer focus:ring-1 focus:ring-rose-500 focus:outline-none"
            >
              <Trash2 size={12} aria-hidden="true" /> <span>Delete</span>
            </button>
          </div>
        </div>
      )}

      {/* Responsive View Switcher: Mobile Card Grid vs Desktop Table Display */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-white">
          <h2 id="directory-heading" className="text-xs font-bold text-slate-800 uppercase tracking-wider">All Candidates Directory</h2>
          <span className="text-[11px] font-medium text-slate-400 md:hidden">Mobile Layout Enabled</span>
        </div>

        {/* 1. Mobile Adaptive Card Grid (Rendered strictly beneath 768px viewports) */}
        <div className="block md:hidden divide-y divide-slate-100" role="region" aria-labelledby="directory-heading">
          {paginatedCandidates.length === 0 ? (
            <div className="py-14 text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 mx-auto text-xl">📋</div>
              <p className="text-sm font-bold text-slate-800">No candidates found</p>
            </div>
          ) : (
            paginatedCandidates.map((cand) => (
              <div key={`card-${cand.id}`} className={`p-4 space-y-3 transition-colors ${selectedCandidates.includes(cand.id) ? "bg-blue-50/20" : "bg-white"}`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      aria-label={`Select ${cand.name} profile metadata`}
                      className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4 cursor-pointer"
                      checked={selectedCandidates.includes(cand.id)}
                      onChange={() => handleSelectRow(cand.id)}
                    />
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${cand.color}`}>
                      {cand.initial}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 leading-tight text-sm">{cand.name}</p>
                      <p className="text-[10px] text-slate-400 font-medium">ID: {cand.id} • {cand.role}</p>
                    </div>
                  </div>
                  <span className={`font-semibold px-2 py-0.5 rounded text-[10px] inline-flex items-center gap-1 ${cand.status === "Active" ? "bg-emerald-50 text-emerald-600" : cand.status === "Completed" ? "bg-blue-50 text-blue-600" : cand.status === "Failed" ? "bg-rose-50 text-rose-600" : "bg-orange-50 text-orange-500"}`}>
                    {cand.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-y-2 gap-x-4 bg-slate-50/60 p-2.5 rounded-xl border border-slate-100 text-[11px] font-medium text-slate-600">
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase font-bold">Assessment</span>
                    <span className="text-slate-800 block truncate">{cand.assessment}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase font-bold">Metrics Progress</span>
                    <span className="text-slate-800 block font-bold">{cand.score}% Score / {cand.completed}% Comp.</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase font-bold">System Violations</span>
                    <div className="mt-0.5">{getViolationBadge(cand.violations)}</div>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase font-bold">Last Log Sequence</span>
                    <span className="text-slate-800 block truncate">{cand.lastLogin}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-slate-400 text-[11px] font-medium">{cand.email}</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => { setSelectedCandidate(cand); setDrawerOpen(true); }}
                      aria-label={`View summary map profile parameters for ${cand.name}`}
                      className="p-1.5 border border-slate-200 bg-white rounded-md hover:bg-slate-50 transition text-slate-600 cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <Eye size={13} />
                    </button>
                    <button
                      onClick={() => navigate(`/admin/candidates/${cand.id}/edit`)}
                      aria-label={`Edit target context profile fields for ${cand.name}`}
                      className="p-1.5 border border-slate-200 bg-white rounded-md hover:bg-slate-50 transition text-slate-600 cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <Edit2 size={13} />
                    </button>
                    <button
                      onClick={() => setActiveMenuId(activeMenuId === cand.id ? null : cand.id)}
                      aria-label="Open context action workflow panel"
                      className="p-1.5 border border-slate-200 bg-white rounded-md text-slate-600 hover:bg-slate-50 transition cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <MoreVertical size={13} />
                    </button>
                  </div>
                </div>

                {/* Mobile Dropdown Action Context Map */}
                {activeMenuId === cand.id && (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-1 mt-1 grid grid-cols-2 gap-1 text-[11px] font-medium animate-fadeIn">
                    <button onClick={() => { setActiveMenuId(null); navigate(`/admin/candidates/${cand.id}`, { state: { candidate: cand } }); }} className="p-2 hover:bg-white text-slate-700 rounded-md transition text-left">View Profile</button>
                    <button onClick={() => { setActiveMenuId(null); navigate(`/admin/candidates/${cand.id}/edit`); }} className="p-2 hover:bg-white text-slate-700 rounded-md transition text-left">Edit Record</button>
                    <button onClick={() => { setActiveMenuId(null); setSelectedCandidates([cand.id]); setActiveModal("assessment"); }} className="p-2 hover:bg-white text-slate-700 rounded-md transition text-left">Assign Test</button>
                    <button onClick={() => { setActiveMenuId(null); setSelectedCandidates([cand.id]); setActiveModal("email"); }} className="p-2 hover:bg-white text-slate-700 rounded-md transition text-left">Send Mail</button>
                    <button onClick={() => { setActiveMenuId(null); handleDeleteCandidates([cand.id]); }} className="p-2 hover:bg-rose-50 text-rose-600 font-bold rounded-md transition text-left col-span-2">Delete Candidate</button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* 2. Desktop Full Matrix Structural Grid (Rendered on viewports greater than or equal to 768px) */}
        <div className="hidden md:block overflow-x-auto overflow-y-auto max-h-[600px]" role="region" aria-labelledby="directory-heading">
          <table className="w-full text-left text-xs table-fixed min-w-[900px]">
            <thead className="sticky top-0 z-10 bg-[#F8FAFC] text-slate-400 text-[10px] font-bold uppercase tracking-wider border-b border-slate-100 select-none">
              <tr>
                <th scope="col" className="py-3 px-4 w-12 text-center">
                  <input
                    type="checkbox"
                    aria-label="Select all candidate profiles visible in current structural view"
                    className="rounded text-blue-600 focus:ring-blue-500 w-3.5 h-3.5 cursor-pointer"
                    onChange={handleSelectAll}
                    checked={paginatedCandidates.length > 0 && paginatedCandidates.every(c => selectedCandidates.includes(c.id))}
                  />
                </th>
                <th scope="col" className="py-3 px-4 w-48 cursor-pointer text-slate-600 hover:text-black transition" onClick={() => handleSort("name")}>
                  <div className="flex items-center gap-1">Candidate <ArrowUpDown size={10} aria-hidden="true" /></div>
                </th>
                <th scope="col" className="py-3 px-4 w-44">Email</th>
                <th scope="col" className="py-3 px-4 w-36">Role</th>
                <th scope="col" className="py-3 px-4 w-40">Assessment</th>
                <th scope="col" className="py-3 px-4 w-24 cursor-pointer text-slate-600 hover:text-black transition" onClick={() => handleSort("score")}>
                  <div className="flex items-center gap-1">Score <ArrowUpDown size={10} aria-hidden="true" /></div>
                </th>
                <th scope="col" className="py-3 px-4 w-28">Completion</th>
                <th scope="col" className="py-3 px-4 w-24">Violations</th>
                <th scope="col" className="py-3 px-4 w-28 cursor-pointer text-slate-600 hover:text-black transition" onClick={() => handleSort("lastLogin")}>
                  <div className="flex items-center gap-1">Last Login <ArrowUpDown size={10} aria-hidden="true" /></div>
                </th>
                <th scope="col" className="py-3 px-4 w-24 cursor-pointer text-slate-600 hover:text-black transition" onClick={() => handleSort("status")}>
                  <div className="flex items-center gap-1">Status <ArrowUpDown size={10} aria-hidden="true" /></div>
                </th>
                <th scope="col" className="py-3 px-4 w-28 text-right pr-6">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 bg-white">
              {paginatedCandidates.length === 0 ? (
                <tr>
                  <td colSpan="11" className="py-14 bg-white text-center">
                    <div className="flex flex-col items-center justify-center space-y-2">
                      <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 text-xl shadow-3xs">📋</div>
                      <p className="text-sm font-bold text-slate-800">No candidates found</p>
                      <p className="text-slate-400 text-[11px] font-medium max-w-[260px]">Try adjusting filters or changing search keywords to view candidate records.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedCandidates.map((cand) => (
                  <tr key={cand.id} className={`hover:bg-slate-50/60 transition-colors ${selectedCandidates.includes(cand.id) ? "bg-blue-50/20" : ""}`}>
                    <td className="py-2.5 px-4 text-center">
                      <input
                        type="checkbox"
                        aria-label={`Select candidate file row parameter for ${cand.name}`}
                        className="rounded text-blue-600 focus:ring-blue-500 w-3.5 h-3.5 cursor-pointer"
                        checked={selectedCandidates.includes(cand.id)}
                        onChange={() => handleSelectRow(cand.id)}
                      />
                    </td>
                    <td className="py-2.5 px-4 font-semibold text-slate-800 truncate">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${cand.color}`} aria-hidden="true">
                          {cand.initial}
                        </div>
                        <div className="truncate">
                          <p className="font-semibold text-slate-800 leading-tight truncate">{cand.name}</p>
                          <p className="text-[10px] text-slate-400 font-medium mt-0.5">ID: {cand.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 px-4 text-slate-500 truncate">{cand.email}</td>
                    <td className="py-2.5 px-4 font-medium text-slate-700 truncate">{cand.role}</td>
                    <td className="py-2.5 px-4 text-slate-500 truncate">{cand.assessment}</td>
                    <td className="py-2.5 px-4 font-bold text-slate-800">{cand.score}%</td>
                    <td className="py-2.5 px-4">
                      <div className="flex items-center gap-2 w-full max-w-[80px]">
                        <span className="font-semibold text-[10px] text-slate-500 w-7 text-right shrink-0">{cand.completed}%</span>
                        <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden" aria-hidden="true">
                          <div className={`h-full rounded-full ${cand.status === "Failed" ? "bg-rose-500" : cand.completed === 100 ? "bg-emerald-500" : "bg-blue-500"}`} style={{ width: `${cand.completed}%` }}></div>
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 px-4 truncate">{getViolationBadge(cand.violations)}</td>
                    <td className="py-2.5 px-4 text-slate-500 font-medium truncate">{cand.lastLogin}</td>
                    <td className="py-2.5 px-4">
                      <span className={`font-semibold px-2 py-0.5 rounded text-[10px] inline-flex items-center gap-1 ${cand.status === "Active" ? "bg-emerald-50 text-emerald-600" : cand.status === "Completed" ? "bg-blue-50 text-blue-600" : cand.status === "Failed" ? "bg-rose-50 text-rose-600" : "bg-orange-50 text-orange-500"}`}>
                        <span className={`w-1 h-1 rounded-full ${cand.status === "Active" ? "bg-emerald-500" : cand.status === "Completed" ? "bg-blue-500" : cand.status === "Failed" ? "bg-rose-500" : "bg-orange-400"}`} aria-hidden="true"></span>
                        {cand.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-right pr-4 relative">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => { setSelectedCandidate(cand); setDrawerOpen(true); }}
                          aria-label={`Open side configuration layout profile overview for ${cand.name}`}
                          className="p-1 border border-slate-200 bg-slate-50 rounded-md hover:bg-slate-100 transition text-slate-600 cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-500"
                        >
                          <Eye size={12} aria-hidden="true" />
                        </button>
                        <button
                          onClick={() => navigate(`/admin/candidates/${cand.id}/edit`)}
                          aria-label={`Route navigation directory matrix path to modifier file for ${cand.name}`}
                          className="p-1 border border-slate-200 bg-slate-50 rounded-md hover:bg-slate-100 transition text-slate-600 cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-500"
                        >
                          <Edit2 size={12} aria-hidden="true" />
                        </button>
                        
                        <div className="relative">
                          <button 
                            onClick={() => setActiveMenuId(activeMenuId === cand.id ? null : cand.id)}
                            aria-label={`Open dynamic actions navigation sub-menu panel for ${cand.name}`}
                            className="p-1 hover:bg-slate-100 rounded-md text-slate-600 transition cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-500"
                          >
                            <MoreVertical size={13} aria-hidden="true" />
                          </button>
                          
                          {activeMenuId === cand.id && (
                            <>
                              <div className="fixed inset-0 AbbeyRoadOverlay z-20" onClick={() => setActiveMenuId(null)} />
                              <div className="absolute right-0 mt-1 w-40 bg-white border border-slate-200 rounded-xl shadow-lg py-1 z-30 text-left font-sans animate-scaleIn">
                                <button onClick={() => { setActiveMenuId(null); navigate(`/admin/candidates/${cand.id}`, { state: { candidate: cand } }); }} className="w-full px-3 py-1.5 text-[11px] text-slate-700 font-medium hover:bg-slate-50 flex items-center gap-1.5 focus:outline-none cursor-pointer">View Profile</button>
                                <button onClick={() => { setActiveMenuId(null); navigate(`/admin/candidates/${cand.id}/edit`); }} className="w-full px-3 py-1.5 text-[11px] text-slate-700 font-medium hover:bg-slate-50 flex items-center gap-1.5 focus:outline-none cursor-pointer">Edit Candidate</button>
                                <button onClick={() => { setActiveMenuId(null); setSelectedCandidates([cand.id]); setActiveModal("assessment"); }} className="w-full px-3 py-1.5 text-[11px] text-slate-700 font-medium hover:bg-slate-50 flex items-center gap-1.5 focus:outline-none cursor-pointer">Assign Assessment</button>
                                <button onClick={() => { setActiveMenuId(null); setSelectedCandidates([cand.id]); setActiveModal("email"); }} className="w-full px-3 py-1.5 text-[11px] text-slate-700 font-medium hover:bg-slate-50 flex items-center gap-1.5 focus:outline-none cursor-pointer">Send Email</button>
                                <div className="border-t border-slate-100 my-0.5" aria-hidden="true"></div>
                                <button onClick={() => { setActiveMenuId(null); handleDeleteCandidates([cand.id]); }} className="w-full px-3 py-1.5 text-[11px] text-rose-600 font-semibold hover:bg-rose-50 flex items-center gap-1.5 focus:outline-none cursor-pointer">Delete Candidate</button>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Interactive Pagination Footer Frame */}
        <div className="px-4 py-3 bg-white border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-0 text-xs font-medium text-slate-500 select-none">
          <p role="status" className="text-center sm:text-left">
            {totalItems === 0 
              ? "Showing 0 to 0 of 0 candidates" 
              : `Showing ${startIndex + 1} to ${Math.min(startIndex + itemsPerPage, totalItems)} of ${totalItems} candidates`}
          </p>

          <div className="flex flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 text-[11px] whitespace-nowrap">Rows per page:</span>
              <select
                value={itemsPerPage}
                onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }}
                aria-label="Select data threshold row distribution limit"
                className="bg-slate-50 border border-slate-200 rounded px-1.5 py-0.5 text-xs text-slate-700 focus:outline-none cursor-pointer font-semibold focus:ring-1 focus:ring-blue-500"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
              </select>
            </div>

            <div className="flex items-center gap-1" role="navigation" aria-label="Pagination navigational directory">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                aria-label="Navigate directory index to preceding page array"
                className="p-1 border border-slate-200 rounded-md bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-40 disabled:hover:bg-white transition cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <ChevronLeft size={14} aria-hidden="true" />
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={`page-nav-${page}`}
                  onClick={() => setCurrentPage(page)}
                  aria-label={`Route operational layout to data viewport segment page ${page}`}
                  aria-current={currentPage === page ? "page" : undefined}
                  className={`w-6 h-6 rounded-md font-bold text-[11px] flex items-center justify-center transition focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer ${currentPage === page ? "bg-blue-600 text-white" : "border border-slate-200 hover:bg-slate-50 text-slate-600"}`}
                >
                  {page}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                aria-label="Navigate directory index to succeeding page array"
                className="p-1 border border-slate-200 rounded-md bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-40 disabled:hover:bg-white transition cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <ChevronRight size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Slide-out Candidate Context Profile Detail Drawer */}
      {drawerOpen && selectedCandidate && (
        <>
          <div className="fixed inset-0 bg-slate-900/30 backdrop-blur-xs z-40 transition-opacity animate-fadeIn" onClick={() => setDrawerOpen(false)} aria-hidden="true" />
          <div 
            role="dialog" 
            aria-modal="true"
            aria-label={`Detailed parameters dashboard tracking for ${selectedCandidate.name}`}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col font-sans border-l border-slate-100 animate-slideLeft"
          >
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-2">
                <User size={15} className="text-slate-500" aria-hidden="true" />
                <h3 className="text-sm font-bold text-slate-800">Candidate Summary Profile</h3>
              </div>
              <button onClick={() => setDrawerOpen(false)} aria-label="Close summary modal map drawer" className="p-1 hover:bg-slate-200/60 rounded-lg text-slate-400 hover:text-slate-600 transition cursor-pointer focus:outline-none">
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 sm:p-5 flex-1 overflow-y-auto space-y-5 text-xs">
              <div className="flex items-center gap-3.5 pb-4 border-b border-slate-100">
                <div className={`w-12 h-12 rounded-full font-bold text-base flex items-center justify-center shadow-xs shrink-0 ${selectedCandidate.color}`} aria-hidden="true">
                  {selectedCandidate.initial}
                </div>
                <div className="min-w-0">
                  <h4 className="text-base font-bold text-slate-900 truncate">{selectedCandidate.name}</h4>
                  <p className="text-slate-400 font-medium text-[11px]">System ID Reference: {selectedCandidate.id}</p>
                </div>
              </div>

              <div className="space-y-3 bg-slate-50/60 border border-slate-100 rounded-xl p-3.5">
                <div className="grid grid-cols-3 gap-1"><span className="text-slate-400 font-medium">Email Adr:</span><span className="col-span-2 font-semibold text-slate-800 break-all">{selectedCandidate.email}</span></div>
                <div className="grid grid-cols-3 gap-1"><span className="text-slate-400 font-medium">Assigned Role:</span><span className="col-span-2 font-semibold text-slate-800 break-words">{selectedCandidate.role}</span></div>
                <div className="grid grid-cols-3 gap-1"><span className="text-slate-400 font-medium">Active Test:</span><span className="col-span-2 font-semibold text-slate-800 break-words">{selectedCandidate.assessment}</span></div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-2xs">
                  <span className="text-slate-400 font-bold uppercase text-[9px] tracking-wider block mb-1">Assessment Score</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-black text-slate-900">{selectedCandidate.score}%</span>
                  </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-2xs">
                  <span className="text-slate-400 font-bold uppercase text-[9px] tracking-wider block mb-1">Completion Progress</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-black text-blue-600">{selectedCandidate.completed}%</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <span id="integrity-label" className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Integrity Evaluation Matrix</span>
                <div 
                  aria-labelledby="integrity-label"
                  className={`flex items-center justify-between p-2.5 rounded-xl border ${selectedCandidate.violations === 0 ? "bg-green-50/50 border-green-100 text-green-800" : "bg-rose-50/50 border-rose-100 text-rose-800"}`}
                >
                  <div className="flex items-center gap-1.5 font-semibold">
                    <ShieldAlert size={14} className={selectedCandidate.violations === 0 ? "text-green-600" : "text-rose-600"} aria-hidden="true" />
                    <span>Total Flagged Flag Violations:</span>
                  </div>
                  <span className="text-sm font-black">{selectedCandidate.violations}</span>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4 space-y-2.5 font-medium text-slate-600">
                <div className="flex items-center gap-2"><Clock size={13} className="text-slate-400" aria-hidden="true" /><span>Last Activity Captured: <b className="text-slate-800 font-semibold">{selectedCandidate.time}</b></span></div>
                <div className="flex items-center gap-2"><CheckCircle2 size={13} className="text-slate-400" aria-hidden="true" /><span>Current State Assignment: <b className="text-slate-800 font-semibold">{selectedCandidate.status}</b></span></div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center gap-2 mt-auto">
              <button 
                onClick={() => { setDrawerOpen(false); navigate(`/admin/candidates/${selectedCandidate.id}/edit`); }}
                className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-xs text-center transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Modify Core Profile
              </button>
              <button onClick={() => setDrawerOpen(false)} className="px-4 py-2 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-semibold transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-slate-300">
                Close
              </button>
            </div>
          </div>
        </>
      )}

      {/* Workflow Execution Modals Framework Overlay */}
      {activeModal === "email" && (
        <div className="fixed inset-0定位 layout z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-fadeIn" role="dialog" aria-modal="true" aria-labelledby="email-modal-title">
          <div className="w-full max-w-md bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden text-xs">
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
              <div id="email-modal-title" className="flex items-center gap-1.5 font-bold text-slate-800"><Mail size={14} className="text-blue-500" aria-hidden="true" /> Send Email Composition</div>
              <button onClick={() => setActiveModal(null)} aria-label="Dismiss email outreach form" className="text-slate-400 hover:text-slate-600 focus:outline-none"><X size={15} aria-hidden="true" /></button>
            </div>
            <div className="p-4 space-y-3">
              <div className="space-y-1">
                <label htmlFor="modal-email-subject" className="font-bold text-slate-500 block">Subject</label>
                <input 
                  id="modal-email-subject"
                  type="text" 
                  value={emailForm.subject} 
                  onChange={(e) => setEmailForm({...emailForm, subject: e.target.value})}
                  placeholder="Enter dynamic subject string..." 
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white text-slate-700 focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="modal-email-message" className="font-bold text-slate-500 block">Message</label>
                <textarea 
                  id="modal-email-message"
                  rows={4}
                  value={emailForm.message}
                  onChange={(e) => setEmailForm({...emailForm, message: e.target.value})}
                  placeholder="Type candidate outreach notes..." 
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white text-slate-700 resize-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
              <button onClick={() => setActiveModal(null)} className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg font-semibold text-slate-600 hover:bg-slate-50 transition focus:outline-none">Cancel</button>
              <button onClick={() => { alert(`Email dispatched successfully to target queues!`); setActiveModal(null); setEmailForm({ subject: "", message: "" }); setSelectedCandidates([]); }} className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold transition focus:outline-none focus:ring-2 focus:ring-blue-500">Send</button>
            </div>
          </div>
        </div>
      )}

      {activeModal === "assessment" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-fadeIn" role="dialog" aria-modal="true" aria-labelledby="assessment-modal-title">
          <div className="w-full max-w-sm bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden text-xs">
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
              <div id="assessment-modal-title" className="flex items-center gap-1.5 font-bold text-slate-800"><ClipboardList size={14} className="text-blue-500" aria-hidden="true" /> Assign System Assessment</div>
              <button onClick={() => setActiveModal(null)} aria-label="Dismiss allocation selector form" className="text-slate-400 hover:text-slate-600 focus:outline-none"><X size={15} aria-hidden="true" /></button>
            </div>
            <div className="p-4 space-y-1">
              <label htmlFor="modal-assessment-select" className="font-bold text-slate-500 block">Select Assessment Environment</label>
              <select 
                id="modal-assessment-select"
                value={targetAssessment} 
                onChange={(e) => setTargetAssessment(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none cursor-pointer text-slate-700 font-medium focus:ring-2 focus:ring-blue-500"
              >
                <option value="React Essentials">React Essentials</option>
                <option value="NodeJS Mastery">NodeJS Mastery</option>
                <option value="AWS Cloud Infrastructure">AWS Cloud Infrastructure</option>
                <option value="Figma Advanced">Figma Advanced</option>
                <option value="Python & ML">Python & ML</option>
              </select>
            </div>
            <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
              <button onClick={() => setActiveModal(null)} className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg font-semibold text-slate-600 hover:bg-slate-50 transition focus:outline-none">Cancel</button>
              <button onClick={() => handleBulkAssessmentAssign(targetAssessment)} className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold transition focus:outline-none focus:ring-2 focus:ring-blue-500">Assign</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllCandidates;

