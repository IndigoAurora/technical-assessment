import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Download,
  ChevronDown,
  Plus,
  Search,
  Filter,
  RotateCcw,
  Eye,
  Edit2,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const AllCandidates = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedAssessment, setSelectedAssessment] = useState("");
  const [selectedRole, setSelectedRole] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const candidateList = [
    {
      id: "1",
      candidateId: "CAN-00124",
      name: "Priya Sharma",
      email: "priya@gmail.com",
      role: "Frontend Developer",
      assessment: "Web Development",
      score: 85,
      status: "Active",
      time: "Today, 10:24 AM",
      initial: "P",
      color: "bg-purple-100 text-purple-600",
    },
    {
      id: "2",
      candidateId: "CAN-00125",
      name: "Rohit Verma",
      email: "rohit@gmail.com",
      role: "Backend Developer",
      assessment: "Python Assessment",
      score: 78,
      status: "Completed",
      time: "Yesterday, 04:35 PM",
      initial: "R",
      color: "bg-blue-100 text-blue-600",
    },
  ];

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

  let filteredCandidates = candidateList;

  // Route filtering
  if (location.pathname.includes("/active")) {
    filteredCandidates = filteredCandidates.filter(
      (candidate) => candidate.status === "Active"
    );
  }

  if (location.pathname.includes("/completed")) {
    filteredCandidates = filteredCandidates.filter(
      (candidate) => candidate.status === "Completed"
    );
  }

  if (location.pathname.includes("/pending")) {
    filteredCandidates = filteredCandidates.filter(
      (candidate) => candidate.status === "Pending"
    );
  }

  // Status dropdown
  if (selectedStatus) {
    filteredCandidates = filteredCandidates.filter(
      (candidate) => candidate.status === selectedStatus
    );
  }

  // Assessment dropdown
  if (selectedAssessment) {
    filteredCandidates = filteredCandidates.filter(
      (candidate) => candidate.assessment === selectedAssessment
    );
  }

  // Role dropdown
  if (selectedRole) {
    filteredCandidates = filteredCandidates.filter(
      (candidate) => candidate.role === selectedRole
    );
  }

  // Search
  if (searchTerm) {
    filteredCandidates = filteredCandidates.filter(
      (candidate) =>
        candidate.name
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        candidate.email
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
    );
  }

  return (
    <div className="p-4 pt-1 space-y-3 w-full bg-[#F8FAFC] font-sans antialiased">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            {location.pathname.includes("/active")
              ? "Active Candidates"
              : location.pathname.includes("/completed")
              ? "Completed Candidates"
              : location.pathname.includes("/pending")
              ? "Pending Candidates"
              : "All Candidates"}
          </h1>
          <p className="text-slate-400 text-[11px] font-medium mt-0">
            {location.pathname.includes("/active")
              ? "View all active candidates"
              : location.pathname.includes("/completed")
              ? "View all completed assessments"
              : location.pathname.includes("/pending")
              ? "View all pending assessments"
              : "View and manage all registered candidates"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 bg-white rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-50 transition">
            <Download size={13} />
            Export
            <ChevronDown size={11} />
          </button>

          <button className="flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition">
            <Plus size={14} />
            Add Candidate
          </button>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white p-2 rounded-xl border border-slate-100 shadow-sm flex flex-wrap items-center justify-between gap-2">
        <div className="relative flex-1 min-w-[240px] max-w-sm">
          <Search
            size={13}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, email or assessment..."
            className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 font-medium cursor-pointer focus:outline-none"
          >
            <option value="">All Status</option>
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
            <option value="Pending">Pending</option>
          </select>

          <select
            value={selectedAssessment}
            onChange={(e) => setSelectedAssessment(e.target.value)}
            className="px-3 py-2 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 font-medium cursor-pointer focus:outline-none"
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
            className="px-3 py-2 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 font-medium cursor-pointer focus:outline-none"
          >
            <option value="">All Roles</option>
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>

          <button className="flex items-center gap-1 px-2.5 py-1.5 border border-slate-200 text-xs font-medium text-slate-600 rounded-lg bg-white">
            <Filter size={12} />
            Filter
          </button>

          <button
            onClick={() => {
              setSelectedStatus("");
              setSelectedAssessment("");
              setSelectedRole("");
              setSearchTerm("");
            }}
            className="flex items-center gap-1 text-xs font-semibold text-blue-600 px-1 py-1.5 hover:text-blue-700 transition"
          >
            <RotateCcw size={12} />
            Reset
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            {location.pathname.includes("/active")
              ? "Active Candidates Directory"
              : location.pathname.includes("/completed")
              ? "Completed Candidates Directory"
              : location.pathname.includes("/pending")
              ? "Pending Candidates Directory"
              : "All Candidates Directory"}
          </h2>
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
                <th className="py-2.5 px-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredCandidates.map((cand) => (
                <tr
                  key={cand.id}
                  className="hover:bg-slate-50 transition"
                >
                  <td className="py-2.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold ${cand.color}`}
                      >
                        {cand.initial}
                      </div>

                      <div>
                        <p className="font-semibold text-slate-800">
                          {cand.name}
                        </p>

                        <p className="text-[10px] text-slate-400">
                          ID: {cand.candidateId}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="py-2.5 px-4 text-slate-500">
                    {cand.email}
                  </td>

                  <td className="py-2.5 px-4">
                    <p className="font-semibold text-slate-800">
                      {cand.role}
                    </p>

                    <p className="text-[10px] text-slate-400">
                      {cand.assessment}
                    </p>
                  </td>

                  <td className="py-2.5 px-4">
                    <div className="flex items-center gap-2 max-w-[100px]">
                      <span className="font-bold text-slate-700">
                        {cand.score}%
                      </span>

                      <div className="w-full h-1 bg-slate-100 rounded-full">
                        <div
                          className="h-full bg-blue-500 rounded-full"
                          style={{
                            width: `${cand.score}%`,
                          }}
                        />
                      </div>
                    </div>
                  </td>

                  <td className="py-2.5 px-4">
                    <span
                      className={`font-semibold px-2 py-0.5 rounded text-[10px] ${
                        cand.status === "Active"
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-blue-50 text-blue-600"
                      }`}
                    >
                      {cand.status}
                    </span>
                  </td>

                  <td className="py-2.5 px-4 text-slate-500">
                    {cand.time}
                  </td>

                  <td className="py-2.5 px-4">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() =>
                          navigate(`/admin/candidates/${cand.id}`)
                        }
                        className="p-1 border border-slate-200 bg-slate-50 rounded-md hover:bg-slate-100 transition"
                      >
                        <Eye size={12} />
                      </button>

                      <button
                        onClick={() =>
                          navigate(`/admin/candidates/${cand.id}/edit`)
                        }
                        className="p-1 border border-slate-200 bg-slate-50 rounded-md hover:bg-slate-100 transition"
                      >
                        <Edit2 size={12} />
                      </button>

                      <button className="p-1 hover:bg-slate-50 rounded-md">
                        <MoreVertical size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-4 py-3 bg-white border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
          <p>
            Showing 1 to {filteredCandidates.length} of{" "}
            {filteredCandidates.length} candidates
          </p>

          <div className="flex items-center gap-2">
            <button className="p-1 hover:bg-slate-50 rounded-md">
              <ChevronLeft size={13} />
            </button>

            <button className="w-5 h-5 rounded-md bg-blue-600 text-white text-[10px]">
              1
            </button>

            <button className="p-1 hover:bg-slate-50 rounded-md">
              <ChevronRight size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllCandidates;