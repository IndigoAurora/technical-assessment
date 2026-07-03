import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Search,
  User,
  CheckCircle2,
  Users,
} from "lucide-react";

const AssignCandidates = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [search, setSearch] = useState("");
  const [selectedCandidates, setSelectedCandidates] =
    useState([]);

  const candidates = [
    {
      id: "CAN-001",
      name: "Priya Sharma",
      role: "Frontend Developer",
      email: "priya@gmail.com",
      status: "Active",
    },
    {
      id: "CAN-002",
      name: "Rahul Verma",
      role: "Frontend Developer",
      email: "rahul@gmail.com",
      status: "Active",
    },
    {
      id: "CAN-003",
      name: "Aman Singh",
      role: "React Developer",
      email: "aman@gmail.com",
      status: "Pending",
    },
    {
      id: "CAN-004",
      name: "Neha Kapoor",
      role: "UI/UX Designer",
      email: "neha@gmail.com",
      status: "Active",
    },
    {
      id: "CAN-005",
      name: "Rohan Gupta",
      role: "Frontend Developer",
      email: "rohan@gmail.com",
      status: "Active",
    },
  ];

  const filteredCandidates = candidates.filter(
    (candidate) =>
      candidate.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      candidate.role
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  const toggleCandidate = (candidate) => {
    const exists = selectedCandidates.find(
      (item) => item.id === candidate.id
    );

    if (exists) {
      setSelectedCandidates(
        selectedCandidates.filter(
          (item) => item.id !== candidate.id
        )
      );
    } else {
      setSelectedCandidates([
        ...selectedCandidates,
        candidate,
      ]);
    }
  };

  const handleAssign = () => {
    console.log(
      "Assessment:",
      id,
      "Assigned To:",
      selectedCandidates
    );

    alert(
      `${selectedCandidates.length} candidate(s) assigned successfully`
    );

    // Updated Step 1 code block to pass state data
    navigate(`/admin/assessments/${id}`, {
      state: {
        assignedCandidates: selectedCandidates,
      },
    });
  };

  return (
    <div className="px-6 pb-6 pt-0 bg-[#F8FAFC] min-h-screen space-y-5">
      {/* Header */}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50"
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Assign Candidates
            </h1>

            <p className="text-sm text-slate-500">
              Select candidates for this assessment
            </p>
          </div>
        </div>

        <button
          disabled={
            selectedCandidates.length === 0
          }
          onClick={handleAssign}
          className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold disabled:opacity-50"
        >
          Assign Assessment
        </button>
      </div>

      {/* Stats */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <p className="text-xs text-slate-500 mb-2">
            Assessment ID
          </p>

          <h3 className="text-xl font-bold text-slate-900">
            {id}
          </h3>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <p className="text-xs text-slate-500 mb-2">
            Total Candidates
          </p>

          <h3 className="text-xl font-bold text-blue-600">
            {candidates.length}
          </h3>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <p className="text-xs text-slate-500 mb-2">
            Selected
          </p>

          <h3 className="text-xl font-bold text-emerald-600">
            {selectedCandidates.length}
          </h3>
        </div>
      </div>

      {/* Search */}

      <div className="bg-white border border-slate-200 rounded-2xl p-5">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-3 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search candidates..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl"
          />
        </div>
      </div>

      {/* Candidate List */}

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
          <div className="flex items-center gap-2">
            <Users
              size={18}
              className="text-blue-600"
            />

            <h2 className="font-bold text-slate-900">
              Candidates
            </h2>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {filteredCandidates.map((candidate) => {
            const isSelected =
              selectedCandidates.some(
                (item) =>
                  item.id === candidate.id
              );

            return (
              <div
                key={candidate.id}
                onClick={() =>
                  toggleCandidate(candidate)
                }
                className={`border rounded-xl p-4 cursor-pointer transition-all ${
                  isSelected
                    ? "border-blue-500 bg-blue-50"
                    : "border-slate-200 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        isSelected
                          ? "bg-blue-100 text-blue-600"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      <User size={18} />
                    </div>

                    <div>
                      <h4 className="font-semibold text-slate-900">
                        {candidate.name}
                      </h4>

                      <p className="text-sm text-slate-500">
                        {candidate.role}
                      </p>

                      <p className="text-xs text-slate-400">
                        {candidate.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        candidate.status ===
                        "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {candidate.status}
                    </span>

                    {isSelected && (
                      <CheckCircle2
                        size={22}
                        className="text-blue-600"
                      />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Actions */}

      <div className="flex justify-end gap-3">
        <button
          onClick={() => navigate(-1)}
          className="px-5 py-2.5 border border-slate-200 bg-white rounded-xl font-medium hover:bg-slate-50"
        >
          Cancel
        </button>

        <button
          disabled={
            selectedCandidates.length === 0
          }
          onClick={handleAssign}
          className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold disabled:opacity-50"
        >
          Assign Assessment
        </button>
      </div>
    </div>
  );
};

export default AssignCandidates;