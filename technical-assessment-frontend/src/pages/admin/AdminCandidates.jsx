import React, { useState } from "react";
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
} from "lucide-react";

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

  const candidateList = [
    { id: "CAN-00124", name: "Priya Sharma", email: "priya@gmail.com", role: "Frontend Developer", assessment: "Web Development", score: 85, status: "Active", time: "Today, 10:24 AM", initial: "P", color: "bg-purple-100 text-purple-600", violations: 0 },
    { id: "CAN-00123", name: "Rohit Verma", email: "rohit@gmail.com", role: "React Assessment", assessment: "Frontend", score: 78, status: "Completed", time: "Yesterday, 04:35 PM", initial: "R", color: "bg-blue-100 text-blue-600", violations: 2 }
  ];

  // Dynamic Dropdown Data
  const assessments = [
    ...new Set(
      candidateList.map((candidate) => candidate.assessment)
    ),
  ];

  const roles = [
    ...new Set(
      candidateList.map((candidate) => candidate.role)
    ),
  ];

  // Filter Logic Implementation
  let filteredCandidates = candidateList;

  if (selectedStatus) {
    filteredCandidates = filteredCandidates.filter(
      (candidate) => candidate.status === selectedStatus
    );
  }

  if (selectedAssessment) {
    filteredCandidates = filteredCandidates.filter(
      (candidate) => candidate.assessment === selectedAssessment
    );
  }

  if (selectedRole) {
    filteredCandidates = filteredCandidates.filter(
      (candidate) => candidate.role === selectedRole
    );
  }

  if (searchTerm) {
    filteredCandidates = filteredCandidates.filter(
      (candidate) =>
        candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        candidate.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        candidate.assessment.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  // Dynamic Card Calculations
  const totalCandidates = candidateList.length;
  const activeCount = candidateList.filter(c => c.status === "Active").length;
  const completedCount = candidateList.filter(c => c.status === "Completed").length;
  const pendingCount = candidateList.filter(c => c.status === "Pending").length;
  
  // Average Score Calculation
  const averageScore = totalCandidates > 0 
    ? Math.round(candidateList.reduce((sum, c) => sum + c.score, 0) / totalCandidates) 
    : 0;

  return (
    <div className="p-4 pt-1 space-y-3 w-full bg-[#F8FAFC] font-sans antialiased relative overflow-x-hidden">
      {/* Upper Main Toolbar Frame */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Candidates</h1>
          <p className="text-slate-400 text-[11px] font-medium mt-0">
            Manage and monitor all assessment candidates
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 bg-white rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-50 transition shadow-2xs">
            <Download size={13} className="text-slate-400" />
            Export
            <ChevronDown size={11} className="text-slate-400 ml-0.5" />
          </button>
          <button 
            onClick={() => navigate("/admin/candidates/add")}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition shadow-2xs"
          >
            <Plus size={14} />
            Add Candidate
          </button>
        </div>
      </div>

      {/* Analytics Summary Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-1">
        {/* Total Candidates */}
        <div
          onClick={() => navigate("/admin/candidates/all")}
          className="bg-white rounded-xl px-5 py-4 border border-slate-200 shadow-sm cursor-pointer hover:shadow-md hover:border-blue-300 transition-all"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">{totalCandidates}</h2>
              <p className="text-sm font-semibold text-slate-800 mt-1">Total Candidates</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center">
              <Users size={22} className="text-blue-600" />
            </div>
          </div>
        </div>

        {/* Active Candidates */}
        <div
          onClick={() => navigate("/admin/candidates/active")}
          className="bg-white rounded-xl px-5 py-4 border border-slate-200 shadow-sm cursor-pointer hover:shadow-lg hover:-translate-y-1 hover:border-emerald-400 transition-all duration-300"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">{activeCount}</h2>
              <p className="text-sm font-semibold text-slate-800 mt-1">Active Candidates</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center">
              <CheckCircle size={22} className="text-emerald-600" />
            </div>
          </div>
        </div>

        {/* Completed Assessments */}
        <div
          onClick={() => navigate("/admin/candidates/completed")}
          className="bg-white rounded-xl px-5 py-4 border border-slate-200 shadow-sm cursor-pointer hover:shadow-lg hover:-translate-y-1 hover:border-purple-400 transition-all duration-300"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">{completedCount}</h2>
              <p className="text-sm font-semibold text-slate-800 mt-1">Completed Assessments</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center">
              <Award size={22} className="text-purple-600" />
            </div>
          </div>
        </div>

        {/* Pending Assessments */}
        <div
          onClick={() => navigate("/admin/candidates/pending")}
          className="bg-white rounded-xl px-5 py-4 border border-slate-200 shadow-sm cursor-pointer hover:shadow-lg hover:-translate-y-1 hover:border-orange-400 transition-all duration-300"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">{pendingCount}</h2>
              <p className="text-sm font-semibold text-slate-800 mt-1">Pending Assessments</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center">
              <Clock size={22} className="text-orange-500" />
            </div>
          </div>
        </div>

        {/* Average Score */}
        <div
          className="bg-white rounded-xl px-5 py-4 border border-slate-200 shadow-sm transition-all duration-300"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">{averageScore}%</h2>
              <p className="text-sm font-semibold text-slate-800 mt-1">Average Score</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center">
              <Award size={22} className="text-blue-600" />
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
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
            <option value="Pending">Pending</option>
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

          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 font-medium cursor-pointer hover:bg-slate-50 focus:outline-none"
          >
            <option value="">All Roles</option>
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>

          <div className="h-5 w-px bg-slate-200/60 mx-0.5"></div>
          
          <button
            onClick={() => {
              setSelectedStatus("");
              setSelectedAssessment("");
              setSelectedRole("");
              setSearchTerm("");
            }}
            className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 px-1 py-1.5"
          >
            <RotateCcw size={12} />
            Reset
          </button>
        </div>
      </div>

      {/* Candidate Profile Records Table Card Container */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-visible">
        <div className="p-4 border-b border-slate-100/60">
          <h2 className="text-sm font-bold text-slate-800">
            Recent Candidates
          </h2>
          <p className="text-xs text-slate-400">
            Latest assessment participants
          </p>
        </div>

        <div className="overflow-x-auto overflow-y-visible">
          <table className="w-full text-left text-xs">
            <thead className="sticky top-0 z-10 bg-[#F8FAFC] text-slate-400 text-[10px] font-bold uppercase tracking-wider border-b border-slate-100">
              <tr>
                <th className="py-2.5 px-4">Candidate</th>
                <th className="py-2.5 px-4">Email</th>
                <th className="py-2.5 px-4">Role / Assessment</th>
                <th className="py-2.5 px-4">Score</th>
                <th className="py-2.5 px-4">Status</th>
                <th className="py-2.5 px-4">Violations</th>
                <th className="py-2.5 px-4">Last Activity</th>
                <th className="py-2.5 px-4 text-right text-slate-900 font-bold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/70">
              {filteredCandidates.slice(0, 8).map((cand, i) => (
                <tr key={i} className="hover:bg-slate-50/40 transition-colors">
                  <td className="py-2.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-7 h-7 rounded-full font-bold text-[11px] flex items-center justify-center shrink-0 ${cand.color}`}>
                        {cand.initial}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800 text-xs leading-tight">{cand.name}</p>
                        <p className="text-[10px] text-slate-400 font-medium mt-0.5">ID: {cand.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-2.5 px-4 text-slate-500 font-normal">{cand.email}</td>
                  <td className="py-2.5 px-4">
                    <p className="font-semibold text-slate-800 leading-tight">{cand.role}</p>
                    <p className="text-[10px] text-slate-400 font-medium mt-0.5">{cand.assessment}</p>
                  </td>
                  <td className="py-2.5 px-4">
                    <div className="flex items-center gap-2 max-w-[100px]">
                      <span className="font-bold text-slate-700 min-w-[22px] text-right text-[11px]">{cand.score}%</span>
                      <div className="w-full h-1 bg-slate-100 rounded-full overflow-visible">
                        <div className="h-full bg-blue-500 rounded-full" style={{ width: `${cand.score}%` }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="py-2.5 px-4">
                    <span 
                      className={`font-semibold px-2 py-0.5 rounded text-[10px] inline-flex items-center gap-1 ${
                        cand.status === "Active" 
                          ? "bg-emerald-50 text-emerald-600" 
                          : cand.status === "Completed"
                          ? "bg-blue-50 text-blue-600"
                          : "bg-orange-50 text-orange-500"
                      }`}
                    >
                      <span className={`w-1 h-1 rounded-full ${cand.status === "Active" ? "bg-emerald-500" : cand.status === "Completed" ? "bg-blue-500" : "bg-orange-400"}`}></span>
                      {cand.status}
                    </span>
                  </td>
                  <td className="py-2.5 px-4">
                    <span
                      className={`px-2 py-1 rounded text-[10px] font-semibold ${
                        cand.violations === 0
                          ? "bg-green-100 text-green-600"
                          : cand.violations <= 2
                          ? "bg-orange-100 text-orange-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {cand.violations}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-slate-500 font-medium text-[11px] whitespace-nowrap">
                    {cand.time}
                  </td>
                  <td className="py-2.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      {/* Updated Eye icon to trigger the slide-over Drawer preview instead of jumping full page */}
                      <button
                        onClick={() => {
                          setSelectedCandidate(cand);
                          setIsDrawerOpen(true);
                        }}
                        className="p-1 text-slate-900 hover:text-black border border-slate-200 bg-slate-50/50 rounded-md transition shadow-3xs"
                      >
                        <Eye size={12} />
                      </button>
                      <button
                        onClick={() => navigate(`/admin/candidates/${cand.id}/edit`)}
                        className="p-1 text-slate-900 hover:text-black border border-slate-200 bg-slate-50/50 rounded-md transition shadow-3xs"
                      >
                        <Edit2 size={12} />
                      </button>
                      
                      {/* Three dots dropdown container */}
                      <div className="relative">
                        <button
                          onClick={() =>
                            setActiveMenuId(
                              activeMenuId === cand.id ? null : cand.id
                            )
                          }
                          className="p-1 text-slate-900 hover:text-black transition flex items-center"
                        >
                          <MoreVertical size={13} />
                        </button>

                        {activeMenuId === cand.id && (
                          <>
                            {/* Backdrop overlay to safely dismiss dropdown */}
                            <div
                              className="fixed inset-0 z-20"
                              onClick={() => setActiveMenuId(null)}
                            />

                            <div className="fixed right-12 mt-2 w-40 bg-white border border-slate-200 rounded-xl shadow-xl py-1 z-[9999] text-left">
                              <button
                                onClick={() => {
                                  setActiveMenuId(null);
                                  navigate(`/admin/candidates/${cand.id}`);
                                }}
                                className="w-full px-3 py-2 text-left text-xs hover:bg-slate-50 text-slate-700 font-medium"
                              >
                                View Profile
                              </button>

                              <button
                                onClick={() => {
                                  setActiveMenuId(null);
                                  navigate(`/admin/candidates/${cand.id}/edit`);
                                }}
                                className="w-full px-3 py-2 text-left text-xs hover:bg-slate-50 text-slate-700 font-medium"
                              >
                                Edit Candidate
                              </button>

                              <button
                                onClick={() => setActiveMenuId(null)}
                                className="w-full px-3 py-2 text-left text-xs hover:bg-slate-50 text-slate-700 font-medium"
                              >
                                Assign Assessment
                              </button>

                              <button
                                onClick={() => setActiveMenuId(null)}
                                className="w-full px-3 py-2 text-left text-xs hover:bg-slate-50 text-slate-700 font-medium"
                              >
                                Send Email
                              </button>

                              <div className="border-t border-slate-100 my-1"></div>

                              <button
                                onClick={() => setActiveMenuId(null)}
                                className="w-full px-3 py-2 text-left text-xs text-red-600 hover:bg-red-50 font-medium"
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

        {/* Simplified Footer Component */}
        <div className="px-4 py-3 border-t border-slate-100">
          <p className="text-xs text-slate-500">
            Showing latest {filteredCandidates.length} candidates
          </p>
        </div>
      </div>

      {/* Slide-over Profile Drawer Preview Overlay Structure */}
      {isDrawerOpen && selectedCandidate && (
        <>
          <div 
            className="fixed inset-0 bg-black/20 backdrop-blur-xs z-40 transition-opacity"
            onClick={() => setIsDrawerOpen(false)}
          />
          <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out border-l border-slate-200 p-6 overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">Candidate Preview</h3>
                <p className="text-xs text-slate-400">Quick status check</p>
              </div>
              <button 
                onClick={() => setIsDrawerOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-semibold px-2 py-1 rounded-md hover:bg-slate-50"
              >
                Close
              </button>
            </div>
            
            {/* Drawer Body Info Snippet */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full font-bold text-base flex items-center justify-center ${selectedCandidate.color}`}>
                  {selectedCandidate.initial}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">{selectedCandidate.name}</h4>
                  <p className="text-xs text-slate-400">{selectedCandidate.email}</p>
                </div>
              </div>

              <div className="bg-slate-50 rounded-xl p-4 space-y-2.5 text-xs">
                <div className="flex justify-between"><span className="text-slate-400 font-medium">Candidate ID:</span> <span className="font-semibold text-slate-700">{selectedCandidate.id}</span></div>
                <div className="flex justify-between"><span className="text-slate-400 font-medium">Assigned Role:</span> <span className="font-semibold text-slate-700">{selectedCandidate.role}</span></div>
                <div className="flex justify-between"><span className="text-slate-400 font-medium">Assessment:</span> <span className="font-semibold text-slate-700">{selectedCandidate.assessment}</span></div>
                <div className="flex justify-between"><span className="text-slate-400 font-medium">Performance Score:</span> <span className="font-bold text-blue-600">{selectedCandidate.score}%</span></div>
                <div className="flex justify-between"><span className="text-slate-400 font-medium">Proctoring Violations:</span> <span className={`font-bold ${selectedCandidate.violations > 0 ? "text-orange-600" : "text-green-600"}`}>{selectedCandidate.violations}</span></div>
              </div>

              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  navigate(`/admin/candidates/${selectedCandidate.id}`);
                }}
                className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-xs transition shadow-2xs text-center"
              >
                Go to Full Profile Page
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CandidatesContent;