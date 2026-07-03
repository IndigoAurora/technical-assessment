import React, { useState } from "react";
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
} from "lucide-react";

const AdminViolations = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [severityFilter, setSeverityFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [assessmentFilter, setAssessmentFilter] = useState("");
  const [openDropdownId, setOpenDropdownId] = useState(null);

  const violations = [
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

  const uniqueAssessments = Array.from(new Set(violations.map(v => v.assessment)));

  const filteredViolations = violations.filter((item) => {
    const matchesSearch =
      item.candidate.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.candidateId.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSeverity = severityFilter ? item.risk === severityFilter : true;
    const matchesStatus = statusFilter ? item.status === statusFilter : true;
    const matchesAssessment = assessmentFilter ? item.assessment === assessmentFilter : true;

    return matchesSearch && matchesSeverity && matchesStatus && matchesAssessment;
  });

  const stats = {
    flagged: violations.filter((v) => v.violations > 0).length,
    highRisk: violations.filter((v) => v.risk === "High").length,
    reviewed: violations.filter((v) => v.status === "Reviewed").length,
    pending: violations.filter((v) => v.status === "Pending").length,
    averageViolations: (
      violations.reduce((acc, item) => acc + item.violations, 0) /
      violations.length
    ).toFixed(1),
  };

  // Disabled temporary high-risk sorting behavior until backend integration is ready

  return (
    <div className="p-6 bg-slate-50 min-h-screen space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Violations</h1>
          <p className="text-slate-500 mt-1">Review candidate assessment violations</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium hover:bg-slate-50 shadow-sm transition">
          <Download size={16} />
          Export
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-5">
        <div className="bg-white rounded-2xl border border-blue-200 shadow-sm p-5 flex justify-between items-start">
          <div>
            <p className="text-slate-500 text-sm font-medium">Flagged Candidates</p>
            <h2 className="text-3xl font-bold mt-2 text-slate-900">{stats.flagged}</h2>
          </div>
          <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
            <ShieldAlert size={20} />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex justify-between items-start">
          <div>
            <p className="text-slate-500 text-sm font-medium">High Risk Cases</p>
            <h2 className="text-3xl font-bold mt-2 text-slate-900">{stats.highRisk}</h2>
          </div>
          <div className="p-2 bg-orange-50 text-orange-600 rounded-xl">
            <AlertTriangle size={20} />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex justify-between items-start">
          <div>
            <p className="text-slate-500 text-sm font-medium">Reviewed Cases</p>
            <h2 className="text-3xl font-bold mt-2 text-slate-900">{stats.reviewed}</h2>
          </div>
          <div className="p-2 bg-green-50 text-green-600 rounded-xl">
            <CheckCircle size={20} />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex justify-between items-start">
          <div>
            <p className="text-slate-500 text-sm font-medium">Pending Cases</p>
            <h2 className="text-3xl font-bold mt-2 text-slate-900">{stats.pending}</h2>
          </div>
          <div className="p-2 bg-slate-50 text-slate-600 rounded-xl">
            <Clock size={20} />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex justify-between items-start">
          <div>
            <p className="text-slate-500 text-sm font-medium">Average Violations</p>
            <h2 className="text-3xl font-bold mt-2 text-slate-900">{stats.averageViolations}</h2>
          </div>
          <div className="p-2 bg-purple-50 text-purple-600 rounded-xl">
            <ShieldAlert size={20} />
          </div>
        </div>
      </div>

     

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap gap-3 items-center shadow-sm">
        <div className="relative flex-1 min-w-[220px]">
          <Search size={16} className="absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search candidate, assessment or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <select
          value={assessmentFilter}
          onChange={(e) => setAssessmentFilter(e.target.value)}
          className="px-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none bg-white text-slate-700"
        >
          <option value="">All Assessments</option>
          {uniqueAssessments.map(acc => <option key={acc} value={acc}>{acc}</option>)}
        </select>

        <select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value)}
          className="px-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none bg-white text-slate-700"
        >
          <option value="">All Risks</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none bg-white text-slate-700"
        >
          <option value="">All Status</option>
          <option>Reviewed</option>
          <option>Pending</option>
          <option>Escalated</option>
        </select>

        <button
          onClick={() => {
            setSearchTerm("");
            setSeverityFilter("");
            setStatusFilter("");
            setAssessmentFilter("");
          }}
          className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition"
        >
          <RotateCcw size={15} />
          Reset
        </button>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="flex justify-between items-center p-5 border-b border-slate-100">
          <h2 className="font-bold text-lg text-slate-900">Violation Records</h2>
          <span className="text-sm text-slate-500">{filteredViolations.length} Records</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500 border-b border-slate-100">
              <tr>
                <th className="text-left p-4 font-semibold">Candidate</th>
                <th className="text-left p-4 font-semibold">Assessment</th>
                <th className="text-left p-4 font-semibold">Score</th>
                <th className="text-left p-4 font-semibold">Violations</th>
                <th className="text-left p-4 font-semibold">Risk</th>
                <th className="text-left p-4 font-semibold">Status</th>
                <th className="text-left p-4 font-semibold">Last Activity</th>
                <th className="text-right p-4 font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredViolations.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 transition group">
                  {/* Candidate Details */}
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center text-sm">
                        {item.candidate.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">{item.candidate}</p>
                        <p className="text-xs text-slate-400">{item.candidateId}</p>
                      </div>
                    </div>
                  </td>

                  {/* Assessment Details */}
                  <td className="p-4">
                    <div>
                      <p className="font-medium text-slate-800">{item.assessment}</p>
                      <p className="text-xs text-slate-500">{item.role}</p>
                    </div>
                  </td>

                  {/* Score */}
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-slate-700">{item.score}%</span>
                      <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-1.5 bg-blue-500 rounded-full"
                          style={{ width: `${item.score}%` }}
                        />
                      </div>
                    </div>
                  </td>

                  {/* Violation Action */}
                  <td className="p-4">
                    <button
                      onClick={() => navigate(`/admin/violations/${item.id}`)}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold hover:opacity-80 transition shadow-sm border
                      ${
                        item.violations >= 5
                          ? "bg-red-50 text-red-600 border-red-200"
                          : item.violations >= 2
                          ? "bg-yellow-50 text-yellow-600 border-yellow-200"
                          : "bg-green-50 text-green-600 border-green-200"
                      }`}
                    >
                      {item.violations} Violations
                    </button>
                  </td>

                  {/* Risk Badge */}
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium border ${
                        item.risk === "High"
                          ? "bg-red-50 text-red-700 border-red-100"
                          : item.risk === "Medium"
                          ? "bg-yellow-50 text-yellow-700 border-yellow-100"
                          : "bg-green-50 text-green-700 border-green-100"
                      }`}
                    >
                      {item.risk}
                    </span>
                  </td>

                  {/* Status Badge */}
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium border ${
                        item.status === "Reviewed"
                          ? "bg-green-50 text-green-700 border-green-100"
                          : item.status === "Pending"
                          ? "bg-yellow-50 text-yellow-700 border-yellow-100"
                          : "bg-red-50 text-red-700 border-red-100"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="p-4 text-sm text-slate-500 font-normal">{item.lastActivity}</td>

                  {/* Actions Section */}
                  <td className="p-4 text-right relative">
                    <div className="flex items-center justify-end gap-1.5 text-slate-400">
                      <button
                        onClick={() => navigate(`/admin/violations/${item.id}`)}
                        className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 transition"
                        title="View Violation Details"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => navigate(`/admin/candidates/${item.candidateId}`)}
                        className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 transition"
                        title="View Candidate"
                      >
                        <User size={16} />
                      </button>
                      <div className="relative">
                        <button
                          onClick={() => setOpenDropdownId(openDropdownId === item.id ? null : item.id)}
                          className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 transition"
                        >
                          <MoreVertical size={16} />
                        </button>
                        
                        {openDropdownId === item.id && (
                          <>
                            <div className="fixed inset-0 z-10" onClick={() => setOpenDropdownId(null)} />
                            <div className="absolute right-0 mt-1 w-44 bg-white border border-slate-200 rounded-xl shadow-lg py-1 z-20 text-left text-xs font-medium text-slate-700">
                              <button onClick={() => { navigate(`/admin/violations/${item.id}`); setOpenDropdownId(null); }} className="w-full px-4 py-2 hover:bg-slate-50 flex items-center">View Details</button>
                              <button onClick={() => { navigate(`/admin/candidates/${item.candidateId}`); setOpenDropdownId(null); }} className="w-full px-4 py-2 hover:bg-slate-50 flex items-center">View Candidate</button>
                              <button onClick={() => setOpenDropdownId(null)} className="w-full px-4 py-2 hover:bg-slate-50 flex items-center text-green-600">Mark Reviewed</button>
                              <button onClick={() => setOpenDropdownId(null)} className="w-full px-4 py-2 hover:bg-slate-50 flex items-center text-orange-600">Escalate</button>
                              <button onClick={() => setOpenDropdownId(null)} className="w-full px-4 py-2 hover:bg-slate-50 flex items-center text-slate-400">Archive</button>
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

          {filteredViolations.length === 0 && (
            <div className="p-12 text-center text-slate-400 text-sm">
              No matching violation records found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminViolations;