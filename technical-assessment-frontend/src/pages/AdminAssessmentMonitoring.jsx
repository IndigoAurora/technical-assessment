import React, { useState, useMemo, useCallback } from "react";
import {
  ClipboardList,
  Clock,
  CheckCircle,
  PlayCircle,
  Search,
  RotateCcw,
  Download,
  User,
  FileText,
  Eye,
  BarChart3,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const AdminAssessmentMonitoring = () => {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [assessmentFilter, setAssessmentFilter] = useState("");

  // Memoized initial dataset to isolate memory allocations across renders
  const monitoringData = useMemo(() => [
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
  ], []);

  // Optimized Filter logic avoiding computation re-runs on unrelated transitions
  const filteredData = useMemo(() => {
    const cleanSearch = searchTerm.trim().toLowerCase();
    return monitoringData.filter((item) => {
      const matchesSearch = !cleanSearch || 
        item.candidate.toLowerCase().includes(cleanSearch) ||
        item.assessment.toLowerCase().includes(cleanSearch);

      const matchesStatus = !statusFilter || item.status === statusFilter;
      const matchesAssessment = !assessmentFilter || item.assessment === assessmentFilter;

      return matchesSearch && matchesStatus && matchesAssessment;
    });
  }, [monitoringData, searchTerm, statusFilter, assessmentFilter]);

  // Derived configuration collections isolated cleanly
  const uniqueAssessments = useMemo(() => [
    ...new Set(monitoringData.map((item) => item.assessment)),
  ], [monitoringData]);

  const stats = useMemo(() => {
    const total = monitoringData.length;
    let assigned = 0;
    let inProgress = 0;
    let completed = 0;
    let scoreSum = 0;
    let scoredCount = 0;

    for (let i = 0; i < total; i++) {
      const item = monitoringData[i];
      if (item.status === "Assigned") assigned++;
      else if (item.status === "In Progress") inProgress++;
      else if (item.status === "Completed") completed++;

      if (item.score !== null && item.score !== undefined) {
        scoreSum += item.score;
        scoredCount++;
      }
    }

    return {
      total,
      assigned,
      progress: inProgress,
      completed,
      avgScore: scoredCount > 0 ? Math.round(scoreSum / scoredCount) : 0,
    };
  }, [monitoringData]);

  // Event handlers wrap with useCallback to optimize performance profile
  const handleResetFilters = useCallback(() => {
    setSearchTerm("");
    setStatusFilter("");
    setAssessmentFilter("");
  }, []);

  const getStatusBadge = useCallback((status) => {
    switch (status) {
      case "Assigned":
        return "bg-blue-50 text-blue-700 border-blue-100 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-900";
      case "In Progress":
        return "bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900";
      case "Completed":
        return "bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900";
      default:
        return "bg-slate-50 text-slate-700 border-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700";
    }
  }, []);

  return (
    <main className="p-4 sm:p-6 bg-slate-50 dark:bg-slate-900 min-h-screen space-y-6 text-slate-900 dark:text-slate-100 max-w-[1600px] mx-auto">
      {/* Header section with enhanced semantics and responsive layout tracking */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Assessment Monitoring
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Track assigned assessments and candidate progress parameters.
          </p>
        </div>
        <button 
          type="button" 
          aria-label="Export raw performance metrics assessment report"
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-800 text-sm font-medium border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-750 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors shadow-sm"
        >
          <Download size={16} aria-hidden="true" />
          <span>Export Report</span>
        </button>
      </header>

      {/* Stats Cards - Fully responsive grid that auto-adjusts layout flows seamlessly */}
      <section aria-label="System Summary Indicators" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-5">
        <div className="bg-white dark:bg-slate-800 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-medium">Total Assigned</span>
            <ClipboardList className="text-blue-600 dark:text-blue-400 w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold mt-2 tracking-tight">{stats.total}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-medium">Assigned</span>
            <Clock className="text-blue-500 dark:text-blue-400 w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold mt-2 tracking-tight">{stats.assigned}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-medium">In Progress</span>
            <PlayCircle className="text-amber-500 dark:text-amber-400 w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold mt-2 tracking-tight">{stats.progress}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-medium">Completed</span>
            <CheckCircle className="text-emerald-500 dark:text-emerald-400 w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold mt-2 tracking-tight">{stats.completed}</p>
        </div>

        <div className="col-span-2 sm:col-span-1 bg-white dark:bg-slate-800 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-medium">Avg Score</span>
            <BarChart3 className="text-purple-500 dark:text-purple-400 w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold mt-2 tracking-tight">{stats.avgScore || 0}%</p>
        </div>
      </section>

      {/* Control Filtering Controls Module */}
      <section aria-label="Filters and Search options" className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4 flex flex-col lg:flex-row gap-3 items-stretch lg:items-center">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            placeholder="Search candidate or assessment..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400"
            aria-label="Search candidates or assessments names"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Filter records by Status criteria"
          >
            <option value="">All Statuses</option>
            <option value="Assigned">Assigned</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <select
            value={assessmentFilter}
            onChange={(e) => setAssessmentFilter(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 max-w-full truncate"
            aria-label="Filter records by Assessment Type"
          >
            <option value="">All Assessments</option>
            {uniqueAssessments.map((assessment) => (
              <option key={assessment} value={assessment}>
                {assessment}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleResetFilters}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700/50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </section>

      {/* Primary Data Section - Table view for Desktop, Grid Card view for Mobile viewports */}
      <section aria-label="Assessment Tracking Data Dashboard" className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
        <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
          <h2 className="font-semibold text-base sm:text-lg">
            Assessment Tracking
          </h2>
          <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-2.5 py-1 rounded-full font-medium">
            {filteredData.length} {filteredData.length === 1 ? "Record" : "Records"}
          </span>
        </div>

        {/* Desktop and Tablet View Component */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full border-collapse">
            <thead className="bg-slate-50 dark:bg-slate-900/60 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-700">
              <tr>
                <th scope="col" className="p-4 text-left">Candidate</th>
                <th scope="col" className="p-4 text-left">Assessment</th>
                <th scope="col" className="p-4 text-left">Assigned Date</th>
                <th scope="col" className="p-4 text-left">Due Date</th>
                <th scope="col" className="p-4 text-left">Status</th>
                <th scope="col" className="p-4 text-left">Progress</th>
                <th scope="col" className="p-4 text-left">Score</th>
                <th scope="col" className="p-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {filteredData.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="p-4 whitespace-nowrap">
                    <div>
                      <p className="font-semibold text-sm">{item.candidate}</p>
                      <p className="text-xs text-slate-400 dark:text-slate-500">{item.candidateId}</p>
                    </div>
                  </td>
                  <td className="p-4 text-sm font-medium">{item.assessment}</td>
                  <td className="p-4 text-sm text-slate-600 dark:text-slate-400 whitespace-nowrap">{item.assignedDate}</td>
                  <td className="p-4 text-sm text-slate-600 dark:text-slate-400 whitespace-nowrap">{item.dueDate}</td>
                  <td className="p-4 whitespace-nowrap">
                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getStatusBadge(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden" role="progressbar" aria-valuenow={item.progress} aria-valuemin="0" aria-valuemax="100">
                        <div
                          className="h-2 bg-blue-600 dark:bg-blue-500 rounded-full transition-all duration-300"
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold w-8">{item.progress}%</span>
                    </div>
                  </td>
                  <td className="p-4 font-bold text-sm">
                    {item.score !== null ? `${item.score}%` : <span className="text-slate-400">—</span>}
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <div className="flex justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => navigate(`/admin/candidates/${item.candidateId}`)}
                        className="p-2 text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
                        title="View Candidate Profile"
                        aria-label={`View profile for candidate ${item.candidate}`}
                      >
                        <User size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate(`/admin/assessments/${item.assessmentId}`)}
                        className="p-2 text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
                        title="View Assessment Blueprint"
                        aria-label={`View blueprint specifications for assessment ${item.assessment}`}
                      >
                        <FileText size={15} />
                      </button>
                      {item.resultId && (
                        <button
                          type="button"
                          onClick={() => navigate(`/admin/results/${item.resultId}`, { state: { fromAssessmentMonitoring: true } })}
                          className="p-2 text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
                          title="View Result Assessment Analytics"
                          aria-label={`View telemetry results metrics for ${item.candidate}`}
                        >
                          <Eye size={15} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Responsive Mobile Layout Cards - Completely eliminates horizontal side scroll breaks */}
        <div className="block md:hidden p-4 space-y-4 bg-slate-50/50 dark:bg-slate-900/20 divide-y divide-slate-100 dark:divide-slate-700/60">
          {filteredData.map((item, idx) => (
            <div key={item.id} className={`pt-4 ${idx === 0 ? "pt-0" : ""} flex flex-col gap-3`}>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">{item.candidate}</h3>
                  <span className="text-xs text-slate-400 font-mono">{item.candidateId}</span>
                </div>
                <span className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-bold border ${getStatusBadge(item.status)}`}>
                  {item.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-y-2 gap-x-4 bg-white dark:bg-slate-800 p-3 rounded-xl border border-slate-200/60 dark:border-slate-700/80 text-xs">
                <div>
                  <span className="text-slate-400 block mb-0.5">Assessment</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200 line-clamp-1">{item.assessment}</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Score</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{item.score !== null ? `${item.score}%` : "—"}</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Assigned On</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300">{item.assignedDate}</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Due On</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300">{item.dueDate}</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 mt-1">
                <div className="flex-1 flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden" role="progressbar" aria-valuenow={item.progress} aria-valuemin="0" aria-valuemax="100">
                    <div className="h-full bg-blue-600 rounded-full" style={{ width: `${item.progress}%` }} />
                  </div>
                  <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400">{item.progress}%</span>
                </div>

                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => navigate(`/admin/candidates/${item.candidateId}`)}
                    className="p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    aria-label={`View Profile ${item.candidate}`}
                  >
                    <User size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate(`/admin/assessments/${item.assessmentId}`)}
                    className="p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    aria-label={`View Assessment ${item.assessment}`}
                  >
                    <FileText size={14} />
                  </button>
                  {item.resultId && (
                    <button
                      type="button"
                      onClick={() => navigate(`/admin/results/${item.resultId}`, { state: { fromAssessmentMonitoring: true } })}
                      className="p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      aria-label={`View Results for ${item.candidate}`}
                    >
                      <Eye size={14} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty Search Data Catch State */}
        {filteredData.length === 0 && (
          <div className="p-10 text-center text-sm text-slate-400 dark:text-slate-500" role="status">
            No monitoring records matched your filters.
          </div>
        )}
      </section>
    </main>
  );
};

export default AdminAssessmentMonitoring;