import React from "react";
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

  const candidate = location.state?.candidate || {
    id,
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

  const violations = [
    {
      type: "Tab Switch",
      time: "10:24 AM",
    },
    {
      type: "Phone Detected",
      time: "10:38 AM",
    },
  ];

  const activities = [
    {
      title: "Assessment Started",
      date: "Today, 09:00 AM",
    },
    {
      title: "Assessment Submitted",
      date: "Today, 09:52 AM",
    },
    {
      title: "Result Generated",
      date: "Today, 09:53 AM",
    },
  ];

  return (
    <div className="p-4 space-y-4 bg-[#F8FAFC] min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 border border-slate-200 rounded-lg bg-white hover:bg-slate-50"
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Candidate Profile
            </h1>
            <p className="text-slate-500 text-sm">
              View candidate details and assessment information
            </p>
          </div>
        </div>

        <button
          onClick={() =>
            navigate(`/admin/candidates/${id}/edit`)
          }
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium"
        >
          <Edit2 size={14} />
          Edit Candidate
        </button>
      </div>

      {/* Candidate Overview */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex items-center gap-5">
          <div className="w-24 h-24 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-3xl font-bold">
            {candidate.name?.charAt(0)}
          </div>

          <div className="flex-1">
            <h2 className="text-2xl font-bold text-slate-900">
              {candidate.name}
            </h2>
            <p className="text-slate-500 mt-1">
              Candidate ID: {candidate.id}
            </p>

            <div className="flex gap-2 mt-3">
              <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
                {candidate.status}
              </span>
              <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">
                {candidate.assessment}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Information + Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Personal Info */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <h3 className="font-bold text-slate-900 mb-5">
            Personal Information
          </h3>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <User size={16} />
              <span>{candidate.name}</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail size={16} />
              <span>{candidate.email}</span>
            </div>

            <div className="flex items-center gap-3">
              <Phone size={16} />
              <span>{candidate.phone}</span>
            </div>

            <div className="flex items-center gap-3">
              <Briefcase size={16} />
              <span>{candidate.role}</span>
            </div>

            <div className="flex items-center gap-3">
              <Calendar size={16} />
              <span>{candidate.joinedDate}</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <h3 className="font-bold text-slate-900 mb-5">
            Assessment Summary
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-xl p-4">
              <Award
                className="text-blue-600 mb-2"
                size={18}
              />
              <p className="text-xs text-slate-500">
                Score
              </p>
              <h4 className="text-2xl font-bold">
                {candidate.score}%
              </h4>
            </div>

            <div className="bg-orange-50 rounded-xl p-4">
              <Clock
                className="text-orange-600 mb-2"
                size={18}
              />
              <p className="text-xs text-slate-500">
                Time Taken
              </p>
              <h4 className="text-lg font-bold">
                {candidate.timeTaken}
              </h4>
            </div>

            <div className="bg-red-50 rounded-xl p-4">
              <ShieldAlert
                className="text-red-600 mb-2"
                size={18}
              />
              <p className="text-xs text-slate-500">
                Violations
              </p>
              <h4 className="text-2xl font-bold">
                {candidate.violations}
              </h4>
            </div>

            <div className="bg-green-50 rounded-xl p-4">
              <Award
                className="text-green-600 mb-2"
                size={18}
              />
              <p className="text-xs text-slate-500">
                Rank
              </p>
              <h4 className="text-2xl font-bold">
                #{candidate.rank}
              </h4>
            </div>
          </div>
        </div>
      </div>

      {/* Resume */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5">
        <h3 className="font-bold text-slate-900 mb-4">
          Resume
        </h3>

        <div className="flex items-center justify-between border border-slate-200 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <FileText className="text-blue-600" />
            <div>
              <p className="font-semibold">
                {candidate.resume}
              </p>
              <p className="text-sm text-slate-500">
                Uploaded Resume Document
              </p>
            </div>
          </div>

          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50">
            <Download size={14} />
            Download
          </button>
        </div>
      </div>

      {/* Violations */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5">
        <h3 className="font-bold text-slate-900 mb-4">
          Violation History
        </h3>

        <div className="space-y-3">
          {violations.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between border-b pb-3"
            >
              <div className="flex items-center gap-2">
                <AlertTriangle
                  size={16}
                  className="text-orange-500"
                />
                <span>{item.type}</span>
              </div>
              <span className="text-sm text-slate-500">
                {item.time}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Activity Timeline */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5">
        <h3 className="font-bold text-slate-900 mb-4">
          Activity Timeline
        </h3>

        <div className="space-y-4">
          {activities.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-3"
            >
              <CheckCircle2
                size={18}
                className="text-green-500 mt-0.5"
              />
              <div>
                <p className="font-medium">
                  {item.title}
                </p>
                <p className="text-sm text-slate-500">
                  {item.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Notes */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5">
        <h3 className="font-bold text-slate-900 mb-4">
          Admin Notes
        </h3>
        <textarea
          rows={4}
          placeholder="Add notes about this candidate..."
          className="w-full border border-slate-200 rounded-xl p-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );
};

export default CandidateProfile;