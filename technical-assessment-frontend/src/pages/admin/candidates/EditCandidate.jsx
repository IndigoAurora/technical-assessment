import React, { useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  User,
  Mail,
  Phone,
  Briefcase,
  FileText,
  Download,
  Trash2,
} from "lucide-react";

const EditCandidate = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();

  // 1. Mount candidate state with router context and safety fallbacks
  const [candidate, setCandidate] = useState(
    location.state?.candidate || {
      id: id || "C-082",
      name: "Priya Sharma",
      email: "priya@gmail.com",
      phone: "+91 9876543210",
      role: "Frontend Developer",
      assessment: "Web Development",
      status: "Active",
    }
  );

  const [notes, setNotes] = useState("");

  const handleChange = (e) => {
    setCandidate({
      ...candidate,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    alert("Candidate updated successfully!");

    // Later integration:
    // axios.put(`/admin/candidates/${candidate.id || id}`, candidate)

    // 5. Precise dynamic route tracking passing complete state down-stream
    navigate(`/admin/candidates/${candidate.id || id}`, {
      state: { candidate },
    });
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to permanently delete this candidate profile?")) {
      alert(`Candidate profile associated with ID ${candidate.id || id} has been successfully deleted.`);
      navigate("/admin/candidates");
    }
  };

  return (
    <div className="p-6 space-y-6 bg-[#F8FAFC] min-h-screen antialiased font-sans">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 flex items-center justify-center border border-slate-200 bg-white rounded-xl hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
              Edit Candidate
            </h1>
            <p className="text-slate-500 text-sm mt-0.5">
              Update candidate profile and records
            </p>
          </div>
        </div>
      </div>

      {/* Main Core Form */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Name */}
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              Full Name
            </label>
            <div className="relative">
              <User
                size={16}
                className="absolute left-3.5 top-3.5 text-slate-400"
              />
              <input
                type="text"
                name="name"
                value={candidate.name}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 border border-slate-200 text-slate-800 font-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              Email Address
            </label>
            <div className="relative">
              <Mail
                size={16}
                className="absolute left-3.5 top-3.5 text-slate-400"
              />
              <input
                type="email"
                name="email"
                value={candidate.email}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 border border-slate-200 text-slate-800 font-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              Phone Number
            </label>
            <div className="relative">
              <Phone
                size={16}
                className="absolute left-3.5 top-3.5 text-slate-400"
              />
              <input
                type="text"
                name="phone"
                value={candidate.phone}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 border border-slate-200 text-slate-800 font-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>
          </div>

          {/* Role */}
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              Role
            </label>
            <div className="relative">
              <Briefcase
                size={16}
                className="absolute left-3.5 top-3.5 text-slate-400"
              />
              <input
                type="text"
                name="role"
                value={candidate.role}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 border border-slate-200 text-slate-800 font-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>
          </div>

          {/* Assessment */}
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              Assessment
            </label>
            <div className="relative">
              <FileText
                size={16}
                className="absolute left-3.5 top-3.5 text-slate-400"
              />
              <input
                type="text"
                name="assessment"
                value={candidate.assessment}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 border border-slate-200 text-slate-800 font-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              Status
            </label>
            <select
              name="status"
              value={candidate.status}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-slate-200 text-slate-800 font-semibold rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white transition-all cursor-pointer"
            >
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
              <option value="Suspended">Suspended</option>
            </select>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mt-8 pt-4 border-t border-slate-100">
          <button
            onClick={() =>
              navigate(`/admin/candidates/${candidate.id || id}`, {
                state: { candidate },
              })
            }
            className="px-5 py-2.5 border border-slate-200 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 shadow-sm transition-colors"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold shadow-sm transition-colors"
          >
            <Save size={16} />
            Save Changes
          </button>
        </div>
      </div>

      {/* 2. Resume Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h3 className="font-bold text-slate-900 text-lg mb-4 tracking-tight">
          Resume
        </h3>
        <div className="border border-slate-200 rounded-xl p-4 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2.5 text-slate-700 font-medium text-sm">
            <FileText size={16} className="text-slate-400" />
            <span>Priya_Sharma_Resume.pdf</span>
          </div>

          <button 
            onClick={() => alert("Downloading document asset artifact...")}
            className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl shadow-sm transition-colors"
          >
            <Download size={14} />
            Download
          </button>
        </div>
      </div>

      {/* 3. Notes Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h3 className="font-bold text-slate-900 text-lg mb-4 tracking-tight">
          Admin Notes
        </h3>
        <textarea
          rows={5}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add clinical context observations, candidate interview summaries or application logging metrics..."
          className="w-full border border-slate-200 rounded-xl p-4 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 leading-relaxed transition-all resize-none"
        />
      </div>

      {/* 4. Danger Zone */}
      <div className="bg-red-50/50 border border-red-200 rounded-2xl p-6">
        <h3 className="font-bold text-red-800 text-lg mb-2 tracking-tight">
          Danger Zone
        </h3>
        <p className="text-xs text-red-600 font-medium mb-4 leading-normal">
          Permanently remove this candidate profile and all nested historic performance metrics from the internal assessment matrix database. This task is immutable.
        </p>
        <button 
          onClick={handleDelete}
          className="flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl shadow-sm transition-colors"
        >
          <Trash2 size={16} />
          Delete Candidate
        </button>
      </div>
    </div>
  );
};

export default EditCandidate;