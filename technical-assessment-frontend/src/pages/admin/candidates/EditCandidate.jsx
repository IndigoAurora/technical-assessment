import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  User,
  Mail,
  Phone,
  Briefcase,
  FileText,
} from "lucide-react";

const EditCandidate = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [candidate, setCandidate] = useState({
    name: "Priya Sharma",
    email: "priya@gmail.com",
    phone: "+91 9876543210",
    role: "Frontend Developer",
    assessment: "Web Development",
    status: "Active",
  });

  const handleChange = (e) => {
    setCandidate({
      ...candidate,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    alert("Candidate updated successfully!");

    // Later:
    // axios.put(`/admin/candidates/${id}`, candidate)

    navigate(`/admin/candidates/${id}`);
  };

  return (
    <div className="p-4 space-y-4 bg-[#F8FAFC] min-h-screen">
      {/* Header */}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 border border-slate-200 bg-white rounded-lg hover:bg-slate-50"
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Edit Candidate
            </h1>

            <p className="text-slate-500 text-sm">
              Update candidate information
            </p>
          </div>
        </div>
      </div>

      {/* Form */}

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Name */}

          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              Full Name
            </label>

            <div className="relative">
              <User
                size={16}
                className="absolute left-3 top-3 text-slate-400"
              />

              <input
                type="text"
                name="name"
                value={candidate.name}
                onChange={handleChange}
                className="w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                className="absolute left-3 top-3 text-slate-400"
              />

              <input
                type="email"
                name="email"
                value={candidate.email}
                onChange={handleChange}
                className="w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                className="absolute left-3 top-3 text-slate-400"
              />

              <input
                type="text"
                name="phone"
                value={candidate.phone}
                onChange={handleChange}
                className="w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                className="absolute left-3 top-3 text-slate-400"
              />

              <input
                type="text"
                name="role"
                value={candidate.role}
                onChange={handleChange}
                className="w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                className="absolute left-3 top-3 text-slate-400"
              />

              <input
                type="text"
                name="assessment"
                value={candidate.assessment}
                onChange={handleChange}
                className="w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              className="w-full px-3 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
              <option value="Suspended">Suspended</option>
            </select>
          </div>
        </div>

        {/* Buttons */}

        <div className="flex justify-end gap-3 mt-8">
          <button
            onClick={() =>
              navigate(`/admin/candidates/${id}`)
            }
            className="px-5 py-2.5 border border-slate-300 rounded-xl font-medium hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium"
          >
            <Save size={16} />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditCandidate;