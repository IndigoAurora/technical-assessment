import React, { useMemo, useState, useEffect, useCallback, memo } from "react";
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

// ============================================================================
// SUB-COMPONENTS (Isolated to prevent parent state mutations from triggering updates)
// ============================================================================

const MetricCard = memo(({ title, count, isActive, activeColor, activeRing, onClick, labelText }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      className={`w-full text-left bg-white rounded-2xl border p-5 shadow-xs transition-all outline-hidden cursor-pointer group hover:shadow-md ${activeRing} ${
        isActive ? `ring-4 ${activeColor}` : "border-slate-200"
      }`}
    >
      <p className="text-sm font-medium text-slate-500 group-hover:text-slate-700 transition-colors">{title}</p>
      <div className="flex items-baseline justify-between mt-2">
        <h2 className={`text-3xl font-bold ${isActive ? "" : "text-slate-900"}`}>{count}</h2>
        <span className="text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity focus-within:opacity-100">
          {isActive ? `${labelText} ✓` : "Click to Filter →"}
        </span>
      </div>
    </button>
  );
});
MetricCard.displayName = "MetricCard";

const CandidateCard = memo(({ candidate, onCardClick, onListen, onMessage, onWarning, onStop, onProfile, getStatusColor }) => {
  const handleStopPropagation = useCallback((e) => e.stopPropagation(), []);
  
  return (
    <div
      onClick={() => onCardClick(candidate)}
      className={`group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer ${
        candidate.risk === "High" ? "ring-2 ring-red-500 border-transparent" : ""
      }`}
    >
      {/* Live Camera Interface Container */}
      <div className="relative h-44 sm:h-48 bg-slate-950 flex flex-col items-center justify-center p-4 overflow-hidden">
        {candidate.feedActive ? (
          <>
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 group-hover:scale-105 transition-transform">
              <User size={22} className="text-slate-400" aria-hidden="true" />
            </div>
            <span className="text-xs text-slate-400 font-medium mt-2.5 bg-slate-900/60 px-2.5 py-0.5 rounded-md border border-slate-800">
              Camera Active
            </span>
          </>
        ) : (
          <div className="text-center space-y-2">
            <VideoOff size={24} className="text-red-400 mx-auto opacity-80" aria-hidden="true" />
            <p className="text-xs font-semibold text-red-400">Camera Disconnected</p>
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-xs px-2.5 py-1 rounded-md border border-slate-800">
          <span className={`h-1.5 w-1.5 rounded-full ${candidate.feedActive ? "bg-red-500 animate-pulse" : "bg-slate-500"}`} />
          <span className="text-[10px] text-white font-semibold tracking-wide uppercase">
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

      {/* Content Metadata Block */}
      <div className="p-4 sm:p-5" onClick={handleStopPropagation}>
        <div className="flex justify-between items-start gap-2" onClick={() => onCardClick(candidate)}>
          <div className="min-w-0 flex-1">
            <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors text-sm sm:text-base truncate">
              {candidate.name}
            </h3>
            <p className="text-xs font-medium text-slate-400 mt-0.5 truncate">ID: {candidate.id}</p>
          </div>
          <span className={`shrink-0 px-2.5 py-0.5 text-xs rounded-full font-medium border ${getStatusColor(candidate.status)}`}>
            {candidate.status}
          </span>
        </div>

        {/* Metadata Parameters Matrix Grid */}
        <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2.5 text-xs border-b border-slate-100 pb-4">
          <div className="min-w-0">
            <span className="text-slate-400 block mb-0.5">Assessment</span>
            <span className="font-medium text-slate-700 truncate block">{candidate.assessment}</span>
          </div>
          <div>
            <span className="text-slate-400 block mb-0.5">Duration</span>
            <span className="font-medium text-slate-700 flex items-center gap-1">
              <Clock size={12} className="text-slate-400" aria-hidden="true" /> {candidate.duration || "0 min"}
            </span>
          </div>
          <div>
            <span className="text-slate-400 block mb-0.5">Violations</span>
            <span className={`font-bold ${candidate.violations > 3 ? "text-red-600" : "text-amber-600"}`}>
              {candidate.violations || 0} flagged
            </span>
          </div>
          <div>
            <span className="text-slate-400 block mb-0.5">Audio Channel</span>
            <span className={`font-medium ${candidate.audio === "Connected" ? "text-emerald-600" : "text-red-500"}`}>
              {candidate.audio || "Disconnected"}
            </span>
          </div>
        </div>

        {/* Progress Tracker Horizontal Gauge */}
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

        {/* Action Button Strip - Top Row */}
        <div className="grid grid-cols-3 gap-2 mt-5">
          <button
            type="button"
            title="Listen to Live Audio Channel"
            aria-label={`Listen to live audio for ${candidate.name}`}
            onClick={() => onListen(candidate.id)}
            className="flex items-center justify-center p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 focus:ring-2 focus:ring-slate-200 outline-hidden transition-all text-slate-600 cursor-pointer"
          >
            <Volume2 size={16} />
          </button>

          <button
            type="button"
            title="Send Messaging Note"
            aria-label={`Send text note to ${candidate.name}`}
            onClick={() => onMessage(candidate)}
            className="flex items-center justify-center p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 focus:ring-2 focus:ring-slate-200 outline-hidden transition-all text-slate-600 cursor-pointer"
          >
            <MessageSquare size={16} />
          </button>

          <button
            type="button"
            title="Issue Warning Flag"
            aria-label={`Issue official proctor warning to ${candidate.name}`}
            onClick={() => onWarning(candidate)}
            className="flex items-center justify-center p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-amber-50 focus:ring-2 focus:ring-amber-200 outline-hidden transition-all text-amber-600 cursor-pointer"
          >
            <AlertTriangle size={16} />
          </button>
        </div>

        {/* Action Button Strip - Bottom Row */}
        <div className="grid grid-cols-3 gap-2 mt-2">
          <button
            type="button"
            title="View Profile Details"
            aria-label={`View complete historical profile for ${candidate.name}`}
            onClick={() => onProfile(candidate.candidateId)}
            className="flex items-center justify-center gap-1.5 py-2 px-1 rounded-xl bg-slate-900 text-white hover:bg-slate-800 focus:ring-2 focus:ring-slate-900 focus:ring-offset-1 outline-hidden transition-all text-xs font-medium cursor-pointer"
          >
            <Eye size={14} aria-hidden="true" /> Profile
          </button>

          <button
            type="button"
            title="Mute Audio Feed"
            aria-label={`Mute hardware microphone stream for ${candidate.name}`}
            onClick={() => toast.success(`Muted audio hardware interface for ${candidate.name}`)}
            className="flex items-center justify-center gap-1.5 py-2 px-1 rounded-xl bg-amber-500 text-white hover:bg-amber-600 focus:ring-2 focus:ring-amber-500 focus:ring-offset-1 outline-hidden transition-all text-xs font-medium cursor-pointer"
          >
            <Mic size={14} aria-hidden="true" /> Mute
          </button>

          <button
            type="button"
            title="Terminate Session Run"
            aria-label={`Forcefully terminate active examination session for ${candidate.name}`}
            onClick={() => onStop(candidate)}
            className="flex items-center justify-center gap-1.5 py-2 px-1 rounded-xl bg-red-600 text-white hover:bg-red-700 focus:ring-2 focus:ring-red-600 focus:ring-offset-1 outline-hidden transition-all text-xs font-medium cursor-pointer"
          >
            <Square size={14} aria-hidden="true" /> Stop
          </button>
        </div>
      </div>
    </div>
  );
});
CandidateCard.displayName = "CandidateCard";

// ============================================================================
// MAIN COMPONENT MODULE
// ============================================================================

const AdminLiveMonitoring = () => {
  const navigate = useNavigate();

  // App Core Reactive States
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAssessment, setSelectedAssessment] = useState("All Assessments");
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Filter Parameters & Context Hooks
  const [activeMetricFilter, setActiveMetricFilter] = useState(null); 
  const [sortByIncidents, setSortByIncidents] = useState(false);

  // Action Operational Modals Overlay States
  const [warningModal, setWarningModal] = useState(false);
  const [messageModal, setMessageModal] = useState(false);
  const [stopModal, setStopModal] = useState(false);
  const [messageText, setMessageText] = useState("");

  // Base URL Server Configuration Parameter
  const API_BASE = "http://localhost:8000";

  // Data Fetch Execution Block
  const fetchLiveMonitoring = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/api/admin/live-monitoring`);
      if (!response.ok) throw new Error("Server communication fault");
      const data = await response.json();
      setCandidates(data);

      if (selectedCandidate) {
        const freshContext = data.find((c) => c.id === selectedCandidate.id);
        if (freshContext) setSelectedCandidate(freshContext);
      }
    } catch (error) {
      console.error("[MONITORING_FETCH_ERROR]:", error);
      toast.error("Failed to load live tracking sessions");
    } finally {
      setLoading(false);
    }
  }, [selectedCandidate]);

  // Operational Pipeline Callback Bindings (Stabilized via useCallback to protect React.memo children)
  const handleListenAudio = useCallback(async (sessionId) => {
    try {
      const response = await fetch(`${API_BASE}/api/admin/live-monitoring/${sessionId}/audio`);
      const data = await response.json();
      console.log("[AUDIO_FEED_STREAM_RAW]:", data);
      toast.success("Audio bridge link functional");
    } catch (error) {
      console.error(error);
      toast.error("Audio feed routing stream lost");
    }
  }, []);

  const sendMessage = useCallback(async () => {
    if (!selectedCandidate || !messageText.trim()) return;
    try {
      await fetch(`${API_BASE}/api/admin/live-monitoring/${selectedCandidate.id}/message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: messageText.trim() }),
      });

      toast.success("Intercom note successfully routed");
      setMessageModal(false);
      setMessageText("");
      fetchLiveMonitoring();
    } catch (error) {
      console.error(error);
      toast.error("Failed to broadcast intercom packet");
    }
  }, [selectedCandidate, messageText, fetchLiveMonitoring]);

  const sendWarning = useCallback(async () => {
    if (!selectedCandidate) return;
    try {
      await fetch(`${API_BASE}/api/admin/live-monitoring/${selectedCandidate.id}/warning`, {
        method: "POST",
      });

      toast.success("System warning dispatched to terminal screen");
      setWarningModal(false);
      fetchLiveMonitoring();
    } catch (error) {
      console.error(error);
      toast.error("Failed to transmit structural system infraction warning");
    }
  }, [selectedCandidate, fetchLiveMonitoring]);

  const stopSession = useCallback(async () => {
    if (!selectedCandidate) return;
    try {
      await fetch(`${API_BASE}/api/admin/live-monitoring/${selectedCandidate.id}/stop`, {
        method: "POST",
      });

      toast.success("Target environment connection forcefully broken");
      setStopModal(false);
      setIsDrawerOpen(false);
      fetchLiveMonitoring();
    } catch (error) {
      console.error(error);
      toast.error("Failed to execute remote termination process");
    }
  }, [selectedCandidate, fetchLiveMonitoring]);

  // Synchronous Core Lifecycle Engine Binding Hooks
  useEffect(() => {
    fetchLiveMonitoring();
  }, []);

  // Performance Computation Matrix Filters (Aggregators cached via useMemo)
  const statusCounts = useMemo(() => {
    return candidates.reduce(
      (acc, candidate) => {
        if (candidate.status in acc) {
          acc[candidate.status] += 1;
        }
        return acc;
      },
      { Active: 0, Warning: 0, Disconnected: 0 }
    );
  }, [candidates]);

  const activeInterviews = useMemo(() => candidates.filter((c) => c.status === "Active").length, [candidates]);
  const totalViolations = useMemo(() => candidates.reduce((acc, item) => acc + (item.violations || 0), 0), [candidates]);
  const highRiskCount = useMemo(() => candidates.filter((item) => item.risk === "High").length, [candidates]);

  // Dynamic Pipeline Architecture: Linear Transformations applied in strict sequence block
  const filteredCandidates = useMemo(() => {
    const cleanSearch = searchTerm.trim().toLowerCase();
    
    let result = candidates.filter((candidate) => {
      const matchesSearch =
        !cleanSearch ||
        candidate.name?.toLowerCase().includes(cleanSearch) ||
        candidate.id?.toLowerCase().includes(cleanSearch) ||
        candidate.candidateId?.toLowerCase().includes(cleanSearch);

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

  // Status Variable Assignment Lookup Method
  const getStatusColor = useCallback((status) => {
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
  }, []);

  // Execution Handlers
  const handleCardClick = useCallback((candidate) => {
    setSelectedCandidate(candidate);
    setIsDrawerOpen(true);
  }, []);

  const resetMetricFilters = useCallback(() => {
    setActiveMetricFilter(null);
    setSortByIncidents(false);
  }, []);

  const handleNavigateProfile = useCallback((candidateId) => {
    navigate(`/admin/candidates/${candidateId}`);
  }, [navigate]);

  // Modal State Trigger Wrappers
  const triggerMessageModal = useCallback((candidate) => {
    setSelectedCandidate(candidate);
    setMessageModal(true);
  }, []);

  const triggerWarningModal = useCallback((candidate) => {
    setSelectedCandidate(candidate);
    setWarningModal(true);
  }, []);

  const triggerStopModal = useCallback((candidate) => {
    setSelectedCandidate(candidate);
    setStopModal(true);
  }, []);

  return (
    <main className="relative min-h-screen bg-slate-50 space-y-6 p-4 sm:p-6 text-slate-800" aria-label="Live Proctoring Dashboard Workspace">
      <Toaster position="top-right" reverseOrder={false} />

      {/* Top Header Row Panel */}
      <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Live Assessment Monitoring</h1>
          <p className="text-sm text-slate-500 mt-1">
            Real-time multi-candidate execution channels, proactive biometric violation checks, and direct intercom injection triggers.
          </p>
        </div>
        
        {/* Real-time Status Badges Array */}
        <section aria-label="Active Connection Quality Tracker Counters" className="flex flex-wrap items-center gap-2 bg-white border border-slate-200 p-2 rounded-xl shadow-xs w-full lg:w-auto justify-start sm:justify-items-start">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-green-50 rounded-lg text-xs font-semibold text-green-700 border border-green-100">
            <span className="h-2 w-2 rounded-full bg-green-500" aria-hidden="true" />
            {statusCounts.Active} Active
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 rounded-lg text-xs font-semibold text-amber-700 border border-amber-100">
            <span className="h-2 w-2 rounded-full bg-amber-500" aria-hidden="true" />
            {statusCounts.Warning} Warning
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-red-50 rounded-lg text-xs font-semibold text-red-700 border border-red-100">
            <span className="h-2 w-2 rounded-full bg-red-500" aria-hidden="true" />
            {statusCounts.Disconnected} Disconnected
          </div>
        </section>
      </header>

      {/* Analytics Summary Filter Section Grid */}
      <section aria-label="Live Session Analytics Summary Controls" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        <MetricCard 
          title="Active Live Sessions"
          count={activeInterviews}
          isActive={activeMetricFilter === "active"}
          activeColor="border-emerald-500 bg-emerald-50/10 text-emerald-600"
          activeRing="ring-emerald-100 focus:ring-4"
          labelText="Showing Active Only"
          onClick={() => {
            setSortByIncidents(false);
            setActiveMetricFilter(activeMetricFilter === "active" ? null : "active");
          }}
        />

        <MetricCard 
          title="High Risk Candidates"
          count={highRiskCount}
          isActive={activeMetricFilter === "high_risk"}
          activeColor="border-red-500 bg-red-50/10 text-red-600"
          activeRing="ring-red-100 focus:ring-4"
          labelText="Showing High Risk Only"
          onClick={() => {
            setSortByIncidents(false);
            setActiveMetricFilter(activeMetricFilter === "high_risk" ? null : "high_risk");
          }}
        />

        <MetricCard 
          title="Total Flags & Incidents"
          count={totalViolations}
          isActive={sortByIncidents}
          activeColor="border-amber-500 bg-amber-50/10 text-amber-500"
          activeRing="ring-amber-100 focus:ring-4"
          labelText="Sorted by Infraction Count"
          onClick={() => {
            setActiveMetricFilter(null);
            setSortByIncidents(!sortByIncidents);
          }}
        />
      </section>

      {/* Dedicated Filter Operations Form Control Toolbar */}
      <section aria-label="Workspace Engine Content Controls" className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3.5 top-3.5 text-slate-400" aria-hidden="true" />
            <input
              type="text"
              aria-label="Search candidates by name, code, or identifier"
              placeholder="Search candidate name, interview code, or registration number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-hidden focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all text-sm font-medium"
            />
          </div>

          <div className="w-full lg:w-72">
            <select
              aria-label="Filter target tracking workspace by specific assessment"
              value={selectedAssessment}
              onChange={(e) => setSelectedAssessment(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-hidden focus:bg-white focus:border-blue-500 text-sm font-semibold text-slate-700 transition-all cursor-pointer"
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
        </div>

        {/* Conditional Metric Selection Diagnostics Banner Bar */}
        {(activeMetricFilter || sortByIncidents) && (
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 gap-2 transition-all">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
              <span className="font-semibold text-slate-500">Active Pipeline Filters:</span>
              {activeMetricFilter === "active" && <span className="bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-md font-bold">Active Candidates Pipeline Only</span>}
              {activeMetricFilter === "high_risk" && <span className="bg-red-100 text-red-800 px-2.5 py-0.5 rounded-md font-bold">High Risk Cohort Sorting Vector</span>}
              {sortByIncidents && <span className="bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-md font-bold">Ranked: Descending Flag Matrix Counts</span>}
            </div>
            <button
              type="button"
              onClick={resetMetricFilters}
              className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 transition-colors outline-hidden focus:underline cursor-pointer"
            >
              <RotateCcw size={12} aria-hidden="true" /> Reset Workplane Filter Matrix
            </button>
          </div>
        )}
      </section>

      {/* Main Stream Candidate Cards Grid Feed Layout */}
      <section aria-label="Active Tracked Candidates Live Grid Stream" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        {loading ? (
          <div className="col-span-full text-center py-24 font-semibold text-slate-500" role="status" aria-live="polite">
            <div className="flex flex-col items-center justify-center gap-4">
              <div className="h-9 w-9 rounded-full border-4 border-slate-200 border-t-blue-600 animate-spin" />
              <span>Instantiating secure proctor socket stream blocks...</span>
            </div>
          </div>
        ) : filteredCandidates.length === 0 ? (
          <div className="col-span-full bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-xs">
            <h3 className="text-lg font-bold text-slate-800">No Target Active Monitor Channels Found</h3>
            <p className="text-slate-500 mt-2 text-sm max-w-md mx-auto">
              No matching running exam environment frames are available within the specified filter parameters.
            </p>
          </div>
        ) : (
          filteredCandidates.map((candidate) => (
            <CandidateCard 
              key={candidate.id}
              candidate={candidate}
              onCardClick={handleCardClick}
              onListen={handleListenAudio}
              onMessage={triggerMessageModal}
              onWarning={triggerWarningModal}
              onStop={triggerStopModal}
              onProfile={handleNavigateProfile}
              getStatusColor={getStatusColor}
            />
          ))
        )}
      </section>

      {/* Sliding Inspector Analytics Drawer Interface */}
      {isDrawerOpen && selectedCandidate && (
        <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
          <div 
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity"
            onClick={() => setIsDrawerOpen(false)}
          />

          <div className="absolute inset-y-0 right-0 max-w-full flex pl-4 sm:pl-10">
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col transform transition-all duration-300 border-l border-slate-200">
              
              {/* Drawer Header Layout */}
              <div className="p-5 sm:p-6 bg-slate-900 text-white flex items-center justify-between">
                <div className="min-w-0 flex-1 pr-2">
                  <div className="flex items-center flex-wrap gap-2">
                    <h2 id="drawer-title" className="text-base sm:text-lg font-bold truncate max-w-[220px]">{selectedCandidate.name}</h2>
                    <span className="text-[10px] font-mono font-bold bg-slate-800 px-2 py-0.5 rounded text-slate-300 shrink-0">
                      {selectedCandidate.id}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 truncate">
                    {selectedCandidate.assessment}
                  </p>
                </div>
                <button 
                  type="button"
                  aria-label="Close inspector panel overlay"
                  onClick={() => setIsDrawerOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 focus:ring-2 focus:ring-slate-700 outline-hidden transition-all shrink-0 cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Drawer Content Body (Scrollable container layout verified) */}
              <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
                
                {/* Expanded Video Interface Mirror Area */}
                <div className="bg-slate-950 rounded-xl aspect-video relative flex flex-col items-center justify-center border border-slate-800 shadow-inner overflow-hidden">
                  {selectedCandidate.feedActive ? (
                    <>
                      <div className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-xs uppercase tracking-wider">
                        Live Mirror Stream
                      </div>
                      <div className="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500">
                        <User size={32} />
                      </div>
                      <div className="absolute bottom-3 left-3 right-3 flex justify-between text-[11px] font-semibold text-slate-400 bg-slate-900/80 px-2.5 py-1 rounded-md border border-slate-800">
                        <span>Webcam Feed Active</span>
                        <span className={selectedCandidate.audio === "Connected" ? "text-emerald-400" : "text-red-400"}>
                          Mic: {selectedCandidate.audio || "Disconnected"}
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="text-center">
                      <VideoOff size={28} className="text-red-500 mx-auto mb-2 opacity-70" aria-hidden="true" />
                      <span className="text-xs text-slate-400 font-semibold">Video Streaming Pipeline Dead</span>
                    </div>
                  )}
                </div>

                {/* Session Detailed Infraction Aggregator Block */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Environment Session Indicators</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                      <span className="text-xs text-slate-400 font-medium block">Total Violations</span>
                      <span className={`text-xl font-bold block mt-1 ${selectedCandidate.violations > 3 ? "text-red-600" : "text-amber-600"}`}>
                        {selectedCandidate.violations || 0} Flags
                      </span>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                      <span className="text-xs text-slate-400 font-medium block">Assigned Risk Weight</span>
                      <span className={`text-xl font-bold block mt-1 uppercase ${
                        selectedCandidate.risk === "High" ? "text-red-600" : selectedCandidate.risk === "Medium" ? "text-amber-600" : "text-emerald-600"
                      }`}>
                        {selectedCandidate.risk || "Low"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Micro-Timeline Infraction Logger Activity Component */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Infraction Activity Feed</h3>
                    <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono font-bold uppercase">Real-Time Data</span>
                  </div>
                  
                  <div className="border border-slate-200 rounded-xl divide-y divide-slate-100 overflow-hidden bg-white max-h-56 overflow-y-auto shadow-inner">
                    {selectedCandidate.timeline && selectedCandidate.timeline.length > 0 ? (
                      selectedCandidate.timeline.map((evt, idx) => (
                        <div key={idx} className="p-3 text-xs flex items-start gap-3 hover:bg-slate-50 transition-colors">
                          <span className="font-mono text-slate-400 font-semibold mt-0.5 shrink-0">{evt.time}</span>
                          <div className="flex-1 min-w-0">
                            <p className="text-slate-700 font-semibold break-words">{evt.event}</p>
                            <div className="mt-1 flex items-center gap-1.5">
                              <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                                evt.type === "critical" ? "bg-red-500" : evt.type === "warning" ? "bg-amber-500" : "bg-blue-400"
                              }`} />
                              <span className="text-[10px] text-slate-400 uppercase font-mono tracking-tight font-medium">{evt.type}</span>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-4 text-center text-xs text-slate-400 font-medium">No system events compiled during this window frame.</div>
                    )}
                  </div>
                </div>

                {/* Action Block Panel Box */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                    <ShieldAlert size={14} className="text-slate-500" aria-hidden="true" /> Proctor Injection Terminal
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Broadcast immediate instruction overrides, system warning text banners, or behavioral parameters directly onto the candidate execution view.
                  </p>
                  <div className="flex gap-2.5">
                    <button 
                      type="button"
                      onClick={() => setWarningModal(true)}
                      className="flex-1 py-2 px-3 border border-amber-200 text-amber-700 bg-amber-50 hover:bg-amber-100 font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <AlertTriangle size={14} aria-hidden="true" /> Dispatch Flag
                    </button>
                    <button 
                      type="button"
                      onClick={() => setMessageModal(true)}
                      className="flex-1 py-2 px-3 border border-slate-200 text-slate-700 bg-white hover:bg-slate-50 font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <MessageSquare size={14} aria-hidden="true" /> Push Text
                    </button>
                  </div>
                </div>
              </div>

              {/* Drawer Controls Footer Strip */}
              <div className="p-4 border-t border-slate-100 bg-slate-50 flex flex-col sm:flex-row gap-2">
                <button
                  type="button"
                  onClick={() => handleNavigateProfile(selectedCandidate.candidateId)}
                  className="w-full sm:flex-1 py-2.5 px-4 bg-white border border-slate-200 hover:border-slate-300 font-semibold text-xs text-slate-700 rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  Inspect Candidate Dossier <ChevronRight size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setStopModal(true)}
                  className="w-full sm:w-auto py-2.5 px-4 bg-red-600 hover:bg-red-700 font-semibold text-xs text-white rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Square size={12} fill="currentColor" aria-hidden="true" /> Terminate Session
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* ============================================================================
          OPERATIONAL SYSTEM OVERLAY MODALS (ACCESSIBILITY COMPLIANT CONTAINER STRIPS)
         ============================================================================ */}

      {/* INFRACTION DISPATCH MODAL */}
      {warningModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-x-hidden" role="dialog" aria-modal="true" aria-labelledby="warn-title">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" onClick={() => setWarningModal(false)} />
          <div className="relative w-full max-w-sm bg-white rounded-2xl p-5 shadow-2xl space-y-4 border border-slate-100 text-center transform transition-all animate-in fade-in zoom-in-95 duration-150">
            <div className="mx-auto w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-500">
              <AlertTriangle size={24} />
            </div>
            <div>
              <h3 id="warn-title" className="text-lg font-bold text-slate-900">Issue Official Infraction Flag?</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                This increment will log an official behavior warning into the audit database trail and display a popup warning box on the remote exam client.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setWarningModal(false)}
                className="flex-1 py-2 px-4 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50 text-slate-600 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={sendWarning}
                className="flex-1 py-2 px-4 bg-amber-500 text-white font-semibold text-xs rounded-xl hover:bg-amber-600 transition-colors cursor-pointer"
              >
                Confirm System Dispatch
              </button>
            </div>
          </div>
        </div>
      )}

      {/* INTERCOM BROADCAST NOTE MODAL */}
      {messageModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-x-hidden" role="dialog" aria-modal="true" aria-labelledby="msg-title">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" onClick={() => setMessageModal(false)} />
          <div className="relative w-full max-w-md bg-white rounded-2xl p-5 shadow-2xl space-y-4 border border-slate-100 transform transition-all animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 id="msg-title" className="text-base font-bold text-slate-900 flex items-center gap-1.5">
                <MessageSquare size={18} className="text-blue-500" /> Transmit Note to Candidate
              </h3>
              <button type="button" aria-label="Dismiss message text panel overlay" onClick={() => setMessageModal(false)} className="text-slate-400 hover:text-slate-600 p-1 rounded-md cursor-pointer">
                <X size={16} />
              </button>
            </div>
            <div className="space-y-1">
              <label htmlFor="intercom-textarea" className="text-xs font-bold text-slate-500 uppercase tracking-wide">Message Text</label>
              <textarea
                id="intercom-textarea"
                rows="4"
                placeholder="Type real-time instructional updates or system feedback notice tokens here..."
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                className="w-full border border-slate-200 rounded-xl p-3 text-sm outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all font-medium bg-slate-50 focus:bg-white resize-none"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setMessageModal(false)}
                className="py-2 px-4 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50 text-slate-600 transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={sendMessage}
                disabled={!messageText.trim()}
                className="py-2 px-4 bg-blue-600 text-white font-semibold text-xs rounded-xl hover:bg-blue-700 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Transmit Packet
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HARD TERMINATION OVERLAY MODAL */}
      {stopModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-x-hidden" role="dialog" aria-modal="true" aria-labelledby="stop-title">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" onClick={() => setStopModal(false)} />
          <div className="relative w-full max-w-sm bg-white rounded-2xl p-5 shadow-2xl space-y-4 border border-slate-100 text-center transform transition-all animate-in fade-in zoom-in-95 duration-150">
            <div className="mx-auto w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-500">
              <Square size={20} fill="currentColor" />
            </div>
            <div>
              <h3 id="stop-title" className="text-lg font-bold text-slate-900">Kill Examination Session?</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Warning: This process instantly revokes the candidate container authorization tokens, locks out input forms, and triggers an immediate environment shutdown sequence.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setStopModal(false)}
                className="flex-1 py-2 px-4 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50 text-slate-600 transition-colors cursor-pointer"
              >
                Retain Stream
              </button>
              <button
                type="button"
                onClick={stopSession}
                className="flex-1 py-2 px-4 bg-red-600 text-white font-semibold text-xs rounded-xl hover:bg-red-700 transition-colors cursor-pointer"
              >
                Kill Connection Now
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default AdminLiveMonitoring;