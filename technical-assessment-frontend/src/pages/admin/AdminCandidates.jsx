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
  Filter,
  RotateCcw,
  Eye,
  Edit2,
  MoreVertical,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

const CandidatesContent = () => {
  const navigate = useNavigate();

  // Filter States
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedAssessment, setSelectedAssessment] = useState("");
  const [selectedRole, setSelectedRole] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const candidateList = [
    { id: "CAN-00124", name: "Priya Sharma", email: "priya@gmail.com", role: "Frontend Developer", assessment: "Web Development", score: 85, status: "Active", time: "Today, 10:24 AM", initial: "P", color: "bg-purple-100 text-purple-600" },
    { id: "CAN-00123", name: "Rohit Verma", email: "rohit@gmail.com", role: "React Assessment", assessment: "Frontend", score: 78, status: "Completed", time: "Yesterday, 04:35 PM", initial: "R", color: "bg-blue-100 text-blue-600" },
    { id: "CAN-00122", name: "Sneha Patel", email: "sneha@gmail.com", role: "JavaScript Test", assessment: "Programming", score: 91, status: "Active", time: "Today, 09:15 AM", initial: "S", color: "bg-orange-100 text-orange-600" },
    { id: "CAN-00121", name: "Amit Kumar", email: "amit@gmail.com", role: "Frontend Developer", assessment: "Web Development", score: 65, status: "Pending", time: "Jun 23, 2026, 11:20 AM", initial: "A", color: "bg-red-100 text-red-600" },
    { id: "CAN-00120", name: "Neha Singh", email: "neha@gmail.com", role: "UI/UX Assessment", assessment: "Design", score: 88, status: "Active", time: "Today, 08:45 AM", initial: "N", color: "bg-teal-100 text-teal-600" },
    { id: "CAN-00119", name: "Vikram Joshi", email: "vikram@gmail.com", role: "Backend Developer", assessment: "Backend", score: 72, status: "Completed", time: "Jun 22, 2026, 03:10 PM", initial: "V", color: "bg-purple-100 text-purple-600" },
    { id: "CAN-00118", name: "Karan Mehta", email: "karan@gmail.com", role: "Python Assessment", assessment: "Programming", score: 58, status: "Pending", time: "Jun 21, 2026, 01:45 PM", initial: "K", color: "bg-blue-100 text-blue-600" },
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

  return (
    <div className="p-4 pt-1 space-y-3 w-full bg-[#F8FAFC] font-sans antialiased">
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
          <button className="flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition shadow-2xs">
            <Plus size={14} />
            Add Candidate
          </button>
        </div>
      </div>

      {/* Analytics Summary Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-1">
        {/* Total Candidates */}
        <div
          onClick={() => navigate("/admin/candidates/all")}
          className="bg-white rounded-xl px-5 py-4 border border-slate-200 shadow-sm cursor-pointer hover:shadow-md hover:border-blue-300 transition-all"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">248</h2>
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
              <h2 className="text-3xl font-bold text-slate-900">164</h2>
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
              <h2 className="text-3xl font-bold text-slate-900">84</h2>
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
              <h2 className="text-3xl font-bold text-slate-900">32</h2>
              <p className="text-sm font-semibold text-slate-800 mt-1">Pending Assessments</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center">
              <Clock size={22} className="text-orange-500" />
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

          <button className="flex items-center gap-1 px-2.5 py-1.5 border border-slate-200 text-xs font-medium text-slate-600 rounded-lg bg-white hover:bg-slate-50">
            <Filter size={12} className="text-slate-400" />
            Filter
          </button>
          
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
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100/60">
          <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Candidate List</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] text-slate-400 text-[10px] font-bold uppercase tracking-wider border-b border-slate-100">
              <tr>
                <th className="py-2.5 px-4">Candidate</th>
                <th className="py-2.5 px-4">Email</th>
                <th className="py-2.5 px-4">Role / Assessment</th>
                <th className="py-2.5 px-4">Score</th>
                <th className="py-2.5 px-4">Status</th>
                <th className="py-2.5 px-4">Last Activity</th>
                <th className="py-2.5 px-4 text-right text-slate-900 font-bold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/70">
              {filteredCandidates.map((cand, i) => (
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
                      <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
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
                  <td className="py-2.5 px-4 text-slate-500 font-medium text-[11px] whitespace-nowrap">
                    {cand.time}
                  </td>
                  <td className="py-2.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => navigate(`/admin/candidates/${cand.id}`)}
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
                      <button className="p-1 text-slate-900 hover:text-black transition">
                        <MoreVertical size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Dynamic Pagination Controls Row */}
        <div className="px-4 py-3 bg-white border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-medium">
          <p>
            Showing 1 to {filteredCandidates.length} of{" "}
            {filteredCandidates.length} candidates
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

export default CandidatesContent;