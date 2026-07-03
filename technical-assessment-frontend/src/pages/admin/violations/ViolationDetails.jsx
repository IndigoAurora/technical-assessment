import React, { useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  ShieldAlert,
  User,
  FileText,
  Clock,
  AlertTriangle,
  Save,
} from "lucide-react";

const ViolationDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Grab the dynamic violation ID from the URL path
  const { id } = useParams();

  // Mock Database lookup containing distinct mock candidates
  const violationsMasterData = {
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

  // Select matching candidate profiles dynamically, or fallback safely to V-001
  const violation = violationsMasterData[id] || violationsMasterData["V-001"];

  const [status, setStatus] = useState("Pending");
  const [notes, setNotes] = useState(
    `Reviewing system records for execution under reference ${violation.id}. Manual checks pending validation updates.`
  );

  return (
    <div className="p-6 bg-slate-50 min-h-screen space-y-6">
      {/* Header Navigation Options */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/admin/violations")}
            className="w-10 h-10 rounded-xl border border-slate-200 bg-white flex items-center justify-center hover:bg-slate-50"
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Violation Details
            </h1>
            <p className="text-slate-500">
              Reviewing unique proctor flag details for active tracks
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setStatus("Reviewed")}
            className="px-4 py-2 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700"
          >
            Mark Reviewed
          </button>

          <button
            onClick={() => setStatus("Escalated")}
            className="px-4 py-2 bg-orange-600 text-white rounded-xl font-medium hover:bg-orange-700"
          >
            Escalate
          </button>
        </div>
      </div>

      {/* Metrics Block */}
      <div className="grid md:grid-cols-4 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-sm text-slate-500 mb-2">Violation ID</p>
          <h2 className="text-2xl font-bold text-slate-900">{violation.id}</h2>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-sm text-slate-500 mb-2">Risk Level</p>
          <h2 className={`text-2xl font-bold ${violation.risk === "High" ? "text-red-600" : violation.risk === "Medium" ? "text-amber-600" : "text-emerald-600"}`}>
            {violation.risk}
          </h2>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-sm text-slate-500 mb-2">Status Flag</p>
          <h2 className="text-2xl font-bold text-blue-600">{status}</h2>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-sm text-slate-500 mb-2">Incidents Detected</p>
          <h2 className="text-2xl font-bold text-slate-900">
            {violation.timeline.length}
          </h2>
        </div>
      </div>

      {/* Profile & Assessment Split Block */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Profile Card Container */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-5">
            <User size={18} className="text-blue-600" />
            <h2 className="font-bold text-lg">Candidate Information</h2>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-xs text-slate-500">Candidate Name</p>
              <p className="font-semibold">{violation.candidate}</p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Candidate ID Reference</p>
              <p className="font-semibold">{violation.candidateId}</p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Registered Email Address</p>
              <p className="font-semibold">{violation.email}</p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Target Role Application</p>
              <p className="font-semibold">{violation.role}</p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Assessment Performance Rating</p>
              <p className="font-semibold text-blue-600">{violation.score}%</p>
            </div>

            <button
              onClick={() => navigate(`/admin/candidates/${violation.candidateId}`)}
              className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-medium transition-colors"
            >
              View Candidate File
            </button>
          </div>
        </div>

        {/* Assessment Card Container */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-5">
            <FileText size={18} className="text-purple-600" />
            <h2 className="font-bold text-lg">Assessment Details</h2>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-xs text-slate-500">Assessment Name</p>
              <p className="font-semibold">{violation.assessment}</p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Final Processing Score</p>
              <p className="font-semibold">{violation.score}%</p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Session Window Duration</p>
              <p className="font-semibold">{violation.duration}</p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Submission Timestamp</p>
              <p className="font-semibold">{violation.submittedAt}</p>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() =>
                  navigate(`/admin/results/${violation.resultId}`, {
                    state: {
                      fromViolation: true,
                      violationId: violation.id,
                    },
                })
               }
                className="px-4 py-2 bg-slate-800 text-white rounded-xl hover:bg-slate-900 font-medium transition-colors"
              >
                View Assessment Result
              </button>

              <button
                onClick={() => navigate(`/admin/results/${violation.resultId}/answers`)}
                className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-medium transition-colors"
              >
                View Answers
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Violation Event Log */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Clock size={18} className="text-orange-500" />
            <h2 className="font-bold text-lg">System Flag Log</h2>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {violation.timeline.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center border border-slate-200 rounded-xl p-4 bg-slate-50/50"
            >
              <div className="flex items-center gap-3">
                <AlertTriangle size={16} className="text-red-500" />
                <span className="font-medium text-slate-700">{item.type}</span>
              </div>
              <span className="text-sm font-mono text-slate-500">{item.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Evaluation Dashboard Breakdown */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex items-center gap-2 mb-5">
          <ShieldAlert size={18} className="text-red-500" />
          <h2 className="font-bold text-lg">Risk Assessment & Grading Summary</h2>
        </div>

        <div className="grid md:grid-cols-4 gap-5">
          <div className="bg-red-50 rounded-xl p-5 border border-red-100">
            <p className="text-sm text-slate-500">Weight Score</p>
            <h2 className="text-3xl font-bold text-red-600">{violation.riskScore}/100</h2>
          </div>

          <div className="bg-yellow-50 rounded-xl p-5 border border-yellow-100">
            <p className="text-sm text-slate-500">Proctor Classification</p>
            <h2 className="text-3xl font-bold text-yellow-700">{violation.risk}</h2>
          </div>

          <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
            <p className="text-sm text-slate-500">Action Metric</p>
            <h2 className="text-xl font-bold text-blue-700">Manual Check Required</h2>
          </div>

          {violation.score >= 50 ? (
            <div className="bg-emerald-50 rounded-xl p-5 border border-emerald-100">
              <p className="text-sm text-slate-500">Test Clearance</p>
              <h2 className="text-2xl font-bold text-emerald-600">Passed</h2>
            </div>
          ) : (
            <div className="bg-rose-50 rounded-xl p-5 border border-rose-100">
              <p className="text-sm text-slate-500">Test Clearance</p>
              <h2 className="text-2xl font-bold text-rose-600">Failed</h2>
            </div>
          )}
        </div>
      </div>

      {/* Moderator Content Textbox */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="font-bold text-lg mb-4">Internal Admin Review Notes</h2>
        <textarea
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full border border-slate-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 bg-slate-50/30"
        />
        <div className="flex justify-end mt-4">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-medium transition-colors">
            <Save size={16} />
            Save Evaluation Notes
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViolationDetails;