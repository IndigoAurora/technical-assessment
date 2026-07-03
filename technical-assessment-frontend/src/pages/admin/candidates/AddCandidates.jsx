import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  Briefcase,
  MapPin,
  FileText,
  Upload,
  Calendar,
  Shield,
  Save,
  Plus,
  Trash2, // Added Trash2 import
} from "lucide-react";

const AddCandidates = () => {
  const navigate = useNavigate();

  // 1. Added State for tracking the uploaded file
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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 3. Updated handleSubmit to capture both the text values and file object
  const handleSubmit = () => {
    console.log("Candidate Data:", formData);
    console.log("Resume:", resumeFile);

    alert(
      "Candidate Created Successfully! (Backend integration later)"
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50"
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Add Candidate
            </h1>
            <p className="text-slate-500 text-sm">
              Create and assign a new candidate
            </p>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium"
        >
          <Plus size={16} />
          Create Candidate
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Side */}
        <div className="xl:col-span-2 space-y-6">
          {/* Personal Information */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold mb-5">
              Candidate Information
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">
                  Full Name
                </label>
                <div className="relative mt-1">
                  <User
                    size={16}
                    className="absolute left-3 top-3 text-slate-400"
                  />
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter candidate name"
                    className="w-full pl-10 pr-3 py-2.5 border rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">
                  Email Address
                </label>
                <div className="relative mt-1">
                  <Mail
                    size={16}
                    className="absolute left-3 top-3 text-slate-400"
                  />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="candidate@email.com"
                    className="w-full pl-10 pr-3 py-2.5 border rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">
                  Phone Number
                </label>
                <div className="relative mt-1">
                  <Phone
                    size={16}
                    className="absolute left-3 top-3 text-slate-400"
                  />
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-10 pr-3 py-2.5 border rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">
                  Role / Position
                </label>
                <div className="relative mt-1">
                  <Briefcase
                    size={16}
                    className="absolute left-3 top-3 text-slate-400"
                  />
                  <input
                    type="text"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="w-full pl-10 pr-3 py-2.5 border rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">
                  Experience Level
                </label>
                <select
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className="w-full mt-1 px-3 py-2.5 border rounded-xl"
                >
                  <option value="">Select</option>
                  <option>Fresher</option>
                  <option>1-2 Years</option>
                  <option>3-5 Years</option>
                  <option>5+ Years</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium">
                  Location
                </label>
                <div className="relative mt-1">
                  <MapPin
                    size={16}
                    className="absolute left-3 top-3 text-slate-400"
                  />
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full pl-10 pr-3 py-2.5 border rounded-xl"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Assessment Section */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold mb-5">
              Assessment Assignment
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">
                  Assessment
                </label>
                <select
                  name="assessment"
                  value={formData.assessment}
                  onChange={handleChange}
                  className="w-full mt-1 px-3 py-2.5 border rounded-xl"
                >
                  <option value="">
                    Select Assessment
                  </option>
                  <option>React Assessment</option>
                  <option>NodeJS Assessment</option>
                  <option>UI/UX Assessment</option>
                  <option>Python Assessment</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium">
                  Deadline
                </label>
                <div className="relative mt-1">
                  <Calendar
                    size={16}
                    className="absolute left-3 top-3 text-slate-400"
                  />
                  <input
                    type="date"
                    name="deadline"
                    value={formData.deadline}
                    onChange={handleChange}
                    className="w-full pl-10 pr-3 py-2.5 border rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">
                  Passing Score
                </label>
                <input
                  type="number"
                  name="passingScore"
                  value={formData.passingScore}
                  onChange={handleChange}
                  className="w-full mt-1 px-3 py-2.5 border rounded-xl"
                />
              </div>

              <div>
                <label className="text-sm font-medium">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full mt-1 px-3 py-2.5 border rounded-xl"
                >
                  <option>Active</option>
                  <option>Pending</option>
                  <option>Suspended</option>
                </select>
              </div>
            </div>
          </div>

          {/* Resume Upload Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold mb-5">
              Resume Upload
            </h2>

            <div className="border-2 border-dashed border-slate-300 rounded-2xl p-10 text-center">
              <Upload
                size={40}
                className="mx-auto text-slate-400 mb-3"
              />

              <p className="font-medium text-slate-700">
                Upload Candidate Resume
              </p>

              <p className="text-sm text-slate-500 mt-1">
                PDF, DOC, DOCX up to 10MB
              </p>

              <input
                type="file"
                id="resume-upload"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={(e) => {
                  console.log("Selected File:", e.target.files?.[0]);
                  setResumeFile(e.target.files?.[0] || null);
                }}
              />

              <button
                type="button"
                onClick={() =>
                  document.getElementById("resume-upload")?.click()
                }
                className="mt-4 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-sm cursor-pointer font-medium text-slate-700 transition"
              >
                Choose File
              </button>

              {/* Enhanced Preview Block */}
              {resumeFile && (
                <div className="mt-4 block p-3 bg-emerald-50 border border-emerald-100 rounded-xl inline-block max-w-sm mx-auto text-left">
                  <p className="text-emerald-700 font-semibold text-sm truncate">
                    ✓ {resumeFile.name}
                  </p>

                  <p className="text-xs text-slate-500 mt-1">
                    {(resumeFile.size / 1024).toFixed(2)} KB
                  </p>

                  <button
                    type="button"
                    onClick={() => setResumeFile(null)}
                    className="mt-3 flex items-center gap-2 px-3 py-1.5 bg-red-50 text-red-600 border border-red-200 rounded-lg text-xs font-medium hover:bg-red-100 transition"
                  >
                    <Trash2 size={14} />
                    Remove File
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold mb-5">
              Account Details
            </h2>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">
                  Username
                </label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full mt-1 px-3 py-2.5 border rounded-xl"
                />
              </div>

              <div>
                <label className="text-sm font-medium">
                  Temporary Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full mt-1 px-3 py-2.5 border rounded-xl"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold mb-4">
              Admin Notes
            </h2>

            <textarea
              rows={6}
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Additional notes..."
              className="w-full border rounded-xl p-3 resize-none focus:outline-none focus:border-slate-300"
            />
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Shield size={18} className="text-slate-500" />
              <h3 className="font-bold text-slate-800">
                Candidate Actions
              </h3>
            </div>

            <div className="space-y-3">
              <button className="w-full flex items-center justify-center gap-2 py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 font-medium text-slate-700 transition">
                <Save size={16} />
                Save Draft
              </button>

              <button
                onClick={handleSubmit}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition"
              >
                <Plus size={16} />
                Create Candidate
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddCandidates;