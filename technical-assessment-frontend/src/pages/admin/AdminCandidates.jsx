import React, { useState, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Download,
  ChevronDown,
  Plus,
  Users,
  CheckCircle,
  Award,
  Clock,
  Search,
  RotateCcw,
  Eye,
  Edit2,
  MoreVertical,
  X,
} from "lucide-react";

// Static Initial Configuration Data
const INITIAL_CANDIDATE_LIST = [
  { id: "CAN-00124", name: "Priya Sharma", email: "priya@gmail.com", role: "Frontend Developer", assessment: "Web Development", score: 85, status: "Active", time: "Today, 10:24 AM", initial: "P", color: "bg-purple-100 text-purple-600", violations: 0 },
  { id: "CAN-00123", name: "Rohit Verma", email: "rohit@gmail.com", role: "React Assessment", assessment: "Frontend", score: 78, status: "Completed", time: "Yesterday, 04:35 PM", initial: "R", color: "bg-blue-100 text-blue-600", violations: 2 }
];

const CandidatesContent = () => {
  const navigate = useNavigate();

  // Filter States
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedAssessment, setSelectedAssessment] = useState("");
  const [selectedRole, setSelectedRole] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  
  // Actions Dropdown Menu State
  const [activeMenuId, setActiveMenuId] = useState(null);

  // Profile Preview Drawer States
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // 1. Memoized Dynamic Dropdown Metadata to prevent unnecessary recalculation array loops
  const assessments = useMemo(() => {
    return [...new Set(INITIAL_CANDIDATE_LIST.map((candidate) => candidate.assessment))];
  }, []);

  const roles = useMemo(() => {
    return [...new Set(INITIAL_CANDIDATE_LIST.map((candidate) => candidate.role))];
  }, []);

  // 2. Optimized High-Performance Filter Logic Pipeline
  const filteredCandidates = useMemo(() => {
    return INITIAL_CANDIDATE_LIST.filter((candidate) => {
      if (selectedStatus && candidate.status !== selectedStatus) return false;
      if (selectedAssessment && candidate.assessment !== selectedAssessment) return false;
      if (selectedRole && candidate.role !== selectedRole) return false;
      if (searchTerm) {
        const query = searchTerm.toLowerCase();
        return (
          candidate.name.toLowerCase().includes(query) ||
          candidate.email.toLowerCase().includes(query) ||
          candidate.assessment.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [selectedStatus, selectedAssessment, selectedRole, searchTerm]);

  // 3. Memoized Analytics Calculations
  const analytics = useMemo(() => {
    const total = INITIAL_CANDIDATE_LIST.length;
    const active = INITIAL_CANDIDATE_LIST.filter(c => c.status === "Active").length;
    const completed = INITIAL_CANDIDATE_LIST.filter(c => c.status === "Completed").length;
    const pending = INITIAL_CANDIDATE_LIST.filter(c => c.status === "Pending").length;
    const averageScore = total > 0 
      ? Math.round(INITIAL_CANDIDATE_LIST.reduce((sum, c) => sum + c.score, 0) / total) 
      : 0;

    return { total, active, completed, pending, averageScore };
  }, []);

  // Handlers wrapped in useCallback to avoid context reference breakage
  const handleResetFilters = useCallback(() => {
    setSelectedStatus("");
    setSelectedAssessment("");
    setSelectedRole("");
    setSearchTerm("");
  }, []);

  return (
    <main className="p-3 sm:p-4 md:p-6 space-y-4 w-full bg-[#F8FAFC] min-h-screen font-sans antialiased relative overflow-x-hidden">
      
      {/* Header View: Fully Mobile Fluid Adaptable Header layout */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Candidates</h1>
          <p className="text-slate-500 text-xs mt-0.5">
            Manage and monitor all assessment candidates
          </p>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button 
            type="button"
            className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-2 border border-slate-200 bg-white rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-200 transition shadow-xs"
            aria-label="Export candidate roster list records"
          >
            <Download size={14} className="text-slate-400" />
            <span>Export</span>
            <ChevronDown size={12} className="text-slate-400 ml-0.5" />
          </button>
          <button 
            type="button"
            onClick={() => navigate("/admin/candidates/add")}
            className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white rounded-lg text-xs font-semibold transition shadow-xs"
          >
            <Plus size={14} />
            <span>Add Candidate</span>
          </button>
        </div>
      </div>

      {/* Analytics Rows: Grid layouts stack from single column on 320px up to 5 cols on lg sizes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        {/* Total Candidates */}
        <div
          onClick={() => navigate("/admin/candidates/all")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && navigate("/admin/candidates/all")}
          className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs cursor-pointer hover:shadow-md hover:border-blue-300 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label={`Total candidates parameter metric score: ${analytics.total}`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-slate-900">{analytics.total}</p>
              <h2 className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">Total Candidates</h2>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0" aria-hidden="true">
              <Users size={20} className="text-blue-600" />
            </div>
          </div>
        </div>

        {/* Active Candidates */}
        <div
          onClick={() => navigate("/admin/candidates/active")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && navigate("/admin/candidates/active")}
          className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs cursor-pointer hover:shadow-md hover:border-emerald-300 transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500"
          aria-label={`Active candidates count status indicator metric score: ${analytics.active}`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-slate-900">{analytics.active}</p>
              <h2 className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">Active Candidates</h2>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0" aria-hidden="true">
              <CheckCircle size={20} className="text-emerald-600" />
            </div>
          </div>
        </div>

        {/* Completed Assessments */}
        <div
          onClick={() => navigate("/admin/candidates/completed")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && navigate("/admin/candidates/completed")}
          className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs cursor-pointer hover:shadow-md hover:border-purple-300 transition-all focus:outline-none focus:ring-2 focus:ring-purple-500"
          aria-label={`Completed assessments calculation tracker count: ${analytics.completed}`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-slate-900">{analytics.completed}</p>
              <h2 className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">Completed</h2>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-purple-50 flex items-center justify-center shrink-0" aria-hidden="true">
              <Award size={20} className="text-purple-600" />
            </div>
          </div>
        </div>

        {/* Pending Assessments */}
        <div
          onClick={() => navigate("/admin/candidates/pending")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && navigate("/admin/candidates/pending")}
          className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs cursor-pointer hover:shadow-md hover:border-orange-300 transition-all focus:outline-none focus:ring-2 focus:ring-orange-500"
          aria-label={`Pending assessments calculation tracker count: ${analytics.pending}`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-slate-900">{analytics.pending}</p>
              <h2 className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">Pending</h2>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-orange-50 flex items-center justify-center shrink-0" aria-hidden="true">
              <Clock size={20} className="text-orange-500" />
            </div>
          </div>
        </div>

        {/* Average Score */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs" aria-label={`Average calculated score metric parameter: ${analytics.averageScore} percent`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-slate-900">{analytics.averageScore}%</p>
              <h2 className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">Average Score</h2>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0" aria-hidden="true">
              <Award size={20} className="text-blue-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filter Options Ribbon Wrapper */}
      <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="relative flex-1 min-w-0">
          <label htmlFor="candidate-search-input" className="sr-only">Search by name, email, or assessment</label>
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            id="candidate-search-input"
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search name, email or assessment..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 placeholder-slate-400 text-slate-700 font-medium transition-all"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex-1 min-w-[110px]">
            <label htmlFor="status-select-filter" className="sr-only">Filter by status</label>
            <select
              id="status-select-filter"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-2 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 font-medium cursor-pointer hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
            </select>
          </div>

          <div className="flex-1 min-w-[120px]">
            <label htmlFor="assessment-select-filter" className="sr-only">Filter by assessment</label>
            <select
              id="assessment-select-filter"
              value={selectedAssessment}
              onChange={(e) => setSelectedAssessment(e.target.value)}
              className="w-full px-2 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 font-medium cursor-pointer hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Assessments</option>
              {assessments.map((assessment) => (
                <option key={assessment} value={assessment}>{assessment}</option>
              ))}
            </select>
          </div>

          <div className="flex-1 min-w-[110px]">
            <label htmlFor="role-select-filter" className="sr-only">Filter by job role</label>
            <select
              id="role-select-filter"
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="w-full px-2 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 font-medium cursor-pointer hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Roles</option>
              {roles.map((role) => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </div>

          {/* Reset Engine Button */}
          <button
            type="button"
            onClick={handleResetFilters}
            className="flex items-center justify-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 focus:outline-none focus:underline px-2 py-1.5"
          >
            <RotateCcw size={13} aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main Records Presentation Block */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <h2 className="text-sm font-bold text-slate-800">Recent Candidates</h2>
          <p className="text-xs text-slate-400">Latest assessment participants</p>
        </div>

        {/* Responsive Table UI Component Layer: Layout transforms perfectly to Horizontal Container safe framework */}
        <div className="w-full overflow-x-auto min-w-full inline-block align-middle">
          <div className="overflow-hidden">
            <table className="w-full text-left text-xs min-w-[800px]">
              <thead className="bg-[#F8FAFC] text-slate-400 text-[10px] font-bold uppercase tracking-wider border-b border-slate-100">
                <tr>
                  <th scope="col" className="py-3 px-4">Candidate</th>
                  <th scope="col" className="py-3 px-4">Email</th>
                  <th scope="col" className="py-3 px-4">Role / Assessment</th>
                  <th scope="col" className="py-3 px-4">Score</th>
                  <th scope="col" className="py-3 px-4">Status</th>
                  <th scope="col" className="py-3 px-4">Violations</th>
                  <th scope="col" className="py-3 px-4">Last Activity</th>
                  <th scope="col" className="py-3 px-4 text-right pr-6">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100/70">
                {filteredCandidates.slice(0, 8).map((cand) => (
                  <tr key={cand.id} className="hover:bg-slate-50/40 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-7 h-7 rounded-full font-bold text-[11px] flex items-center justify-center shrink-0 ${cand.color}`} aria-hidden="true">
                          {cand.initial}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800 text-xs leading-tight">{cand.name}</p>
                          <p className="text-[10px] text-slate-400 font-medium mt-0.5">ID: {cand.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-slate-500 font-normal">{cand.email}</td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-slate-800 leading-tight">{cand.role}</p>
                      <p className="text-[10px] text-slate-400 font-medium mt-0.5">{cand.assessment}</p>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2 max-w-[100px]">
                        <span className="font-bold text-slate-700 min-w-[22px] text-right text-[11px]">{cand.score}%</span>
                        <div className="w-full h-1 bg-slate-100 rounded-full" aria-hidden="true">
                          <div className="h-full bg-blue-500 rounded-full" style={{ width: `${cand.score}%` }}></div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span 
                        className={`font-semibold px-2 py-0.5 rounded text-[10px] inline-flex items-center gap-1 ${
                          cand.status === "Active" 
                            ? "bg-emerald-50 text-emerald-600" 
                            : cand.status === "Completed"
                            ? "bg-blue-50 text-blue-600"
                            : "bg-orange-50 text-orange-500"
                        }`}
                      >
                        <span className={`w-1 h-1 rounded-full ${cand.status === "Active" ? "bg-emerald-500" : cand.status === "Completed" ? "bg-blue-500" : "bg-orange-400"}`} aria-hidden="true"></span>
                        {cand.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                          cand.violations === 0
                            ? "bg-green-100 text-green-600"
                            : cand.violations <= 2
                            ? "bg-orange-100 text-orange-600"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {cand.violations} {cand.violations === 1 ? 'violation' : 'violations'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-500 font-medium text-[11px] whitespace-nowrap">
                      {cand.time}
                    </td>
                    <td className="py-3 px-4 text-right pr-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCandidate(cand);
                            setIsDrawerOpen(true);
                          }}
                          className="p-1.5 text-slate-700 hover:text-blue-600 border border-slate-200 bg-white rounded-md transition shadow-2xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                          aria-label={`Preview status profiles info metrics summary for candidate: ${cand.name}`}
                        >
                          <Eye size={13} />
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate(`/admin/candidates/${cand.id}/edit`)}
                          className="p-1.5 text-slate-700 hover:text-amber-600 border border-slate-200 bg-white rounded-md transition shadow-2xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                          aria-label={`Edit details file information matrix profile for: ${cand.name}`}
                        >
                          <Edit2 size={13} />
                        </button>
                        
                        {/* Dynamic Action Trigger Dropdown Anchor */}
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => setActiveMenuId(activeMenuId === cand.id ? null : cand.id)}
                            className="p-1.5 text-slate-600 hover:text-slate-900 border border-slate-200 bg-white rounded-md transition shadow-2xs focus:outline-none focus:ring-2 focus:ring-slate-500 flex items-center"
                            aria-expanded={activeMenuId === cand.id}
                            aria-label={`Open context structural choices list menu action for ${cand.name}`}
                          >
                            <MoreVertical size={13} />
                          </button>

                          {activeMenuId === cand.id && (
                            <>
                              {/* Overlay Backdrop element dismissing action matrix stack menus */}
                              <div className="fixed inset-0 z-20" onClick={() => setActiveMenuId(null)} />
                              <div className="absolute right-0 mt-1 w-44 bg-white border border-slate-200 rounded-xl shadow-xl py-1 z-30 text-left">
                                <button
                                  type="button"
                                  onClick={() => { setActiveMenuId(null); navigate(`/admin/candidates/${cand.id}`); }}
                                  className="w-full px-3 py-2 text-left text-xs hover:bg-slate-50 text-slate-700 font-medium focus:outline-none focus:bg-slate-50"
                                >
                                  View Profile
                                </button>
                                <button
                                  type="button"
                                  onClick={() => { setActiveMenuId(null); navigate(`/admin/candidates/${cand.id}/edit`); }}
                                  className="w-full px-3 py-2 text-left text-xs hover:bg-slate-50 text-slate-700 font-medium focus:outline-none focus:bg-slate-50"
                                >
                                  Edit Candidate
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setActiveMenuId(null)}
                                  className="w-full px-3 py-2 text-left text-xs hover:bg-slate-50 text-slate-700 font-medium focus:outline-none focus:bg-slate-50"
                                >
                                  Assign Assessment
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setActiveMenuId(null)}
                                  className="w-full px-3 py-2 text-left text-xs hover:bg-slate-50 text-slate-700 font-medium focus:outline-none focus:bg-slate-50"
                                >
                                  Send Email
                                </button>
                                <div className="border-t border-slate-100 my-1"></div>
                                <button
                                  type="button"
                                  onClick={() => setActiveMenuId(null)}
                                  className="w-full px-3 py-2 text-left text-xs text-red-600 hover:bg-red-50 font-medium focus:outline-none focus:bg-red-50"
                                >
                                  Delete Candidate
                                </button>
                              </div>
                            </>
                          )}
                        </div>

                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Table Footer Frame summary panel component */}
        <div className="px-4 py-3 bg-[#F8FAFC] border-t border-slate-100">
          <p className="text-xs text-slate-500 font-medium">
            Showing latest {filteredCandidates.length} calculated records
          </p>
        </div>
      </div>

      {/* Slide-over Overlays Profile Drawer Container Section */}
      {isDrawerOpen && selectedCandidate && (
        <>
          <div 
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 transition-opacity"
            onClick={() => setIsDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside 
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out border-l border-slate-200 p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label={`Detailed statistical summary profile overview context preview display card for: ${selectedCandidate.name}`}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">Candidate Preview</h3>
                <p className="text-xs text-slate-400">Quick profile status verification</p>
              </div>
              <button 
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition focus:outline-none focus:ring-2 focus:ring-slate-200 flex items-center justify-center"
                aria-label="Close detailed summary slide preview overlay card panel"
              >
                <X size={16} />
              </button>
            </div>
            
            {/* Drawer layout profile metrics content information presentation matrix items stack block */}
            <div className="space-y-5">
              <div className="flex items-center gap-3.5">
                <div className={`w-12 h-12 rounded-full font-bold text-base flex items-center justify-center shrink-0 shadow-inner ${selectedCandidate.color}`} aria-hidden="true">
                  {selectedCandidate.initial}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">{selectedCandidate.name}</h4>
                  <p className="text-xs text-slate-400 font-medium">{selectedCandidate.email}</p>
                </div>
              </div>

              <div className="bg-slate-50 rounded-xl p-4 space-y-3 text-xs border border-slate-100">
                <div className="flex justify-between items-center"><span className="text-slate-500 font-medium">Candidate ID:</span> <span className="font-semibold text-slate-800">{selectedCandidate.id}</span></div>
                <div className="flex justify-between items-center"><span className="text-slate-500 font-medium">Assigned Role:</span> <span className="font-semibold text-slate-800">{selectedCandidate.role}</span></div>
                <div className="flex justify-between items-center"><span className="text-slate-500 font-medium">Assessment:</span> <span className="font-semibold text-slate-800">{selectedCandidate.assessment}</span></div>
                <div className="flex justify-between items-center"><span className="text-slate-500 font-medium">Performance Score:</span> <span className="font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{selectedCandidate.score}%</span></div>
                <div className="flex justify-between items-center"><span className="text-slate-500 font-medium">Proctoring Violations:</span> <span className={`font-bold px-2 py-0.5 rounded ${selectedCandidate.violations > 0 ? "text-orange-700 bg-orange-50" : "text-green-700 bg-green-50"}`}>{selectedCandidate.violations}</span></div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsDrawerOpen(false);
                  navigate(`/admin/candidates/${selectedCandidate.id}`);
                }}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-xs transition shadow-sm text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Go to Full Profile Page
              </button>
            </div>
          </aside>
        </>
      )}
    </main>
  );
};

export default React.memo(CandidatesContent);