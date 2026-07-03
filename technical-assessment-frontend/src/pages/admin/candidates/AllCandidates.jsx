import React, { useState } from "react";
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

  // Core Data Source Array (Updated with timestamp indices & Failed status structures)
  const [candidates, setCandidates] = useState([
    { id: "CAN-001", name: "Priya Sharma", email: "priya@gmail.com", role: "Frontend Developer", assessment: "React Essentials", score: 85, status: "Active", violations: 0, completed: 100, lastLogin: "2 mins ago", loginWeight: 2, time: "Today, 10:24 AM", initial: "P", color: "bg-purple-100 text-purple-600" },
    { id: "CAN-002", name: "Rohit Verma", email: "rohit@gmail.com", role: "Fullstack Engineer", assessment: "NodeJS Mastery", score: 78, status: "Completed", violations: 2, completed: 100, lastLogin: "1 hour ago", loginWeight: 60, time: "Yesterday, 04:35 PM", initial: "R", color: "bg-blue-100 text-blue-600" },
    { id: "CAN-003", name: "Ananya Iyer", email: "ananya@live.com", role: "UI/UX Designer", assessment: "Figma Advanced", score: 92, status: "Completed", violations: 0, completed: 100, lastLogin: "5 mins ago", loginWeight: 5, time: "Today, 09:12 AM", initial: "A", color: "bg-pink-100 text-pink-600" },
    { id: "CAN-004", name: "Vikram Malhotra", email: "vikram@outlook.com", role: "DevOps Engineer", assessment: "AWS Cloud Infrastructure", score: 64, status: "Active", violations: 4, completed: 45, lastLogin: "Yesterday", loginWeight: 1440, time: "2 days ago", initial: "V", color: "bg-orange-100 text-orange-600" },
    { id: "CAN-005", name: "Siddharth Das", email: "sid.das@gmail.com", role: "Frontend Developer", assessment: "React Essentials", score: 45, status: "Pending", violations: 1, completed: 0, lastLogin: "3 days ago", loginWeight: 4320, time: "3 days ago", initial: "S", color: "bg-amber-100 text-amber-600" },
    { id: "CAN-006", name: "Meera Nair", email: "meera.n@gmail.com", role: "Backend Developer", assessment: "NodeJS Mastery", score: 81, status: "Completed", violations: 0, completed: 100, lastLogin: "1 hour ago", loginWeight: 60, time: "Yesterday, 11:20 AM", initial: "M", color: "bg-teal-100 text-teal-600" },
    { id: "CAN-007", name: "Arjun Reddy", email: "arjun.r@yahoo.com", role: "Fullstack Engineer", assessment: "NodeJS Mastery", score: 32, status: "Failed", violations: 3, completed: 100, lastLogin: "45 mins ago", loginWeight: 45, time: "Today, 08:44 AM", initial: "A", color: "bg-rose-100 text-rose-600" },
    { id: "CAN-008", name: "Kriti Deshmukh", email: "kriti@tech.com", role: "Data Scientist", assessment: "Python & ML", score: 95, status: "Completed", violations: 0, completed: 100, lastLogin: "10 mins ago", loginWeight: 10, time: "Today, 10:55 AM", initial: "K", color: "bg-rose-100 text-rose-600" },
    { id: "CAN-009", name: "Rohan Joshi", email: "rohanj@gmail.com", role: "DevOps Engineer", assessment: "AWS Cloud Infrastructure", score: 58, status: "Pending", violations: 0, completed: 15, lastLogin: "4 days ago", loginWeight: 5760, time: "4 days ago", initial: "R", color: "bg-emerald-100 text-emerald-600" },
    { id: "CAN-010", name: "Sneha Patil", email: "sneha.p@gmail.com", role: "UI/UX Designer", assessment: "Figma Advanced", score: 28, status: "Failed", violations: 1, completed: 100, lastLogin: "12 hours ago", loginWeight: 720, time: "Yesterday, 08:15 PM", initial: "S", color: "bg-cyan-100 text-cyan-600" }
  ]);

  const assessments = [...new Set(candidates.map((c) => c.assessment))];
  const roles = [...new Set(candidates.map((c) => c.role))];

  // Core Data Actions
  const handleDeleteCandidates = (targetIds) => {
    setCandidates((prev) => prev.filter((c) => !targetIds.includes(c.id)));
    setSelectedCandidates((prev) => prev.filter((id) => !targetIds.includes(id)));
  };

  const handleBulkAssessmentAssign = (assessmentName) => {
    setCandidates((prev) =>
      prev.map((c) =>
        selectedCandidates.includes(c.id)
          ? { ...c, assessment: assessmentName, score: 0, completed: 0, status: "Pending" }
          : c
      )
    );
    setActiveModal(null);
    setSelectedCandidates([]);
  };

  const handleExportCSV = (targetRows) => {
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
  };

  // Filter Chain Architecture
  let filteredCandidates = candidates;

  if (location.pathname.includes("/active")) filteredCandidates = filteredCandidates.filter((c) => c.status === "Active");
  if (location.pathname.includes("/completed")) filteredCandidates = filteredCandidates.filter((c) => c.status === "Completed");
  if (location.pathname.includes("/pending")) filteredCandidates = filteredCandidates.filter((c) => c.status === "Pending");
  if (location.pathname.includes("/failed")) filteredCandidates = filteredCandidates.filter((c) => c.status === "Failed");
  
  if (selectedStatus) filteredCandidates = filteredCandidates.filter((c) => c.status === selectedStatus);
  if (selectedAssessment) filteredCandidates = filteredCandidates.filter((c) => c.assessment === selectedAssessment);
  if (selectedRole) filteredCandidates = filteredCandidates.filter((c) => c.role === selectedRole);
  if (minScore) filteredCandidates = filteredCandidates.filter((c) => c.score >= Number(minScore));
  if (maxScore) filteredCandidates = filteredCandidates.filter((c) => c.score <= Number(maxScore));
  
  if (searchTerm) {
    filteredCandidates = filteredCandidates.filter(
      (c) =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  // Sorting Mechanism Matrix
  const handleSort = (field) => {
    const isAsc = sortField === field && sortDirection === "asc";
    setSortDirection(isAsc ? "desc" : "asc");
    setSortField(field);
  };

  if (sortField) {
    filteredCandidates = [...filteredCandidates].sort((a, b) => {
      // Relative dynamic weight override for calculated relative time string formats
      let valA = sortField === "lastLogin" ? a.loginWeight : a[sortField];
      let valB = sortField === "lastLogin" ? b.loginWeight : b[sortField];

      if (typeof valA === "string") {
        return sortDirection === "asc" ? valA.localeCompare(valB) : valB.localeCompare(valA);
      } else {
        // Reversed sort default direction for time weights so minimum relative unit (2 mins ago) appears first on ascending
        if (sortField === "lastLogin") {
          return sortDirection === "asc" ? valA - valB : valB - valA;
        }
        return sortDirection === "asc" ? valA - valB : valB - valA;
      }
    });
  }

  // Row Selection Mechanics
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      const pageIds = paginatedCandidates.map((c) => c.id);
      setSelectedCandidates((prev) => [...new Set([...prev, ...pageIds])]);
    } else {
      const pageIds = paginatedCandidates.map((c) => c.id);
      setSelectedCandidates((prev) => prev.filter((id) => !pageIds.includes(id)));
    }
  };

  const handleSelectRow = (id) => {
    setSelectedCandidates((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Pagination Math Frame
  const totalItems = filteredCandidates.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCandidates = filteredCandidates.slice(startIndex, startIndex + itemsPerPage);

  const getViolationBadge = (count) => {
    if (count === 0) return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-green-50 text-green-700 border border-green-200">Clean</span>;
    if (count <= 2) return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">Warning</span>;
    return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-50 text-rose-700 border border-rose-200">High Risk</span>;
  };

  return (
    <div className="p-4 pt-1 space-y-3 w-full bg-[#F8FAFC] font-sans antialiased relative min-h-screen">
      {/* Header Context Frame */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">All Candidates</h1>
          <p className="text-slate-400 text-[11px] font-medium mt-0">View and manage all registered candidates</p>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => handleExportCSV(filteredCandidates)}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 bg-white rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-50 transition shadow-2xs"
          >
            <Download size={13} /> Export All
          </button>
          <button onClick={() => navigate("/admin/candidates/add")} className="flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition shadow-2xs">
            <Plus size={14} /> Add Candidate
          </button>
        </div>
      </div>

      {/* Ribbon Search & Comprehensive Parameter Filter Controls */}
      <div className="bg-white p-2 rounded-xl border border-slate-100 shadow-xs flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            placeholder="Search by name, email..."
            className="w-full pl-8 pr-3 py-1.5 bg-slate-50/60 border border-slate-200 rounded-lg text-xs font-medium focus:outline-none focus:bg-white text-slate-700 placeholder-slate-400 transition"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedStatus}
            onChange={(e) => { setSelectedStatus(e.target.value); setCurrentPage(1); }}
            className="px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 font-medium cursor-pointer focus:outline-none hover:bg-slate-50"
          >
            <option value="">All Status</option>
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
            <option value="Pending">Pending</option>
            <option value="Failed">Failed</option>
          </select>

          <select
            value={selectedAssessment}
            onChange={(e) => { setSelectedAssessment(e.target.value); setCurrentPage(1); }}
            className="px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 font-medium cursor-pointer focus:outline-none hover:bg-slate-50"
          >
            <option value="">All Assessments</option>
            {assessments.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>

          <select
            value={selectedRole}
            onChange={(e) => { setSelectedRole(e.target.value); setCurrentPage(1); }}
            className="px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 font-medium cursor-pointer focus:outline-none hover:bg-slate-50"
          >
            <option value="">All Roles</option>
            {roles.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>

          <div className="flex items-center gap-1.5 border border-slate-200 rounded-lg px-2 py-0.5 bg-slate-50/40">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Score:</span>
            <input
              type="number"
              placeholder="Min"
              value={minScore}
              onChange={(e) => { setMinScore(e.target.value); setCurrentPage(1); }}
              className="w-12 px-1 py-1 bg-white border border-slate-200 rounded text-[11px] font-semibold text-center focus:outline-none"
            />
            <span className="text-slate-300 text-xs">-</span>
            <input
              type="number"
              placeholder="Max"
              value={maxScore}
              onChange={(e) => { setMaxScore(e.target.value); setCurrentPage(1); }}
              className="w-12 px-1 py-1 bg-white border border-slate-200 rounded text-[11px] font-semibold text-center focus:outline-none"
            />
          </div>

          <button
            onClick={() => {
              setSelectedStatus(""); setSelectedAssessment(""); setSelectedRole("");
              setSearchTerm(""); setMinScore(""); setMaxScore(""); setSortField("");
              setSelectedCandidates([]); setCurrentPage(1);
            }}
            className="flex items-center gap-1 text-xs font-semibold text-blue-600 px-2 py-1.5 hover:text-blue-700 rounded-lg hover:bg-blue-50 transition"
          >
            <RotateCcw size={12} /> Reset
          </button>
        </div>
      </div>

      {/* Contextual Bulk Action Command Ribbon */}
      {selectedCandidates.length > 0 && (
        <div className="bg-blue-50/80 border border-blue-100 rounded-xl px-4 py-2 flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 bg-blue-600 text-white rounded-full flex items-center justify-center text-[11px] font-bold shadow-xs">
              {selectedCandidates.length}
            </span>
            <p className="text-xs font-semibold text-blue-900">Selected Candidate Profiles</p>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => handleExportCSV(candidates.filter(c => selectedCandidates.includes(c.id)))}
              className="flex items-center gap-1 px-2.5 py-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-[11px] rounded-md transition shadow-3xs"
            >
              <FileSpreadsheet size={12} className="text-slate-400" /> Export Selected
            </button>
            <button 
              onClick={() => setActiveModal("email")}
              className="flex items-center gap-1 px-2.5 py-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-[11px] rounded-md transition shadow-3xs"
            >
              <Mail size={12} className="text-slate-400" /> Send Email
            </button>
            <button 
              onClick={() => setActiveModal("assessment")}
              className="flex items-center gap-1 px-2.5 py-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-[11px] rounded-md transition shadow-3xs"
            >
              <PlusCircle size={12} className="text-slate-400" /> Assign Assessment
            </button>
            <button 
              onClick={() => handleDeleteCandidates(selectedCandidates)}
              className="flex items-center gap-1 px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white font-semibold text-[11px] rounded-md transition shadow-3xs"
            >
              <Trash2 size={12} /> Delete Selected
            </button>
          </div>
        </div>
      )}

      {/* Main Core Records Storage Shell */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider">All Candidates Directory</h2>
        </div>

        <div className="overflow-x-auto overflow-y-auto max-h-[600px]">
          <table className="w-full text-left text-xs whitespace-nowrap">
            <thead className="sticky top-0 z-10 bg-[#F8FAFC] text-slate-400 text-[10px] font-bold uppercase tracking-wider border-b border-slate-100 select-none">
              <tr>
                <th className="py-3 px-4 w-10">
                  <input
                    type="checkbox"
                    className="rounded text-blue-600 focus:ring-blue-500 w-3.5 h-3.5 cursor-pointer"
                    onChange={handleSelectAll}
                    checked={paginatedCandidates.length > 0 && paginatedCandidates.every(c => selectedCandidates.includes(c.id))}
                  />
                </th>
                <th className="py-3 px-4 cursor-pointer text-slate-600 hover:text-black transition" onClick={() => handleSort("name")}>
                  <div className="flex items-center gap-1">Candidate <ArrowUpDown size={10} /></div>
                </th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Assessment</th>
                <th className="py-3 px-4 cursor-pointer text-slate-600 hover:text-black transition" onClick={() => handleSort("score")}>
                  <div className="flex items-center gap-1">Score <ArrowUpDown size={10} /></div>
                </th>
                <th className="py-3 px-4">Completion</th>
                <th className="py-3 px-4">Violations</th>
                <th className="py-3 px-4 cursor-pointer text-slate-600 hover:text-black transition" onClick={() => handleSort("lastLogin")}>
                  <div className="flex items-center gap-1">Last Login <ArrowUpDown size={10} /></div>
                </th>
                <th className="py-3 px-4 cursor-pointer text-slate-600 hover:text-black transition" onClick={() => handleSort("status")}>
                  <div className="flex items-center gap-1">Status <ArrowUpDown size={10} /></div>
                </th>
                <th className="py-3 px-4 text-right pr-6">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {paginatedCandidates.length === 0 ? (
                <tr>
                  <td colSpan="11" className="py-14 bg-white">
                    <div className="flex flex-col items-center justify-center text-center space-y-2">
                      <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 text-xl shadow-3xs">📋</div>
                      <p className="text-sm font-bold text-slate-800">No candidates found</p>
                      <p className="text-slate-400 text-[11px] font-medium max-w-[260px]">Try adjusting filters or changing search keywords to view candidate records.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedCandidates.map((cand) => (
                  <tr key={cand.id} className={`hover:bg-slate-50/60 transition-colors ${selectedCandidates.includes(cand.id) ? "bg-blue-50/20" : ""}`}>
                    <td className="py-2.5 px-4">
                      <input
                        type="checkbox"
                        className="rounded text-blue-600 focus:ring-blue-500 w-3.5 h-3.5 cursor-pointer"
                        checked={selectedCandidates.includes(cand.id)}
                        onChange={() => handleSelectRow(cand.id)}
                      />
                    </td>
                    <td className="py-2.5 px-4 font-semibold text-slate-800">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${cand.color}`}>
                          {cand.initial}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800 leading-tight">{cand.name}</p>
                          <p className="text-[10px] text-slate-400 font-medium mt-0.5">ID: {cand.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 px-4 text-slate-500">{cand.email}</td>
                    <td className="py-2.5 px-4 font-medium text-slate-700">{cand.role}</td>
                    <td className="py-2.5 px-4 text-slate-500">{cand.assessment}</td>
                    <td className="py-2.5 px-4 font-bold text-slate-800">{cand.score}%</td>
                    <td className="py-2.5 px-4">
                      <div className="flex items-center gap-2 w-24">
                        <span className="font-semibold text-[10px] text-slate-500 w-7 text-right">{cand.completed}%</span>
                        <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${cand.status === "Failed" ? "bg-rose-500" : cand.completed === 100 ? "bg-emerald-500" : "bg-blue-500"}`} style={{ width: `${cand.completed}%` }}></div>
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 px-4">{getViolationBadge(cand.violations)}</td>
                    <td className="py-2.5 px-4 text-slate-500 font-medium">{cand.lastLogin}</td>
                    <td className="py-2.5 px-4">
                      <span className={`font-semibold px-2 py-0.5 rounded text-[10px] inline-flex items-center gap-1 ${cand.status === "Active" ? "bg-emerald-50 text-emerald-600" : cand.status === "Completed" ? "bg-blue-50 text-blue-600" : cand.status === "Failed" ? "bg-rose-50 text-rose-600" : "bg-orange-50 text-orange-500"}`}>
                        <span className={`w-1 h-1 rounded-full ${cand.status === "Active" ? "bg-emerald-500" : cand.status === "Completed" ? "bg-blue-500" : cand.status === "Failed" ? "bg-rose-500" : "bg-orange-400"}`}></span>
                        {cand.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-right pr-4 relative">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => { setSelectedCandidate(cand); setDrawerOpen(true); }}
                          className="p-1 border border-slate-200 bg-slate-50 rounded-md hover:bg-slate-100 transition text-slate-600"
                        >
                          <Eye size={12} />
                        </button>
                        <button
                          onClick={() => navigate(`/admin/candidates/${cand.id}/edit`)}
                          className="p-1 border border-slate-200 bg-slate-50 rounded-md hover:bg-slate-100 transition text-slate-600"
                        >
                          <Edit2 size={12} />
                        </button>
                        
                        <div className="relative">
                          <button 
                            onClick={() => setActiveMenuId(activeMenuId === cand.id ? null : cand.id)}
                            className="p-1 hover:bg-slate-100 rounded-md text-slate-600 transition"
                          >
                            <MoreVertical size={13} />
                          </button>
                          
                          {activeMenuId === cand.id && (
                            <>
                              <div className="fixed inset-0 z-20" onClick={() => setActiveMenuId(null)} />
                              <div className="absolute right-0 mt-1 w-40 bg-white border border-slate-200 rounded-xl shadow-lg py-1 z-30 text-left font-sans animate-scaleIn">
                                <button onClick={() => { setActiveMenuId(null); navigate(`/admin/candidates/${cand.id}`, { state: { candidate: cand } }); }} className="w-full px-3 py-1.5 text-[11px] text-slate-700 font-medium hover:bg-slate-50 flex items-center gap-1.5">View Profile</button>                                <button onClick={() => { setActiveMenuId(null); navigate(`/admin/candidates/${cand.id}/edit`); }} className="w-full px-3 py-1.5 text-[11px] text-slate-700 font-medium hover:bg-slate-50 flex items-center gap-1.5">Edit Candidate</button>
                                <button onClick={() => { setActiveMenuId(null); setSelectedCandidates([cand.id]); setActiveModal("assessment"); }} className="w-full px-3 py-1.5 text-[11px] text-slate-700 font-medium hover:bg-slate-50 flex items-center gap-1.5">Assign Assessment</button>
                                <button onClick={() => { setActiveMenuId(null); setSelectedCandidates([cand.id]); setActiveModal("email"); }} className="w-full px-3 py-1.5 text-[11px] text-slate-700 font-medium hover:bg-slate-50 flex items-center gap-1.5">Send Email</button>
                                <div className="border-t border-slate-100 my-0.5"></div>
                                <button onClick={() => { setActiveMenuId(null); handleDeleteCandidates([cand.id]); }} className="w-full px-3 py-1.5 text-[11px] text-rose-600 font-semibold hover:bg-rose-50 flex items-center gap-1.5">Delete Candidate</button>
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

        {/* Real Functioning Interactive Pagination Footer Frame */}
        <div className="px-4 py-3 bg-white border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-500 select-none">
          <p>
            {totalItems === 0 
              ? "Showing 0 to 0 of 0 candidates" 
              : `Showing ${startIndex + 1} to ${Math.min(startIndex + itemsPerPage, totalItems)} of ${totalItems} candidates`}
          </p>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 text-[11px]">Rows per page:</span>
              <select
                value={itemsPerPage}
                onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }}
                className="bg-slate-50 border border-slate-200 rounded px-1.5 py-0.5 text-xs text-slate-700 focus:outline-none cursor-pointer font-semibold"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
              </select>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="p-1 border border-slate-200 rounded-md bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-40 disabled:hover:bg-white transition cursor-pointer"
              >
                <ChevronLeft size={14} />
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-6 h-6 rounded-md font-bold text-[11px] flex items-center justify-center transition ${currentPage === page ? "bg-blue-600 text-white" : "border border-slate-200 hover:bg-slate-50 text-slate-600"}`}
                >
                  {page}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="p-1 border border-slate-200 rounded-md bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-40 disabled:hover:bg-white transition cursor-pointer"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Slide-out Candidate Context Profile Detail Drawer */}
      {drawerOpen && selectedCandidate && (
        <>
          <div className="fixed inset-0 bg-slate-900/30 backdrop-blur-xs z-40 transition-opacity" onClick={() => setDrawerOpen(false)} />
          <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col font-sans border-l border-slate-100 animate-slideLeft">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-2">
                <User size={15} className="text-slate-500" />
                <h3 className="text-sm font-bold text-slate-800">Candidate Summary Profile</h3>
              </div>
              <button onClick={() => setDrawerOpen(false)} className="p-1 hover:bg-slate-200/60 rounded-lg text-slate-400 hover:text-slate-600 transition">
                <X size={16} />
              </button>
            </div>

            <div className="p-5 flex-1 overflow-y-auto space-y-5 text-xs">
              <div className="flex items-center gap-3.5 pb-4 border-b border-slate-100">
                <div className={`w-12 h-12 rounded-full font-bold text-base flex items-center justify-center shadow-xs ${selectedCandidate.color}`}>
                  {selectedCandidate.initial}
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">{selectedCandidate.name}</h4>
                  <p className="text-slate-400 font-medium text-[11px]">System ID Reference: {selectedCandidate.id}</p>
                </div>
              </div>

              <div className="space-y-3 bg-slate-50/60 border border-slate-100 rounded-xl p-3.5">
                <div className="grid grid-cols-3"><span className="text-slate-400 font-medium">Email Adr:</span><span className="col-span-2 font-semibold text-slate-800">{selectedCandidate.email}</span></div>
                <div className="grid grid-cols-3"><span className="text-slate-400 font-medium">Assigned Role:</span><span className="col-span-2 font-semibold text-slate-800">{selectedCandidate.role}</span></div>
                <div className="grid grid-cols-3"><span className="text-slate-400 font-medium">Active Test:</span><span className="col-span-2 font-semibold text-slate-800">{selectedCandidate.assessment}</span></div>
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
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Integrity Evaluation Matrix</label>
                <div className={`flex items-center justify-between p-2.5 rounded-xl border ${selectedCandidate.violations === 0 ? "bg-green-50/50 border-green-100 text-green-800" : "bg-rose-50/50 border-rose-100 text-rose-800"}`}>
                  <div className="flex items-center gap-1.5 font-semibold">
                    <ShieldAlert size={14} className={selectedCandidate.violations === 0 ? "text-green-600" : "text-rose-600"} />
                    <span>Total Flagged Flag Violations:</span>
                  </div>
                  <span className="text-sm font-black">{selectedCandidate.violations}</span>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4 space-y-2.5 font-medium text-slate-600">
                <div className="flex items-center gap-2"><Clock size={13} className="text-slate-400" /><span>Last Activity Captured: <b className="text-slate-800 font-semibold">{selectedCandidate.time}</b></span></div>
                <div className="flex items-center gap-2"><CheckCircle2 size={13} className="text-slate-400" /><span>Current State Assignment: <b className="text-slate-800 font-semibold">{selectedCandidate.status}</b></span></div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center gap-2">
              <button 
                onClick={() => { setDrawerOpen(false); navigate(`/admin/candidates/${selectedCandidate.id}/edit`); }}
                className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-xs text-center transition"
              >
                Modify Core Profile
              </button>
              <button onClick={() => setDrawerOpen(false)} className="px-4 py-2 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-semibold transition">
                Close
              </button>
            </div>
          </div>
        </>
      )}

      {/* Workflow Execution Modals Framework Overlay */}
      {activeModal === "email" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden text-xs">
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-1.5 font-bold text-slate-800"><Mail size={14} className="text-blue-500" /> Send Email Composition</div>
              <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-600"><X size={15} /></button>
            </div>
            <div className="p-4 space-y-3">
              <div className="space-y-1">
                <label className="font-bold text-slate-500">Subject</label>
                <input 
                  type="text" 
                  value={emailForm.subject} 
                  onChange={(e) => setEmailForm({...emailForm, subject: e.target.value})}
                  placeholder="Enter dynamic subject string..." 
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white text-slate-700"
                />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-slate-500">Message</label>
                <textarea 
                  rows={4}
                  value={emailForm.message}
                  onChange={(e) => setEmailForm({...emailForm, message: e.target.value})}
                  placeholder="Type candidate outreach notes..." 
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white text-slate-700 resize-none"
                />
              </div>
            </div>
            <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
              <button onClick={() => setActiveModal(null)} className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg font-semibold text-slate-600 hover:bg-slate-50 transition">Cancel</button>
              <button onClick={() => { alert(`Email dispatched successfully to target queues!`); setActiveModal(null); setEmailForm({ subject: "", message: "" }); setSelectedCandidates([]); }} className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold transition">Send</button>
            </div>
          </div>
        </div>
      )}

      {activeModal === "assessment" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="w-full max-w-sm bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden text-xs">
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-1.5 font-bold text-slate-800"><ClipboardList size={14} className="text-blue-500" /> Assign System Assessment</div>
              <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-600"><X size={15} /></button>
            </div>
            <div className="p-4 space-y-1">
              <label className="font-bold text-slate-500">Select Assessment Environment</label>
              <select 
                value={targetAssessment} 
                onChange={(e) => setTargetAssessment(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none cursor-pointer text-slate-700 font-medium"
              >
                <option value="React Essentials">React Essentials</option>
                <option value="NodeJS Mastery">NodeJS Mastery</option>
                <option value="AWS Cloud Infrastructure">AWS Cloud Infrastructure</option>
                <option value="Figma Advanced">Figma Advanced</option>
                <option value="Python & ML">Python & ML</option>
              </select>
            </div>
            <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
              <button onClick={() => setActiveModal(null)} className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg font-semibold text-slate-600 hover:bg-slate-50 transition">Cancel</button>
              <button onClick={() => handleBulkAssessmentAssign(targetAssessment)} className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold transition">Assign</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllCandidates;