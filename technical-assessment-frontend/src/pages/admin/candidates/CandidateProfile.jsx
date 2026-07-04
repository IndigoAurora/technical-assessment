import React, { useMemo, useCallback } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  Mail,
  Phone,
  Briefcase,
  FileText,
  Download,
  Edit2,
  ShieldAlert,
  Clock,
  Award,
  User,
  Calendar,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

const CandidateProfile = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();

  // Memoizing fallback values to prevent references recalculating across re-renders
  const candidate = useMemo(() => {
    return location.state?.candidate || {
      id: id || "N/A",
      name: "Unknown Candidate",
      email: "N/A",
      phone: "+91 9876543210",
      role: "N/A",
      assessment: "N/A",
      status: "Active",
      score: 0,
      timeTaken: "0 Minutes",
      violations: 0,
      rank: 0,
      resume: "No Resume",
      joinedDate: "N/A",
    };
  }, [location.state?.candidate, id]);

  const violations = useMemo(() => [
    { type: "Tab Switch", time: "10:24 AM" },
    { type: "Phone Detected", time: "10:38 AM" },
  ], []);

  const activities = useMemo(() => [
    { title: "Assessment Started", date: "Today, 09:00 AM" },
    { title: "Assessment Submitted", date: "Today, 09:52 AM" },
    { title: "Result Generated", date: "Today, 09:53 AM" },
  ], []);

  // Performance: Handler optimization
  const handleBackClick = useCallback(() => navigate(-1), [navigate]);
  const handleEditClick = useCallback(() => navigate(`/admin/candidates/${id}/edit`), [navigate, id]);

  return (
    <main className="p-3 sm:p-6 space-y-4 sm:space-y-6 bg-slate-50 min-h-screen text-slate-700" aria-labelledby="profile-heading">
      {/* Header Container */}
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-start gap-3">
          <button
            onClick={handleBackClick}
            className="p-2.5 border border-slate-200 rounded-lg bg-white text-slate-600 hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Navigate back to previous page"
          >
            <ArrowLeft size={20} aria-hidden="true" />
          </button>

          <div>
            <h1 id="profile-heading" className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
              Candidate Profile
            </h1>
            <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
              View candidate details and assessment information
            </p>
          </div>
        </div>

        <button
          onClick={handleEditClick}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px] w-full sm:w-auto text-sm"
          aria-label={`Edit profile for ${candidate.name}`}
        >
          <Edit2 size={16} aria-hidden="true" />
          <span>Edit Candidate</span>
        </button>
      </header>

      {/* Candidate Profile Overview Card */}
      <section className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6 shadow-sm" aria-label="Identity Overview">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5 text-center sm:text-left">
          <div 
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-purple-50 text-purple-700 flex items-center justify-center text-2xl sm:text-3xl font-bold border border-purple-100 shrink-0"
            aria-hidden="true"
          >
            {candidate.name?.charAt(0)}
          </div>

          <div className="flex-1 min-w-0">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 truncate">
              {candidate.name}
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
              Candidate ID: <span className="font-mono text-slate-700 font-medium">{candidate.id}</span>
            </p>

            <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-3">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-green-50 text-green-700 text-xs font-semibold border border-green-200">
                {candidate.status}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200">
                {candidate.assessment}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Information Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Personal Details Panel */}
        <section className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-sm" aria-labelledby="personal-info-heading">
          <h3 id="personal-info-heading" className="font-bold text-slate-950 border-b border-slate-100 pb-3 mb-4 text-base">
            Personal Information
          </h3>

          <ul className="space-y-3.5 text-sm sm:text-base">
            <li className="flex items-center gap-3 text-slate-600 break-all">
              <User size={18} className="text-slate-400 shrink-0" aria-hidden="true" />
              <span className="sr-only">Full Name:</span>
              <span>{candidate.name}</span>
            </li>
            <li className="flex items-center gap-3 text-slate-600 break-all">
              <Mail size={18} className="text-slate-400 shrink-0" aria-hidden="true" />
              <span className="sr-only">Email Address:</span>
              <a href={`mailto:${candidate.email}`} className="text-blue-600 hover:underline focus:outline-none focus:ring-1 focus:ring-blue-500 rounded">{candidate.email}</a>
            </li>
            <li className="flex items-center gap-3 text-slate-600">
              <Phone size={18} className="text-slate-400 shrink-0" aria-hidden="true" />
              <span className="sr-only">Phone Number:</span>
              <a href={`tel:${candidate.phone}`} className="text-slate-700 hover:text-blue-600 transition-colors focus:outline-none focus:ring-1 focus:ring-blue-500 rounded">{candidate.phone}</a>
            </li>
            <li className="flex items-center gap-3 text-slate-600">
              <Briefcase size={18} className="text-slate-400 shrink-0" aria-hidden="true" />
              <span className="sr-only">Applied Role:</span>
              <span>{candidate.role}</span>
            </li>
            <li className="flex items-center gap-3 text-slate-600">
              <Calendar size={18} className="text-slate-400 shrink-0" aria-hidden="true" />
              <span className="sr-only">Joined Date:</span>
              <span>{candidate.joinedDate}</span>
            </li>
          </ul>
        </section>

        {/* Assessment Metric Analytics Grid */}
        <section className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-sm" aria-labelledby="assessment-summary-heading">
          <h3 id="assessment-summary-heading" className="font-bold text-slate-950 border-b border-slate-100 pb-3 mb-4 text-base">
            Assessment Summary
          </h3>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="bg-blue-50/60 border border-blue-100 rounded-xl p-3 sm:p-4">
              <Award className="text-blue-600 mb-1.5" size={20} aria-hidden="true" />
              <p className="text-xs font-medium text-slate-500 tracking-wide uppercase">Score</p>
              <h4 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">{candidate.score}%</h4>
            </div>

            <div className="bg-amber-50/60 border border-amber-100 rounded-xl p-3 sm:p-4">
              <Clock className="text-amber-700 mb-1.5" size={20} aria-hidden="true" />
              <p className="text-xs font-medium text-slate-500 tracking-wide uppercase">Time Taken</p>
              <h4 className="text-base sm:text-lg font-bold text-slate-900 mt-1 truncate">{candidate.timeTaken}</h4>
            </div>

            <div className="bg-red-50/60 border border-red-100 rounded-xl p-3 sm:p-4">
              <ShieldAlert className="text-red-600 mb-1.5" size={20} aria-hidden="true" />
              <p className="text-xs font-medium text-slate-500 tracking-wide uppercase">Violations</p>
              <h4 className="text-xl sm:text-2xl font-bold text-red-700 mt-0.5">{candidate.violations}</h4>
            </div>

            <div className="bg-emerald-50/60 border border-emerald-100 rounded-xl p-3 sm:p-4">
              <Award className="text-emerald-700 mb-1.5" size={20} aria-hidden="true" />
              <p className="text-xs font-medium text-slate-500 tracking-wide uppercase">Rank</p>
              <h4 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">#{candidate.rank}</h4>
            </div>
          </div>
        </section>
      </div>

      {/* Resume Download Action Block */}
      <section className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-sm" aria-labelledby="resume-heading">
        <h3 id="resume-heading" className="font-bold text-slate-950 mb-3 text-base">
          Resume
        </h3>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border border-slate-200 rounded-xl p-4 bg-slate-50/50">
          <div className="flex items-start gap-3 min-w-0">
            <FileText className="text-blue-600 shrink-0 mt-0.5" size={22} aria-hidden="true" />
            <div className="min-w-0">
              <p className="font-semibold text-slate-900 text-sm sm:text-base truncate">
                {candidate.resume}
              </p>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Uploaded Resume Document
              </p>
            </div>
          </div>

          <button 
            className="flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-300 rounded-lg bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px] shrink-0"
            aria-label={`Download resume for ${candidate.name}`}
          >
            <Download size={16} aria-hidden="true" />
            <span>Download</span>
          </button>
        </div>
      </section>

      {/* Violation History Records */}
      <section className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-sm" aria-labelledby="violations-heading">
        <h3 id="violations-heading" className="font-bold text-slate-950 mb-3 text-base">
          Violation History
        </h3>

        <div className="divide-y divide-slate-100 border-t border-slate-100">
          {violations.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between py-3.5 text-sm"
            >
              <div className="flex items-center gap-2.5 font-medium text-slate-800">
                <AlertTriangle size={18} className="text-amber-500 shrink-0" aria-hidden="true" />
                <span>{item.type}</span>
              </div>
              <time className="text-xs sm:text-sm text-slate-500 font-mono">
                {item.time}
              </time>
            </div>
          ))}
        </div>
      </section>

      {/* Activity Timeline List */}
      <section className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-sm" aria-labelledby="timeline-heading">
        <h3 id="timeline-heading" className="font-bold text-slate-950 mb-4 text-base">
          Activity Timeline
        </h3>

        <div className="relative pl-2 space-y-5 before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100">
          {activities.map((item, index) => (
            <div key={index} className="flex items-start gap-4 relative group">
              <div className="bg-white rounded-full p-0.5 z-10 shrink-0">
                <CheckCircle2 size={18} className="text-emerald-600" aria-hidden="true" />
              </div>
              <div className="min-w-0 pt-0.5">
                <p className="font-semibold text-slate-900 text-sm sm:text-base">
                  {item.title}
                </p>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  {item.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Feedback/Notes Section */}
      <section className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-sm" aria-labelledby="notes-heading">
        <label id="notes-heading" htmlFor="admin-notes-input" className="block font-bold text-slate-950 mb-3 text-base">
          Admin Notes
        </label>
        <textarea
          id="admin-notes-input"
          rows={4}
          placeholder="Add notes about this candidate..."
          className="w-full text-sm sm:text-base border border-slate-200 rounded-xl p-3.5 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50/30 text-slate-800 placeholder-slate-400 transition-shadow"
        />
      </section>
    </main>
  );
};

export default CandidateProfile;