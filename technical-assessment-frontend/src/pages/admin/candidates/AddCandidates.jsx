import React, { useState, useCallback, useId } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  Briefcase,
  MapPin,
  Upload,
  Calendar,
  Shield,
  Save,
  Plus,
  Trash2,
} from "lucide-react";

const AddCandidates = () => {
  const navigate = useNavigate();

  // Semantic accessible IDs generated systematically per mount instance
  const fullNameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const roleId = useId();
  const experienceId = useId();
  const locationId = useId();
  const assessmentId = useId();
  const deadlineId = useId();
  const passingScoreId = useId();
  const statusId = useId();
  const usernameId = useId();
  const passwordId = useId();
  const notesId = useId();

  const [resumeFile, setResumeFile] = useState(null);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: "",
    experience: "",
    location: "",
    assessment: "",
    deadline: "",
    passingScore: "70",
    status: "Active",
    username: "",
    password: "",
    notes: "",
  });

  // Performance Optimization: Prevent garbage collection re-allocations on re-renders
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  const handleSubmit = useCallback((e) => {
    if (e) e.preventDefault();
    console.log("Candidate Data:", formData);
    console.log("Resume:", resumeFile);
    alert("Candidate Created Successfully! (Backend integration later)");
  }, [formData, resumeFile]);

  return (
    <main className="min-h-screen bg-slate-50 p-3 sm:p-6 text-slate-900 selection:bg-blue-500 selection:text-white">
      {/* Header Container - Fully responsive wrap configuration for 320px screens */}
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            type="button"
            className="p-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition"
            aria-label="Navigate back to previous page"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>

          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Add Candidate
            </h1>
            <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
              Create and assign a new candidate profile
            </p>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          type="button"
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-sm transition-colors"
        >
          <Plus size={16} aria-hidden="true" />
          <span>Create Candidate</span>
        </button>
      </header>

      {/* Main Structural Grid Splitter */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Primary Data Input Fields Panel */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* Section: Personal Information */}
          <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm">
            <h2 className="text-lg font-bold mb-5 text-slate-800 border-b border-slate-100 pb-2">
              Candidate Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor={fullNameId} className="block text-sm font-medium text-slate-700">
                  Full Name
                </label>
                <div className="relative mt-1.5">
                  <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                  <input
                    id={fullNameId}
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter candidate name"
                    className="w-full pl-11 pr-4 py-2.5 border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-400 text-sm"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor={emailId} className="block text-sm font-medium text-slate-700">
                  Email Address
                </label>
                <div className="relative mt-1.5">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                  <input
                    id={emailId}
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="candidate@email.com"
                    className="w-full pl-11 pr-4 py-2.5 border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-400 text-sm"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor={phoneId} className="block text-sm font-medium text-slate-700">
                  Phone Number
                </label>
                <div className="relative mt-1.5">
                  <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                  <input
                    id={phoneId}
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    className="w-full pl-11 pr-4 py-2.5 border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-400 text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor={roleId} className="block text-sm font-medium text-slate-700">
                  Role / Position
                </label>
                <div className="relative mt-1.5">
                  <Briefcase size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                  <input
                    id={roleId}
                    type="text"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    placeholder="e.g. Frontend Engineer"
                    className="w-full pl-11 pr-4 py-2.5 border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-400 text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor={experienceId} className="block text-sm font-medium text-slate-700">
                  Experience Level
                </label>
                <select
                  id={experienceId}
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className="w-full mt-1.5 px-3.5 py-2.5 border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                >
                  <option value="">Select Level</option>
                  <option value="Fresher">Fresher</option>
                  <option value="1-2 Years">1-2 Years</option>
                  <option value="3-5 Years">3-5 Years</option>
                  <option value="5+ Years">5+ Years</option>
                </select>
              </div>

              <div>
                <label htmlFor={locationId} className="block text-sm font-medium text-slate-700">
                  Location
                </label>
                <div className="relative mt-1.5">
                  <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                  <input
                    id={locationId}
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. San Francisco, CA"
                    className="w-full pl-11 pr-4 py-2.5 border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-400 text-sm"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Section: Assessment Specifications */}
          <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm">
            <h2 className="text-lg font-bold mb-5 text-slate-800 border-b border-slate-100 pb-2">
              Assessment Assignment
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor={assessmentId} className="block text-sm font-medium text-slate-700">
                  Assessment
                </label>
                <select
                  id={assessmentId}
                  name="assessment"
                  value={formData.assessment}
                  onChange={handleChange}
                  className="w-full mt-1.5 px-3.5 py-2.5 border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                >
                  <option value="">Select Assessment</option>
                  <option value="React Assessment">React Assessment</option>
                  <option value="NodeJS Assessment">NodeJS Assessment</option>
                  <option value="UI/UX Assessment">UI/UX Assessment</option>
                  <option value="Python Assessment">Python Assessment</option>
                </select>
              </div>

              <div>
                <label htmlFor={deadlineId} className="block text-sm font-medium text-slate-700">
                  Deadline
                </label>
                <div className="relative mt-1.5">
                  <Calendar size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                  <input
                    id={deadlineId}
                    type="date"
                    name="deadline"
                    value={formData.deadline}
                    onChange={handleChange}
                    className="w-full pl-11 pr-4 py-2.5 border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor={passingScoreId} className="block text-sm font-medium text-slate-700">
                  Passing Score (%)
                </label>
                <input
                  id={passingScoreId}
                  type="number"
                  name="passingScore"
                  min="0"
                  max="100"
                  value={formData.passingScore}
                  onChange={handleChange}
                  className="w-full mt-1.5 px-3.5 py-2.5 border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                />
              </div>

              <div>
                <label htmlFor={statusId} className="block text-sm font-medium text-slate-700">
                  Status
                </label>
                <select
                  id={statusId}
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full mt-1.5 px-3.5 py-2.5 border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                >
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                  <option value="Suspended">Suspended</option>
                </select>
              </div>
            </div>
          </section>

          {/* Section: Resume Attachment Hub */}
          <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm">
            <h2 className="text-lg font-bold mb-5 text-slate-800 border-b border-slate-100 pb-2">
              Resume Upload
            </h2>

            <div className="border-2 border-dashed border-slate-200 hover:border-blue-400 bg-slate-50/50 rounded-2xl p-6 sm:p-10 text-center transition-colors">
              <Upload size={40} className="mx-auto text-slate-400 mb-3" aria-hidden="true" />
              <p className="font-semibold text-slate-700 text-sm sm:text-base">
                Upload Candidate Resume
              </p>
              <p className="text-xs text-slate-400 mt-1">
                PDF, DOC, DOCX up to 10MB
              </p>

              <input
                type="file"
                id="resume-upload"
                accept=".pdf,.doc,.docx"
                className="sr-only"
                onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
              />

              <button
                type="button"
                onClick={() => document.getElementById("resume-upload")?.click()}
                className="mt-4 px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              >
                Choose File
              </button>

              {resumeFile && (
                <div className="mt-5 p-4 bg-emerald-50/60 border border-emerald-100 rounded-xl max-w-sm mx-auto text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fadeIn">
                  <div className="min-w-0 flex-1">
                    <p className="text-emerald-800 font-medium text-sm truncate">
                      ✓ {resumeFile.name}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {(resumeFile.size / 1024).toFixed(2)} KB
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setResumeFile(null)}
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-100 rounded-lg text-xs font-medium transition-colors"
                    aria-label={`Remove assigned file ${resumeFile.name}`}
                  >
                    <Trash2 size={14} aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Supplementary Content & Actions Sidebar */}
        <div className="space-y-6">
          
          {/* Panel: System Credentials */}
          <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm">
            <h2 className="text-lg font-bold mb-5 text-slate-800 border-b border-slate-100 pb-2">
              Account Details
            </h2>

            <div className="space-y-4">
              <div>
                <label htmlFor={usernameId} className="block text-sm font-medium text-slate-700">
                  Username
                </label>
                <input
                  id={usernameId}
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Create username"
                  className="w-full mt-1.5 px-3.5 py-2.5 border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                />
              </div>

              <div>
                <label htmlFor={passwordId} className="block text-sm font-medium text-slate-700">
                  Temporary Password
                </label>
                <input
                  id={passwordId}
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full mt-1.5 px-3.5 py-2.5 border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                />
              </div>
            </div>
          </section>

          {/* Panel: Admin Memorandums */}
          <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm">
            <h2 className="text-lg font-bold mb-4 text-slate-800 border-b border-slate-100 pb-2">
              Admin Notes
            </h2>

            <textarea
              id={notesId}
              rows={5}
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Provide internal candidate notes..."
              className="w-full border border-slate-200 rounded-xl p-3.5 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm resize-none"
            />
          </section>

          {/* Panel: Final Execution Trigger Systems */}
          <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4 text-slate-800">
              <Shield size={18} className="text-slate-400" aria-hidden="true" />
              <h3 className="font-bold">Candidate Actions</h3>
            </div>

            <div className="space-y-3">
              <button 
                type="button"
                className="w-full flex items-center justify-center gap-2 py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 font-medium text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
              >
                <Save size={16} aria-hidden="true" />
                <span>Save Draft</span>
              </button>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
              >
                <Plus size={16} aria-hidden="true" />
                <span>Create Candidate</span>
              </button>
            </div>
          </section>

        </div>
      </form>
    </main>
  );
};

export default AddCandidates;