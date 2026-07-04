import React, { useState, useCallback, useId } from "react";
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

  // Generate unique accessible component prefixes safely across renders
  const formIdPrefix = useId();

  const [candidate, setCandidate] = useState(() => {
    return location.state?.candidate || {
      id: id || "C-082",
      name: "Priya Sharma",
      email: "priya@gmail.com",
      phone: "+91 9876543210",
      role: "Frontend Developer",
      assessment: "Web Development",
      status: "Active",
    };
  });

  const [notes, setNotes] = useState("");

  // Performance: Optimized handler references via useCallback to lower functional allocation spikes
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setCandidate((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  const handleBackNavigation = useCallback(() => {
    navigate(-1);
  }, [navigate]);

  const handleCancelClick = useCallback(() => {
    navigate(`/admin/candidates/${candidate.id || id}`, {
      state: { candidate },
    });
  }, [navigate, candidate, id]);

  const handleSaveSubmit = useCallback((e) => {
    if (e) e.preventDefault();
    alert("Candidate updated successfully!");
    
    navigate(`/admin/candidates/${candidate.id || id}`, {
      state: { candidate },
    });
  }, [navigate, candidate, id]);

  const handleDeleteClick = useCallback(() => {
    if (window.confirm("Are you sure you want to permanently delete this candidate profile?")) {
      alert(`Candidate profile associated with ID ${candidate.id || id} has been successfully deleted.`);
      navigate("/admin/candidates");
    }
  }, [navigate, candidate.id, id]);

  return (
    <main className="p-3 sm:p-6 space-y-4 sm:space-y-6 bg-slate-50 min-h-screen text-slate-700" aria-labelledby="edit-heading">
      {/* Structural Form Layout Header Wrapper */}
      <header className="flex items-center gap-3 border-b border-slate-100 pb-4">
        <button
          onClick={handleBackNavigation}
          className="w-10 h-10 flex items-center justify-center border border-slate-200 bg-white text-slate-600 rounded-xl hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px] min-w-[44px]"
          aria-label="Go back to the previous screen"
        >
          <ArrowLeft size={18} aria-hidden="true" />
        </button>

        <div>
          <h1 id="edit-heading" className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
            Edit Candidate
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
            Update candidate profile and records
          </p>
        </div>
      </header>

      {/* Semantic Entry Form Container */}
      <form onSubmit={handleSaveSubmit} className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6 shadow-sm space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {/* Full Name */}
          <div>
            <label htmlFor={`${formIdPrefix}-name`} className="text-sm font-semibold text-slate-700 mb-1.5 block">
              Full Name
            </label>
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none" aria-hidden="true" />
              <input
                id={`${formIdPrefix}-name`}
                type="text"
                name="name"
                required
                value={candidate.name}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-2.5 sm:py-3 border border-slate-200 text-slate-800 font-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white text-sm sm:text-base transition-all"
              />
            </div>
          </div>

          {/* Email Address */}
          <div>
            <label htmlFor={`${formIdPrefix}-email`} className="text-sm font-semibold text-slate-700 mb-1.5 block">
              Email Address
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none" aria-hidden="true" />
              <input
                id={`${formIdPrefix}-email`}
                type="email"
                name="email"
                required
                value={candidate.email}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-2.5 sm:py-3 border border-slate-200 text-slate-800 font-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white text-sm sm:text-base transition-all"
              />
            </div>
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor={`${formIdPrefix}-phone`} className="text-sm font-semibold text-slate-700 mb-1.5 block">
              Phone Number
            </label>
            <div className="relative">
              <Phone size={16} className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none" aria-hidden="true" />
              <input
                id={`${formIdPrefix}-phone`}
                type="tel"
                name="phone"
                value={candidate.phone}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-2.5 sm:py-3 border border-slate-200 text-slate-800 font-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white text-sm sm:text-base transition-all"
              />
            </div>
          </div>

          {/* Role */}
          <div>
            <label htmlFor={`${formIdPrefix}-role`} className="text-sm font-semibold text-slate-700 mb-1.5 block">
              Role
            </label>
            <div className="relative">
              <Briefcase size={16} className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none" aria-hidden="true" />
              <input
                id={`${formIdPrefix}-role`}
                type="text"
                name="role"
                required
                value={candidate.role}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-2.5 sm:py-3 border border-slate-200 text-slate-800 font-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white text-sm sm:text-base transition-all"
              />
            </div>
          </div>

          {/* Assessment Reference */}
          <div>
            <label htmlFor={`${formIdPrefix}-assessment`} className="text-sm font-semibold text-slate-700 mb-1.5 block">
              Assessment
            </label>
            <div className="relative">
              <FileText size={16} className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none" aria-hidden="true" />
              <input
                id={`${formIdPrefix}-assessment`}
                type="text"
                name="assessment"
                required
                value={candidate.assessment}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-2.5 sm:py-3 border border-slate-200 text-slate-800 font-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white text-sm sm:text-base transition-all"
              />
            </div>
          </div>

          {/* Status Selection Row */}
          <div>
            <label htmlFor={`${formIdPrefix}-status`} className="text-sm font-semibold text-slate-700 mb-1.5 block">
              Status
            </label>
            <select
              id={`${formIdPrefix}-status`}
              name="status"
              value={candidate.status}
              onChange={handleChange}
              className="w-full px-4 py-2.5 sm:py-3 border border-slate-200 text-slate-800 font-semibold rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white text-sm sm:text-base transition-all cursor-pointer min-h-[44px]"
            >
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
              <option value="Suspended">Suspended</option>
            </select>
          </div>
        </div>

        {/* Primary Action Row Block */}
        <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={handleCancelClick}
            className="w-full sm:w-auto order-2 sm:order-1 px-5 py-2.5 border border-slate-200 text-slate-700 bg-white rounded-xl font-semibold hover:bg-slate-50 shadow-sm transition-colors min-h-[44px] text-sm"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="w-full sm:w-auto order-1 sm:order-2 flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold shadow-sm transition-colors min-h-[44px] text-sm"
          >
            <Save size={16} aria-hidden="true" />
            <span>Save Changes</span>
          </button>
        </div>
      </form>

      {/* Resume Section Block */}
      <section className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6 shadow-sm" aria-labelledby="resume-section-heading">
        <h2 id="resume-section-heading" className="font-bold text-slate-900 text-base sm:text-lg mb-4 tracking-tight">
          Resume
        </h2>
        <div className="border border-slate-200 rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/50">
          <div className="flex items-center gap-2.5 text-slate-700 font-medium text-sm min-w-0">
            <FileText size={18} className="text-slate-400 shrink-0" aria-hidden="true" />
            <span className="truncate">Priya_Sharma_Resume.pdf</span>
          </div>

          <button 
            type="button"
            onClick={() => alert("Downloading document asset artifact...")}
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl shadow-sm transition-colors min-h-[44px]"
          >
            <Download size={14} aria-hidden="true" />
            <span>Download</span>
          </button>
        </div>
      </section>

      {/* Observation Notes Block */}
      <section className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6 shadow-sm" aria-labelledby="notes-section-heading">
        <label id="notes-section-heading" htmlFor={`${formIdPrefix}-notes`} className="block font-bold text-slate-900 text-base sm:text-lg mb-4 tracking-tight">
          Admin Notes
        </label>
        <textarea
          id={`${formIdPrefix}-notes`}
          rows={5}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add clinical context observations, candidate interview summaries or application logging metrics..."
          className="w-full border border-slate-200 rounded-xl p-4 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 leading-relaxed transition-all resize-none bg-slate-50/20"
        />
      </section>

      {/* Irreversible Destruction Block */}
      <section className="bg-red-50/60 border border-red-200 rounded-xl p-4 sm:p-6" aria-labelledby="danger-zone-heading">
        <h2 id="danger-zone-heading" className="font-bold text-red-900 text-base sm:text-lg mb-1 tracking-tight">
          Danger Zone
        </h2>
        <p className="text-xs sm:text-sm text-red-700 font-medium mb-4 leading-normal">
          Permanently remove this candidate profile and all nested historic performance metrics from the internal assessment matrix database. This task is immutable.
        </p>
        <button 
          type="button"
          onClick={handleDeleteClick}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl shadow-sm transition-colors min-h-[44px] text-sm"
        >
          <Trash2 size={16} aria-hidden="true" />
          <span>Delete Candidate</span>
        </button>
      </section>
    </main>
  );
};

export default EditCandidate;