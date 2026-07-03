import React, { useState } from "react";
import {
  ClipboardList,
  Clock,
  CheckCircle,
  PlayCircle,
  Search,
  Filter,
  Eye,
  User,
  FileText,
  BarChart3,
  RotateCcw,
  Download,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const AdminAssessmentMonitoring = () => {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [assessmentFilter, setAssessmentFilter] =
    useState("");

  const monitoringData = [
    {
      id: "MON-001",
      candidateId: "CAN-001",
      assessmentId: "ASM-001",
      resultId: "RES-001",
      candidate: "Priya Sharma",
      assessment: "Frontend Developer Test",
      assignedDate: "01 Jul 2026",
      dueDate: "05 Jul 2026",
      status: "In Progress",
      progress: 65,
      score: null,
    },
    {
      id: "MON-002",
      candidateId: "CAN-002",
      assessmentId: "ASM-002",
      resultId: "RES-002",
      candidate: "Rahul Verma",
      assessment: "React Assessment",
      assignedDate: "01 Jul 2026",
      dueDate: "05 Jul 2026",
      status: "Assigned",
      progress: 0,
      score: null,
    },
    {
      id: "MON-003",
      candidateId: "CAN-003",
      assessmentId: "ASM-003",
      resultId: "RES-003",
      candidate: "Neha Singh",
      assessment: "JavaScript Assessment",
      assignedDate: "28 Jun 2026",
      dueDate: "02 Jul 2026",
      status: "Completed",
      progress: 100,
      score: 92,
    },
    {
      id: "MON-004",
      candidateId: "CAN-004",
      assessmentId: "ASM-004",
      resultId: "RES-004",
      candidate: "Amit Kumar",
      assessment: "Python Assessment",
      assignedDate: "30 Jun 2026",
      dueDate: "04 Jul 2026",
      status: "Completed",
      progress: 100,
      score: 81,
    },
    {
      id: "MON-005",
      candidateId: "CAN-005",
      assessmentId: "ASM-005",
      resultId: "RES-005",
      candidate: "Rohit Gupta",
      assessment: "React Assessment",
      assignedDate: "02 Jul 2026",
      dueDate: "06 Jul 2026",
      status: "In Progress",
      progress: 35,
      score: null,
    },
  ];

  const filteredData = monitoringData.filter(
    (item) => {
      const matchesSearch =
        item.candidate
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        item.assessment
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter
        ? item.status === statusFilter
        : true;

      const matchesAssessment = assessmentFilter
        ? item.assessment === assessmentFilter
        : true;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesAssessment
      );
    }
  );

  const uniqueAssessments = [
    ...new Set(
      monitoringData.map(
        (item) => item.assessment
      )
    ),
  ];

  const stats = {
    total: monitoringData.length,
    assigned: monitoringData.filter(
      (i) => i.status === "Assigned"
    ).length,
    progress: monitoringData.filter(
      (i) => i.status === "In Progress"
    ).length,
    completed: monitoringData.filter(
      (i) => i.status === "Completed"
    ).length,
    avgScore: Math.round(
      monitoringData
        .filter((i) => i.score)
        .reduce(
          (acc, item) => acc + item.score,
          0
        ) /
        monitoringData.filter((i) => i.score)
          .length
    ),
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Assigned":
        return "bg-blue-50 text-blue-700 border border-blue-100";
      case "In Progress":
        return "bg-yellow-50 text-yellow-700 border border-yellow-100";
      case "Completed":
        return "bg-green-50 text-green-700 border border-green-100";
      default:
        return "bg-slate-50 text-slate-700 border border-slate-100";
    }
  };

  return (
    <div className="p-6 bg-slate-50 min-h-screen space-y-6">
      {/* Header */}

      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Assessment Monitoring
          </h1>

          <p className="text-slate-500 mt-1">
            Track assigned assessments and
            candidate progress
          </p>
        </div>

        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50">
          <Download size={16} />
          Export Report
        </button>
      </div>

      {/* Stats */}

      <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <ClipboardList className="text-blue-600 mb-2" />
          <p className="text-slate-500 text-sm">
            Total Assigned
          </p>
          <h2 className="text-3xl font-bold">
            {stats.total}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <Clock className="text-blue-600 mb-2" />
          <p className="text-slate-500 text-sm">
            Assigned
          </p>
          <h2 className="text-3xl font-bold">
            {stats.assigned}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <PlayCircle className="text-yellow-600 mb-2" />
          <p className="text-slate-500 text-sm">
            In Progress
          </p>
          <h2 className="text-3xl font-bold">
            {stats.progress}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <CheckCircle className="text-green-600 mb-2" />
          <p className="text-slate-500 text-sm">
            Completed
          </p>
          <h2 className="text-3xl font-bold">
            {stats.completed}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <BarChart3 className="text-purple-600 mb-2" />
          <p className="text-slate-500 text-sm">
            Avg Score
          </p>
          <h2 className="text-3xl font-bold">
            {stats.avgScore || 0}%
          </h2>
        </div>
      </div>

      {/* Filters */}

      <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[250px]">
          <Search
            size={16}
            className="absolute left-3 top-3 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search candidate or assessment..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value)
          }
          className="px-4 py-2 border border-slate-200 rounded-xl"
        >
          <option value="">
            All Status
          </option>
          <option value="Assigned">
            Assigned
          </option>
          <option value="In Progress">
            In Progress
          </option>
          <option value="Completed">
            Completed
          </option>
        </select>

        <select
          value={assessmentFilter}
          onChange={(e) =>
            setAssessmentFilter(e.target.value)
          }
          className="px-4 py-2 border border-slate-200 rounded-xl"
        >
          <option value="">
            All Assessments
          </option>

          {uniqueAssessments.map(
            (assessment) => (
              <option
                key={assessment}
                value={assessment}
              >
                {assessment}
              </option>
            )
          )}
        </select>

        <button
          onClick={() => {
            setSearchTerm("");
            setStatusFilter("");
            setAssessmentFilter("");
          }}
          className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50"
        >
          <RotateCcw size={15} />
          Reset
        </button>
      </div>

      {/* Table */}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-5 border-b border-slate-100 flex justify-between">
          <h2 className="font-bold text-lg">
            Assessment Tracking
          </h2>

          <span className="text-slate-500 text-sm">
            {filteredData.length} Records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="p-4 text-left">
                  Candidate
                </th>
                <th className="p-4 text-left">
                  Assessment
                </th>
                <th className="p-4 text-left">
                  Assigned Date
                </th>
                <th className="p-4 text-left">
                  Due Date
                </th>
                <th className="p-4 text-left">
                  Status
                </th>
                <th className="p-4 text-left">
                  Progress
                </th>
                <th className="p-4 text-left">
                  Score
                </th>
                <th className="p-4 text-right">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredData.map((item) => (
                <tr
                  key={item.id}
                  className="border-t hover:bg-slate-50"
                >
                  <td className="p-4">
                    <div>
                      <p className="font-medium">
                        {item.candidate}
                      </p>

                      <p className="text-xs text-slate-400">
                        {item.candidateId}
                      </p>
                    </div>
                  </td>

                  <td className="p-4">
                    {item.assessment}
                  </td>

                  <td className="p-4">
                    {item.assignedDate}
                  </td>

                  <td className="p-4">
                    {item.dueDate}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-2 bg-blue-600"
                          style={{
                            width: `${item.progress}%`,
                          }}
                        />
                      </div>

                      <span className="text-sm font-medium">
                        {item.progress}%
                      </span>
                    </div>
                  </td>

                  <td className="p-4 font-medium">
                    {item.score
                      ? `${item.score}%`
                      : "--"}
                  </td>

                  <td className="p-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() =>
                          navigate(
                            `/admin/candidates/${item.candidateId}`
                          )
                        }
                        className="p-2 border rounded-lg hover:bg-slate-50"
                        title="View Candidate"
                      >
                        <User size={16} />
                      </button>

                      <button
                        onClick={() =>
                          navigate(
                            `/admin/assessments/${item.assessmentId}`
                          )
                        }
                        className="p-2 border rounded-lg hover:bg-slate-50"
                        title="View Assessment"
                      >
                        <FileText size={16} />
                      </button>

                      {item.resultId && (
                       <button
                        onClick={() =>
                          navigate(
                            `/admin/results/${item.resultId}`,
                          {
                            state: {
                               fromAssessmentMonitoring: true,
                           },
                         }
                          )
                      }
                     className="p-2 border rounded-lg hover:bg-slate-50"
                      title="View Result"
                    >
                      <Eye size={16} />
                   </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredData.length === 0 && (
            <div className="p-10 text-center text-slate-400">
              No records found
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminAssessmentMonitoring;