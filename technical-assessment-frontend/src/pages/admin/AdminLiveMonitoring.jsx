import React, { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import {
  Search,
  AlertTriangle,
  Mic,
  MessageSquare,
  Square,
  Eye,
  X,
  Volume2,
  Clock,
  VideoOff,
  ChevronRight,
  ShieldAlert,
  User,
  RotateCcw
} from "lucide-react";

const AdminLiveMonitoring = () => {
  const navigate = useNavigate();
  
  // App States
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAssessment, setSelectedAssessment] = useState("All Assessments");
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  // Quick Click Aggregation Filters (Active, High Risk, Sort by Incidents)
  const [activeMetricFilter, setActiveMetricFilter] = useState(null); // 'active' | 'high_risk'
  const [sortByIncidents, setSortByIncidents] = useState(false);

  // Action Modals States
  const [warningModal, setWarningModal] = useState(false);
  const [messageModal, setMessageModal] = useState(false);
  const [stopModal, setStopModal] = useState(false);
  const [messageText, setMessageText] = useState("");

  // API Integration Functions
  const fetchLiveMonitoring = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:8000/api/admin/live-monitoring");
      const data = await response.json();
      setCandidates(data);
      
      // Sync the open side-drawer with current live server data if active
      if (selectedCandidate) {
        const updatedCandidate = data.find(c => c.id === selectedCandidate.id);
        if (updatedCandidate) {
          setSelectedCandidate(updatedCandidate);
        }
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to load live sessions");
    } finally {
      setLoading(false);
    }
  };

  const handleListenAudio = async (sessionId) => {
    try {
      const response = await fetch(`/api/admin/live-monitoring/${sessionId}/audio`);
      const data = await response.json();
      console.log(data);
      toast.success("Audio connected");
    } catch (error) {
      console.error(error);
      toast.error("Audio unavailable");
    }
  };

  const sendMessage = async () => {
    try {
      await fetch(`/api/admin/live-monitoring/${selectedCandidate.id}/message`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: messageText,
        }),
      });

      toast.success("Message sent");
      setMessageModal(false);
      setMessageText("");
      fetchLiveMonitoring();
    } catch (error) {
      console.error(error);
      toast.error("Failed");
    }
  };

  const sendWarning = async () => {
    try {
      await fetch(`/api/admin/live-monitoring/${selectedCandidate.id}/warning`, {
        method: "POST",
      });

      toast.success("Warning issued");
      fetchLiveMonitoring();
      setWarningModal(false);
    } catch (error) {
      console.error(error);
      toast.error("Failed to issue warning");
    }
  };

  const stopSession = async () => {
    try {
      await fetch(`/api/admin/live-monitoring/${selectedCandidate.id}/stop`, {
        method: "POST",
      });

      toast.success("Session ended");
      fetchLiveMonitoring();
      setStopModal(false);
      setIsDrawerOpen(false);
    } catch (error) {
      console.error(error);
      toast.error("Failed to end session");
    }
  };

  // Lifecycle Hook - Initial mount fetch
  useEffect(() => {
    fetchLiveMonitoring();
  }, []);

  // Real-time Header Badges State Counts Computations
  const statusCounts = useMemo(() => {
    return candidates.reduce((acc, candidate) => {
      acc[candidate.status] = (acc[candidate.status] || 0) + 1;
      return acc;
    }, { Active: 0, Warning: 0, Disconnected: 0 });
  }, [candidates]);

  // Dynamic Metrics Dashboard Cards Calculations
  const activeInterviews = candidates.filter(c => c.status === "Active").length;
  const totalViolations = candidates.reduce((acc, item) => acc + (item.violations || 0), 0);
  const highRiskCount = candidates.filter((item) => item.risk === "High").length;

  // Filters, Interactive Metrics Filtering, and Sorting Pipeline
  const filteredCandidates = useMemo(() => {
    let result = candidates.filter((candidate) => {
      const matchesSearch =
        candidate.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        candidate.id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        candidate.candidateId?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesAssessment =
        selectedAssessment === "All Assessments" ||
        candidate.assessment === selectedAssessment;

      let matchesMetricCard = true;
      if (activeMetricFilter === "active") {
        matchesMetricCard = candidate.status === "Active";
      } else if (activeMetricFilter === "high_risk") {
        matchesMetricCard = candidate.risk === "High";
      }

      return matchesSearch && matchesAssessment && matchesMetricCard;
    });

    if (sortByIncidents) {
      result = [...result].sort((a, b) => (b.violations || 0) - (a.violations || 0));
    }

    return result;
  }, [searchTerm, selectedAssessment, activeMetricFilter, sortByIncidents, candidates]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-50 text-green-700 border-green-200";
      case "Warning":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "Disconnected":
        return "bg-red-50 text-red-700 border-red-200";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  const handleCardClick = (candidate) => {
    setSelectedCandidate(candidate);
    setIsDrawerOpen(true);
  };

  const resetMetricFilters = () => {
    setActiveMetricFilter(null);
    setSortByIncidents(false);
  };

  return (
    <div className="relative min-h-screen bg-slate-50 space-y-6 p-6">
      <Toaster position="top-right" reverseOrder={false} />

      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Live Monitoring</h1>
          <p className="text-slate-500 mt-1">
            Monitor live candidate assessments and proctoring activity.
          </p>
        </div>
        
        {/* Real-time Status Badges Tracking Row */}
        <div className="flex flex-wrap items-center gap-2.5 bg-white border border-slate-200 p-2 rounded-xl shadow-xs">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-green-50 rounded-lg text-xs font-semibold text-green-700">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            {statusCounts.Active} Active
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 rounded-lg text-xs font-semibold text-amber-700">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            {statusCounts.Warning} Warning
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-red-50 rounded-lg text-xs font-semibold text-red-700">
            <span className="h-2 w-2 rounded-full bg-red-500" />
            {statusCounts.Disconnected} Disconnected
          </div>
        </div>
      </div>

      {/* Interactive Analytics Summary Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <button
          onClick={() => {
            setSortByIncidents(false);
            setActiveMetricFilter(activeMetricFilter === "active" ? null : "active");
          }}
          className={`text-left bg-white rounded-2xl border p-5 shadow-sm transition-all outline-none cursor-pointer group hover:border-emerald-300 hover:shadow-md ring-emerald-100 focus:ring-4 ${
            activeMetricFilter === "active" ? "ring-4 ring-emerald-100 border-emerald-500 bg-emerald-50/10" : "border-slate-200"
          }`}
        >
          <p className="text-sm font-medium text-slate-500 group-hover:text-slate-700 transition-colors">Active Live Sessions</p>
          <div className="flex items-baseline justify-between mt-2">
            <h2 className="text-3xl font-bold text-emerald-600">{activeInterviews}</h2>
            <span className="text-xs font-medium text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity">
              {activeMetricFilter === "active" ? "Showing Active ✓" : "Click to Filter →"}
            </span>
          </div>
        </button>

        <button
          onClick={() => {
            setSortByIncidents(false);
            setActiveMetricFilter(activeMetricFilter === "high_risk" ? null : "high_risk");
          }}
          className={`text-left bg-white rounded-2xl border p-5 shadow-sm transition-all outline-none cursor-pointer group hover:border-red-300 hover:shadow-md ring-red-100 focus:ring-4 ${
            activeMetricFilter === "high_risk" ? "ring-4 ring-red-100 border-red-500 bg-red-50/10" : "border-slate-200"
          }`}
        >
          <p className="text-sm font-medium text-slate-500 group-hover:text-slate-700 transition-colors">High Risk Candidates</p>
          <div className="flex items-baseline justify-between mt-2">
            <h2 className="text-3xl font-bold text-red-600">{highRiskCount}</h2>
            <span className="text-xs font-medium text-red-600 opacity-0 group-hover:opacity-100 transition-opacity">
              {activeMetricFilter === "high_risk" ? "Showing High Risk ✓" : "Click to Filter →"}
            </span>
          </div>
        </button>

        <button
          onClick={() => {
            setActiveMetricFilter(null);
            setSortByIncidents(!sortByIncidents);
          }}
          className={`text-left bg-white rounded-2xl border p-5 shadow-sm transition-all outline-none cursor-pointer group hover:border-amber-300 hover:shadow-md ring-amber-100 focus:ring-4 ${
            sortByIncidents ? "ring-4 ring-amber-100 border-amber-500 bg-amber-50/10" : "border-slate-200"
          }`}
        >
          <p className="text-sm font-medium text-slate-500 group-hover:text-slate-700 transition-colors">Total Flags & Incidents</p>
          <div className="flex items-baseline justify-between mt-2">
            <h2 className="text-3xl font-bold text-amber-500">{totalViolations}</h2>
            <span className="text-xs font-medium text-amber-600 opacity-0 group-hover:opacity-100 transition-opacity">
              {sortByIncidents ? "Sorted by Flags ✓" : "Click to Sort →"}
            </span>
          </div>
        </button>
      </div>

      {/* Filter Controls Row */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3.5 top-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search candidate name, interview code, or registration number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all text-sm"
            />
          </div>

          <select
            value={selectedAssessment}
            onChange={(e) => setSelectedAssessment(e.target.value)}
            className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-500 text-sm font-medium text-slate-700 transition-all"
          >
            <option>All Assessments</option>
            <option>Frontend Developer Test</option>
            <option>React Assessment</option>
            <option>JavaScript Assessment</option>
            <option>Python Assessment</option>
            <option>Backend Assessment</option>
            <option>UI UX Assessment</option>
          </select>
        </div>

        {/* Dynamic Metric Active Pill Controls Banner */}
        {(activeMetricFilter || sortByIncidents) && (
          <div className="flex items-center justify-between bg-slate-50 border border-slate-100 rounded-xl px-4 py-2">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
              <span>Active Metric Context View:</span>
              {activeMetricFilter === "active" && <span className="bg-green-100 text-green-800 px-2.5 py-0.5 rounded-md font-semibold">Filtering: Active Candidates Only</span>}
              {activeMetricFilter === "high_risk" && <span className="bg-red-100 text-red-800 px-2.5 py-0.5 rounded-md font-semibold">Filtering: High Risk Only</span>}
              {sortByIncidents && <span className="bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-md font-semibold">Sorting: Highest Incident Counts</span>}
            </div>
            <button
              onClick={resetMetricFilters}
              className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 transition-colors"
            >
              <RotateCcw size={12} /> Reset Metrics Filter
            </button>
          </div>
        )}
      </div>

      {/* Candidate Feed Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full text-center py-20 font-medium text-slate-500">
            <div className="animate-pulse flex flex-col items-center justify-center gap-3">
              <div className="h-8 w-8 rounded-full border-4 border-slate-300 border-t-blue-600 animate-spin" />
              Loading live monitoring workspace sessions...
            </div>
          </div>
        ) : filteredCandidates.length === 0 ? (
          <div className="col-span-full bg-white border border-slate-200 rounded-2xl p-10 text-center shadow-sm">
            <h3 className="text-xl font-semibold text-slate-800">No Active Sessions</h3>
            <p className="text-slate-500 mt-2 text-sm">
              Live assessments and structural session feeds will appear here.
            </p>
          </div>
        ) : (
          filteredCandidates.map((candidate) => (
            <div
              key={candidate.id}
              onClick={() => handleCardClick(candidate)}
              className={`group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer ${
                candidate.risk === "High" ? "ring-2 ring-red-500 border-transparent" : ""
              }`}
            >
              {/* Live Camera Interface */}
              <div className="relative h-48 bg-slate-950 flex flex-col items-center justify-center p-4 overflow-hidden">
                {candidate.feedActive ? (
                  <>
                    <div className="w-14 h-14 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 group-hover:scale-105 transition-transform">
                      <User size={22} className="text-slate-400" />
                    </div>
                    <span className="text-xs text-slate-400 font-medium mt-2.5 bg-slate-900/60 px-2.5 py-0.5 rounded-md border border-slate-800">
                      Camera Active
                    </span>
                  </>
                ) : (
                  <div className="text-center space-y-2">
                    <VideoOff size={28} className="text-red-400 mx-auto opacity-80" />
                    <p className="text-xs font-semibold text-red-400">Camera Disconnected</p>
                  </div>
                )}

                {/* Header Badges Overlay */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-xs px-2.5 py-1 rounded-md border border-slate-800">
                  <span className={`h-1.5 w-1.5 rounded-full ${candidate.feedActive ? "bg-red-500 animate-pulse" : "bg-slate-500"}`} />
                  <span className="text-[10px] text-white font-semibold tracking-wide">
                    {candidate.feedActive ? "Live Session" : "Session Paused"}
                  </span>
                </div>

                <div className="absolute top-3 right-3">
                  <span
                    className={`px-2 py-0.5 text-[10px] rounded border font-semibold tracking-wide uppercase ${
                      candidate.risk === "High"
                        ? "bg-red-950/80 text-red-400 border-red-900"
                        : candidate.risk === "Medium"
                        ? "bg-amber-950/80 text-amber-400 border-amber-900"
                        : "bg-emerald-950/80 text-emerald-400 border-emerald-900"
                    }`}
                  >
                    {candidate.risk || "Low"} Risk
                  </span>
                </div>
              </div>

              {/* Information Layer */}
              <div className="p-5" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-start" onClick={() => handleCardClick(candidate)}>
                  <div>
                    <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {candidate.name}
                    </h3>
                    <p className="text-xs font-medium text-slate-400 mt-0.5">ID: {candidate.id}</p>
                  </div>
                  <span className={`px-2.5 py-0.5 text-xs rounded-full font-medium border ${getStatusColor(candidate.status)}`}>
                    {candidate.status}
                  </span>
                </div>

                {/* Data Rows */}
                <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-slate-400 block mb-0.5">Assessment</span>
                    <span className="font-medium text-slate-700 truncate block">{candidate.assessment}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5">Duration</span>
                    <span className="font-medium text-slate-700 flex items-center gap-1">
                      <Clock size={12} className="text-slate-400" /> {candidate.duration || "0 min"}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5">Violations</span>
                    <span className={`font-bold ${candidate.violations > 3 ? "text-red-600" : "text-amber-600"}`}>
                      {candidate.violations || 0} flagged
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5">Audio Interface</span>
                    <span className={`font-medium ${candidate.audio === "Connected" ? "text-emerald-600" : "text-red-500"}`}>
                      {candidate.audio || "Disconnected"}
                    </span>
                  </div>
                </div>

                {/* Progress Tracker Bar */}
                <div className="mt-4">
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-400">Progress</span>
                    <span className="font-semibold text-slate-700">{candidate.progress || 0}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        candidate.status === "Warning" ? "bg-amber-500" : "bg-blue-600"
                      }`}
                      style={{ width: `${candidate.progress || 0}%` }}
                    />
                  </div>
                </div>

                {/* Grid Control Actions Toolbar */}
                <div className="grid grid-cols-3 gap-2 mt-5">
                  <button
                    title="Listen to Live Audio Channel"
                    onClick={() => handleListenAudio(candidate.id)}
                    className="flex items-center justify-center p-2 rounded-xl border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all text-slate-600 cursor-pointer"
                  >
                    <Volume2 size={16} />
                  </button>

                  <button
                    title="Send Messaging Note"
                    onClick={() => {
                      setSelectedCandidate(candidate);
                      setMessageModal(true);
                    }}
                    className="flex items-center justify-center p-2 rounded-xl border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all text-slate-600 cursor-pointer"
                  >
                    <MessageSquare size={16} />
                  </button>

                  <button
                    title="Issue Warning Flag"
                    onClick={() => {
                      setSelectedCandidate(candidate);
                      setWarningModal(true);
                    }}
                    className="flex items-center justify-center p-2 rounded-xl border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all text-amber-600 hover:bg-amber-50 cursor-pointer"
                  >
                    <AlertTriangle size={16} />
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2 mt-2">
                  <button
                    title="View Profile Details"
                    onClick={() => navigate(`/admin/candidates/${candidate.candidateId}`)}
                    className="flex items-center justify-center gap-1.5 py-2 px-1 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition-all text-xs font-medium cursor-pointer"
                  >
                    <Eye size={14} /> Profile
                  </button>

                  <button
                    title="Mute Audio Feed"
                    onClick={() => toast.success(`Muted audio hardware interface for ${candidate.name}`)}
                    className="flex items-center justify-center gap-1.5 py-2 px-1 rounded-xl bg-amber-500 text-white hover:bg-amber-600 transition-all text-xs font-medium cursor-pointer"
                  >
                    <Mic size={14} /> Mute
                  </button>

                  <button
                    title="Terminate Session Run"
                    onClick={() => {
                      setSelectedCandidate(candidate);
                      setStopModal(true);
                    }}
                    className="flex items-center justify-center gap-1.5 py-2 px-1 rounded-xl bg-red-600 text-white hover:bg-red-700 transition-all text-xs font-medium cursor-pointer"
                  >
                    <Square size={14} /> Stop
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Slide-out Monitoring Analytics Side-Drawer Panel */}
      {isDrawerOpen && selectedCandidate && (
        <div className="fixed inset-0 z-40 overflow-hidden">
          <div 
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
            onClick={() => setIsDrawerOpen(false)}
          />

          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col transform transition-all duration-300 border-l border-slate-200">
              {/* Drawer Header Layout */}
              <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold">{selectedCandidate.name}</h2>
                    <span className="text-[11px] font-medium bg-slate-800 px-2 py-0.5 rounded text-slate-300">
                      {selectedCandidate.id}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 truncate max-w-[280px]">
                    {selectedCandidate.assessment}
                  </p>
                </div>
                <button 
                  onClick={() => setIsDrawerOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Drawer Scroll Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {/* Expanded Large Feed View */}
                <div className="bg-slate-950 rounded-xl aspect-video relative flex flex-col items-center justify-center border border-slate-800 shadow-inner">
                  {selectedCandidate.feedActive ? (
                    <>
                      <div className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-semibold px-2 py-0.5 rounded shadow-sm">
                        Live Session
                      </div>
                      <User size={32} className="text-slate-800" />
                      <div className="absolute bottom-3 left-3 right-3 flex justify-between text-[11px] font-medium text-slate-400 bg-slate-900/80 px-2.5 py-1 rounded-md">
                        <span>Camera Active</span>
                        <span className={selectedCandidate.audio === "Connected" ? "text-emerald-400" : "text-red-400"}>
                          {selectedCandidate.audio || "Disconnected"}
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="text-center">
                      <VideoOff size={28} className="text-red-500 mx-auto mb-1 opacity-60" />
                      <span className="text-xs text-slate-500 font-medium">Camera Disconnected</span>
                    </div>
                  )}
                </div>

                {/* Performance Metrics Block */}
                <div>
                  <h3 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-3">Session Metrics</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                      <span className="text-xs text-slate-400 block">Total Violations</span>
                      <span className={`text-xl font-bold block mt-1 ${selectedCandidate.violations > 3 ? "text-red-600" : "text-amber-600"}`}>
                        {selectedCandidate.violations || 0} Flags
                      </span>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                      <span className="text-xs text-slate-400 block">Assigned Risk Index</span>
                      <span className="text-xl font-bold text-slate-800 block mt-1 uppercase">
                        {selectedCandidate.risk || "Low"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Timeline Monitoring Violations Log */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Activity Log Timeline</h3>
                    <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium">Live Feed</span>
                  </div>
                  
                  <div className="border border-slate-200 rounded-xl divide-y divide-slate-100 overflow-hidden bg-white max-h-60 overflow-y-auto">
                    {selectedCandidate.timeline && selectedCandidate.timeline.length > 0 ? (
                      selectedCandidate.timeline.map((evt, idx) => (
                        <div key={idx} className="p-3 text-xs flex items-start gap-3 hover:bg-slate-50 transition-colors">
                          <span className="font-mono text-slate-400 font-medium mt-0.5">{evt.time}</span>
                          <div className="flex-1">
                            <p className="text-slate-700 font-medium">{evt.event}</p>
                            <div className="mt-1 flex items-center gap-1.5">
                              <span className={`h-1.5 w-1.5 rounded-full ${
                                evt.type === "critical" ? "bg-red-500" : evt.type === "warning" ? "bg-amber-500" : "bg-blue-400"
                              }`} />
                              <span className="text-[10px] text-slate-400 uppercase font-mono tracking-tight">{evt.type}</span>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-4 text-center text-xs text-slate-400">No events logged yet.</div>
                    )}
                  </div>
                </div>

                {/* Intercom Interaction Block */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                    <ShieldAlert size={14} className="text-slate-500" /> Proctor Admin Intercom
                  </h4>
                  <p className="text-xs text-slate-500">
                    Send immediate reminders or critical updates directly into the applicant's test window view interface.
                  </p>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setWarningModal(true)}
                      className="flex-1 py-2 px-3 border border-amber-200 text-amber-700 bg-amber-50 hover:bg-amber-100 font-medium text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <AlertTriangle size={14} /> Issue Warning
                    </button>
                    <button 
                      onClick={() => setMessageModal(true)}
                      className="flex-1 py-2 px-3 border border-slate-200 text-slate-700 bg-white hover:bg-slate-50 font-medium text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <MessageSquare size={14} /> Send Note
                    </button>
                  </div>
                </div>
              </div>

              {/* Drawer Controls Footer Panel */}
              <div className="p-4 border-t border-slate-100 bg-slate-50 flex gap-3">
                <button
                  onClick={() => navigate(`/admin/candidates/${selectedCandidate.candidateId}`)}
                  className="flex-1 py-2.5 px-4 bg-white border border-slate-200 hover:border-slate-300 font-medium text-xs text-slate-700 rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  Open Candidate Profile <ChevronRight size={14} />
                </button>
                <button
                  onClick={() => setStopModal(true)}
                  className="py-2.5 px-4 bg-red-600 hover:bg-red-700 font-medium text-xs text-white rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Square size={14} /> Terminate Exam
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Action Dialog: Messaging Intercom Modal */}
      {messageModal && selectedCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">Send Message</h2>
              <button onClick={() => setMessageModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors cursor-pointer">
                <X size={20} />
              </button>
            </div>

            <p className="text-xs text-slate-500 mb-4">
              Sending direct notification text to: <span className="font-semibold text-slate-800">{selectedCandidate.name} ({selectedCandidate.id})</span>
            </p>

            <textarea
              rows={4}
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Enter message text or rule guidance for the candidate here..."
              className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-blue-500 text-sm transition-all bg-slate-50 resize-none font-medium text-slate-700"
            />

            <div className="flex justify-end gap-2.5 mt-5">
              <button
                onClick={() => { setMessageModal(false); setMessageText(""); }}
                className="px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={sendMessage}
                className="px-4 py-2 bg-blue-600 text-white text-xs font-semibold rounded-xl hover:bg-blue-700 transition-all shadow-sm cursor-pointer"
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Action Dialog: System Warning Flag Modal */}
      {warningModal && selectedCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-amber-500 flex items-center gap-1.5">
                <AlertTriangle className="text-amber-500" size={20} /> Issue Assessment Warning
              </h2>
              <button onClick={() => setWarningModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors cursor-pointer">
                <X size={20} />
              </button>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4">
              <p className="text-xs text-amber-800 leading-relaxed">
                This triggers a visible proctor alert overlay across the candidate's screening UI workspace panel.
              </p>
              <p className="font-semibold text-sm text-amber-900 mt-2.5">
                Candidate Account: {selectedCandidate.name}
              </p>
            </div>

            <div className="flex justify-end gap-2.5 mt-5">
              <button
                onClick={() => setWarningModal(false)}
                className="px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-all cursor-pointer"
              >
                Dismiss
              </button>
              <button
                onClick={sendWarning}
                className="px-4 py-2 bg-amber-500 text-white text-xs font-semibold rounded-xl hover:bg-amber-600 transition-all shadow-sm cursor-pointer"
              >
                Confirm Warning
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Action Dialog: End Session Soft-Disconnect Modal */}
      {stopModal && selectedCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-red-600 flex items-center gap-1.5">
                <Square size={16} /> End Candidate Session
              </h2>
              <button onClick={() => setStopModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors cursor-pointer">
                <X size={20} />
              </button>
            </div>

            <p className="text-sm text-slate-600">
              Are you sure you want to shut down and disconnect the current screening environment session parameters for:
            </p>

            <div className="bg-red-50 border border-red-100 rounded-xl p-4 mt-3">
              <h3 className="font-bold text-red-900 text-sm">{selectedCandidate.name}</h3>
              <p className="text-xs font-mono text-red-600 mt-0.5">ID: {selectedCandidate.id}</p>
            </div>

            <div className="flex justify-end gap-2.5 mt-6">
              <button
                onClick={() => setStopModal(false)}
                className="px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-all cursor-pointer"
              >
                Cancel Action
              </button>
              <button
                onClick={stopSession}
                className="px-4 py-2 bg-red-600 text-white text-xs font-semibold rounded-xl hover:bg-red-700 transition-all shadow-sm cursor-pointer"
              >
                End Session
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminLiveMonitoring;