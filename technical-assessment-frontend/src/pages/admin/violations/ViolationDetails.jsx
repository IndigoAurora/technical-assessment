import React, { useState, useMemo, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ShieldAlert,
  User,
  FileText,
  Clock,
  AlertTriangle,
  Save,
} from "lucide-react";

// Static Master Data moved outside component scope to completely prevent memory reallocation on every render cycle
const VIOLATIONS_MASTER_DATA = {
  "V-001": {
    id: "V-001",
    candidateId: "CAN-001",
    resultId: "RES-001",
    candidate: "Priya Sharma",
    email: "priya@gmail.com",
    role: "UI Engineer",
    assessment: "Frontend Developer Test",
    score: 85,
    duration: "45 Minutes",
    submittedAt: "01 Jul 2026",
    risk: "Medium",
    riskScore: 55,
    timeline: [
      { time: "11:05 AM", type: "Tab Switch" },
      { time: "11:12 AM", type: "Tab Switch" }
    ]
  },
  "V-002": {
    id: "V-002",
    candidateId: "CAN-002",
    resultId: "RES-002",
    candidate: "Rahul Verma",
    email: "rahul@gmail.com",
    role: "Frontend Developer",
    assessment: "React Assessment",
    score: 45,
    duration: "60 Minutes",
    submittedAt: "02 Jul 2026",
    risk: "High",
    riskScore: 85,
    timeline: [
      { time: "10:24 AM", type: "Tab Switch" },
      { time: "10:28 AM", type: "Tab Switch" },
      { time: "10:31 AM", type: "Phone Detected" },
      { time: "10:36 AM", type: "Multiple Faces" },
      { time: "10:41 AM", type: "Phone Detected" },
      { time: "10:45 AM", type: "Voice Alert" }
    ]
  },
  "V-003": {
    id: "V-003",
    candidateId: "CAN-003",
    resultId: "RES-003",
    candidate: "Neha Singh",
    email: "neha@gmail.com",
    role: "JavaScript Engineer",
    assessment: "JavaScript Assessment",
    score: 92,
    duration: "50 Minutes",
    submittedAt: "03 Jul 2026",
    risk: "Low",
    riskScore: 20,
    timeline: [
      { time: "02:15 PM", type: "Microphone Muted Unexpectedly" }
    ]
  }
};

const ViolationDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  // Memoized lookups prevent reprocessing overhead during state triggers
  const violation = useMemo(() => {
    return VIOLATIONS_MASTER_DATA[id] || VIOLATIONS_MASTER_DATA["V-001"];
  }, [id]);

  const [status, setStatus] = useState("Pending");
  const [notes, setNotes] = useState(
    `Reviewing system records for execution under reference ${violation.id}. Manual checks pending validation updates.`
  );

  // Memoized handlers prevent unnecessary downstream re-renders
  const handleBack = useCallback(() => navigate(-1), [navigate]);
  
  const handleViewCandidate = useCallback(() => {
    navigate(`/admin/candidates/${violation.candidateId}`);
  }, [navigate, violation.candidateId]);

  const handleViewResult = useCallback(() => {
    navigate(`/admin/results/${violation.resultId}`, {
      state: {
        fromViolation: true,
        violationId: violation.id,
      },
    });
  }, [navigate, violation.resultId, violation.id]);

  const handleViewAnswers = useCallback(() => {
    navigate(`/admin/results/${violation.resultId}/answers`);
  }, [navigate, violation.resultId]);

  return (
    <main className="p-4 sm:p-6 bg-slate-50 min-h-screen space-y-6" aria-label="Violation Detailed Evaluation Panel">
      
      {/* Header View: Clean, wrapping layouts with interactive tap targets matching design metrics */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 pb-5">
        <div className="flex items-start gap-3">
          <button
            onClick={handleBack}
            className="w-10 h-10 shrink-0 rounded-xl border border-slate-200 bg-white flex items-center justify-center hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-shadow"
            aria-label="Go back to the previous violations log table"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>

          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Violation Details
            </h1>
            <p className="text-sm sm:text-base text-slate-500 mt-1">
              Reviewing unique proctor flag details for active tracks
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={() => setStatus("Reviewed")}
            className="flex-1 sm:flex-initial text-center px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            aria-label="Approve status as manually reviewed"
          >
            Mark Reviewed
          </button>

          <button
            onClick={() => setStatus("Escalated")}
            className="flex-1 sm:flex-initial text-center px-4 py-2.5 bg-orange-700 hover:bg-orange-800 text-white rounded-xl font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            aria-label="Escalate violation to system panel manager"
          >
            Escalate
          </button>
        </div>
      </section>

      {/* Metrics Summary: Responsive layout grid translating from 1 to 2 to 4 columns */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" aria-label="Quick Stats">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Violation ID</p>
          <p className="text-xl sm:text-2xl font-bold text-slate-900">{violation.id}</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Risk Level</p>
          <p className={`text-xl sm:text-2xl font-bold ${
            violation.risk === "High" ? "text-red-700" : violation.risk === "Medium" ? "text-amber-700" : "text-emerald-700"
          }`}>
            {violation.risk}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Status Flag</p>
          <p className="text-xl sm:text-2xl font-bold text-blue-700">{status}</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Incidents Detected</p>
          <p className="text-xl sm:text-2xl font-bold text-slate-900">
            {violation.timeline.length}
          </p>
        </div>
      </section>

      {/* Profile & Assessment Splits */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Candidate Summary Block */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-5 border-b border-slate-100 pb-3">
            <User size={18} className="text-blue-600" aria-hidden="true" />
            <h2 className="font-bold text-lg text-slate-800">Candidate Information</h2>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 border-b border-slate-50 pb-2">
              <span className="text-sm font-medium text-slate-400">Candidate Name</span>
              <span className="text-sm font-semibold text-slate-800">{violation.candidate}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 border-b border-slate-50 pb-2">
              <span className="text-sm font-medium text-slate-400">Candidate ID Reference</span>
              <span className="text-sm font-mono font-semibold text-slate-700">{violation.candidateId}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 border-b border-slate-50 pb-2">
              <span className="text-sm font-medium text-slate-400">Registered Email</span>
              <span className="text-sm font-semibold text-slate-800 break-all">{violation.email}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 border-b border-slate-50 pb-2">
              <span className="text-sm font-medium text-slate-400">Target Role Application</span>
              <span className="text-sm font-semibold text-slate-800">{violation.role}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 border-b border-slate-50 pb-2">
              <span className="text-sm font-medium text-slate-400">Performance Rating</span>
              <span className="text-sm font-bold text-blue-700">{violation.score}%</span>
            </div>

            <div className="pt-2">
              <button
                onClick={handleViewCandidate}
                className="w-full sm:w-auto px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                aria-label={`View system file profile for ${violation.candidate}`}
              >
                View Candidate File
              </button>
            </div>
          </div>
        </section>

        {/* Assessment Card Summary Container */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-5 border-b border-slate-100 pb-3">
            <FileText size={18} className="text-purple-600" aria-hidden="true" />
            <h2 className="font-bold text-lg text-slate-800">Assessment Details</h2>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 border-b border-slate-50 pb-2">
              <span className="text-sm font-medium text-slate-400">Assessment Name</span>
              <span className="text-sm font-semibold text-slate-800">{violation.assessment}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 border-b border-slate-50 pb-2">
              <span className="text-sm font-medium text-slate-400">Processing Score</span>
              <span className="text-sm font-semibold text-slate-800">{violation.score}%</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 border-b border-slate-50 pb-2">
              <span className="text-sm font-medium text-slate-400">Window Duration</span>
              <span className="text-sm font-semibold text-slate-800">{violation.duration}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 border-b border-slate-50 pb-2">
              <span className="text-sm font-medium text-slate-400">Submission Timestamp</span>
              <span className="text-sm font-semibold text-slate-800">{violation.submittedAt}</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handleViewResult}
                className="flex-1 text-center px-4 py-2.5 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-sm font-semibold shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-700"
              >
                View Assessment Result
              </button>

              <button
                onClick={handleViewAnswers}
                className="flex-1 text-center px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                View Answers
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* System Flag Log Timeline */}
      <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm" aria-label="Proctoring System Logs">
        <div className="px-5 py-4 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2">
            <Clock size={18} className="text-amber-600" aria-hidden="true" />
            <h2 className="font-bold text-lg text-slate-800">System Flag Log</h2>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-3">
          {violation.timeline.map((item, index) => (
            <div
              key={`${item.type}-${index}`}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border border-slate-150 rounded-xl p-4 bg-slate-50/40 hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <AlertTriangle size={16} className="text-red-500 shrink-0" aria-hidden="true" />
                <span className="font-semibold text-sm text-slate-700">{item.type}</span>
              </div>
              <span className="text-xs font-mono text-slate-500 self-start sm:self-auto bg-white px-2 py-1 rounded border border-slate-100">
                {item.time}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Risk Grading Overview Panel */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm" aria-label="Risk Metrics Summary">
        <div className="flex items-center gap-2 mb-5">
          <ShieldAlert size={18} className="text-red-600" aria-hidden="true" />
          <h2 className="font-bold text-lg text-slate-800">Risk Assessment & Grading Summary</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-red-50 rounded-xl p-4 border border-red-100">
            <p className="text-xs font-medium text-slate-500 mb-1">Weight Score</p>
            <p className="text-2xl font-black text-red-700">{violation.riskScore}/100</p>
          </div>

          <div className="bg-yellow-50 rounded-xl p-4 border border-yellow-100">
            <p className="text-xs font-medium text-slate-500 mb-1">Proctor Classification</p>
            <p className="text-2xl font-black text-yellow-800">{violation.risk}</p>
          </div>

          <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
            <p className="text-xs font-medium text-slate-500 mb-1">Action Metric</p>
            <p className="text-base font-bold text-blue-800 mt-1">Manual Check Required</p>
          </div>

          <div className={`rounded-xl p-4 border ${
            violation.score >= 50 ? "bg-emerald-50 border-emerald-100" : "bg-rose-50 border-rose-100"
          }`}>
            <p className="text-xs font-medium text-slate-500 mb-1">Test Clearance</p>
            <p className={`text-2xl font-black ${violation.score >= 50 ? "text-emerald-700" : "text-rose-700"}`}>
              {violation.score >= 50 ? "Passed" : "Failed"}
            </p>
          </div>
        </div>
      </section>

      {/* Internal Admin Review Textbox */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
        <label htmlFor="admin-notes" className="block font-bold text-lg text-slate-800 mb-3">
          Internal Admin Review Notes
        </label>
        <textarea
          id="admin-notes"
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Enter audit logs or checklist validations..."
          className="w-full border border-slate-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 bg-slate-50/30 text-sm sm:text-base transition-shadow"
        />
        <div className="flex justify-end mt-4">
          <button className="flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
            <Save size={16} aria-hidden="true" />
            Save Evaluation Notes
          </button>
        </div>
      </section>
    </main>
  );
};

export default ViolationDetails;