import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  X,
  FileText,
  Calendar,
  Clock,
  Award,
  Trash2,
  User,
} from "lucide-react";

const EditAssessment = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [assessment, setAssessment] = useState({
    id: id || "AST-001",
    title: "Frontend Developer Test",
    role: "Frontend Developer",
    category: "Web Development",
    duration: 60,
    passingScore: 70,
    deadline: "2026-07-20",
    status: "Active",
    instructions:
      "Read all questions carefully. Do not switch tabs during the assessment.",
  });

  const [questions, setQuestions] = useState([
    {
      id: "Q-001",
      question: "What is React?",
      type: "MCQ",
      difficulty: "Easy",
      marks: 5,
    },
    {
      id: "Q-002",
      question: "Explain Virtual DOM.",
      type: "Short Answer",
      difficulty: "Medium",
      marks: 10,
    },
    {
      id: "Q-003",
      question: "Build a Todo Application.",
      type: "Coding",
      difficulty: "Hard",
      marks: 15,
    },
  ]);

  // Updated Step 1: Added assignedCandidates state below questions state
  const [assignedCandidates, setAssignedCandidates] = useState([
    {
      id: "CAN-001",
      name: "Priya Sharma",
      role: "Frontend Developer",
      email: "priya@gmail.com",
    },
    {
      id: "CAN-002",
      name: "Rahul Verma",
      role: "Frontend Developer",
      email: "rahul@gmail.com",
    },
  ]);

  const totalMarks = questions.reduce(
    (sum, q) => sum + q.marks,
    0
  );

  const removeQuestion = (questionId) => {
    setQuestions(
      questions.filter(
        (q) => q.id !== questionId
      )
    );
  };

  // Updated Step 2: Added removeCandidate function below removeQuestion
  const removeCandidate = (candidateId) => {
    setAssignedCandidates(
      assignedCandidates.filter(
        (candidate) => candidate.id !== candidateId
      )
    );
  };

  const handleChange = (e) => {
    setAssessment({
      ...assessment,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    console.log("Updated Assessment", {
      assessment,
      questions,
      assignedCandidates,
    });

    alert("Assessment Updated Successfully");

    navigate(
      `/admin/assessments/${assessment.id}`
    );
  };

  return (
    <div className="px-6 pb-6 pt-0 bg-[#F8FAFC] min-h-screen space-y-6">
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
              Edit Assessment
            </h1>

            <p className="text-sm text-slate-500">
              Update assessment details and settings
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-4 py-2.5 border border-slate-200 bg-white rounded-xl"
          >
            <X size={16} />
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl"
          >
            <Save size={16} />
            Save Changes
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Side */}

        <div className="lg:col-span-2 space-y-6">
          {/* Assessment Information */}

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="font-bold text-lg mb-5">
              Assessment Information
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">
                  Assessment ID
                </label>

                <input
                  value={assessment.id}
                  readOnly
                  className="w-full mt-1 px-4 py-3 border rounded-xl bg-slate-100"
                />
              </div>

              <div>
                <label className="text-sm font-medium">
                  Assessment Title
                </label>

                <input
                  name="title"
                  value={assessment.title}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-3 border rounded-xl"
                />
              </div>

              <div>
                <label className="text-sm font-medium">
                  Role
                </label>

                <input
                  name="role"
                  value={assessment.role}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-3 border rounded-xl"
                />
              </div>

              <div>
                <label className="text-sm font-medium">
                  Category
                </label>

                <input
                  name="category"
                  value={assessment.category}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-3 border rounded-xl"
                />
              </div>

              <div>
                <label className="text-sm font-medium">
                  Duration (Minutes)
                </label>

                <input
                  type="number"
                  name="duration"
                  value={assessment.duration}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-3 border rounded-xl"
                />
              </div>

              <div>
                <label className="text-sm font-medium">
                  Passing Score (%)
                </label>

                <input
                  type="number"
                  name="passingScore"
                  value={assessment.passingScore}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-3 border rounded-xl"
                />
              </div>

              <div>
                <label className="text-sm font-medium">
                  Deadline
                </label>

                <input
                  type="date"
                  name="deadline"
                  value={assessment.deadline}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-3 border rounded-xl"
                />
              </div>

              <div>
                <label className="text-sm font-medium">
                  Status
                </label>

                <select
                  name="status"
                  value={assessment.status}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-3 border rounded-xl"
                >
                  <option>Draft</option>
                  <option>Active</option>
                  <option>Completed</option>
                  <option>Archived</option>
                </select>
              </div>
            </div>
          </div>

          {/* Instructions */}

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="font-bold text-lg mb-5">
              Assessment Instructions
            </h2>

            <textarea
              rows={6}
              name="instructions"
              value={assessment.instructions}
              onChange={handleChange}
              className="w-full border rounded-xl p-4 resize-none"
            />
          </div>

          {/* Questions */}

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-lg">
                Selected Questions
              </h2>

              <button
                className="px-4 py-2 bg-blue-600 text-white rounded-xl"
              >
                Add More Questions
              </button>
            </div>

            <div className="space-y-4">
              {questions.map((q) => (
                <div
                  key={q.id}
                  className="border border-slate-200 rounded-xl p-4"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs text-slate-400">
                        {q.id}
                      </p>

                      <h4 className="font-semibold text-slate-900 mt-1">
                        {q.question}
                      </h4>

                      <div className="flex gap-2 mt-3">
                        <span className="px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs">
                          {q.type}
                        </span>

                        <span className="px-2 py-1 bg-amber-50 text-amber-600 rounded text-xs">
                          {q.difficulty}
                        </span>

                        <span className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded text-xs">
                          {q.marks} Marks
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() =>
                        removeQuestion(q.id)
                      }
                      className="text-red-500 hover:text-red-600"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Updated Step 3: Inserted Assigned Candidates card below the Questions card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-lg">
                Assigned Candidates
              </h2>

              <button
                onClick={() => navigate(`/admin/assessments/${assessment.id}/assign`)}
                className="px-4 py-2 bg-green-600 text-white rounded-xl"
              >
                Assign More
              </button>
            </div>

            <div className="space-y-4">
              {assignedCandidates.length === 0 ? (
                <div className="text-center py-6 text-slate-400 text-sm">
                  No candidates assigned to this assessment.
                </div>
              ) : (
                assignedCandidates.map((candidate) => (
                  <div
                    key={candidate.id}
                    className="border border-slate-200 rounded-xl p-4 flex justify-between items-center"
                  >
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

                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          navigate(
                            `/admin/candidates/${candidate.id}`
                          )
                        }
                        className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs"
                      >
                        View
                      </button>

                      <button
                        onClick={() =>
                          removeCandidate(candidate.id)
                        }
                        className="px-3 py-1 bg-red-50 text-red-600 rounded-lg text-xs"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Sidebar */}

        <div className="space-y-6">
          {/* Summary */}

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="font-bold text-lg mb-5">
              Assessment Summary
            </h2>

            <div className="space-y-4">
              <div className="flex justify-between">
                <span>Questions</span>
                <span className="font-semibold">
                  {questions.length}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Total Marks</span>
                <span className="font-semibold">
                  {totalMarks}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Duration</span>
                <span className="font-semibold">
                  {assessment.duration} Min
                </span>
              </div>

              <div className="flex justify-between">
                <span>Passing Score</span>
                <span className="font-semibold">
                  {assessment.passingScore}%
                </span>
              </div>

              {/* Updated Step 4: Inserted Assigned Candidates count inside Summary before Status */}
              <div className="flex justify-between">
                <span>Assigned Candidates</span>
                <span className="font-semibold">
                  {assignedCandidates.length}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Status</span>
                <span className="font-semibold text-blue-600">
                  {assessment.status}
                </span>
              </div>
            </div>
          </div>

          {/* Metadata */}

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="font-bold text-lg mb-5">
              Metadata
            </h2>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <User size={16} />
                <span>Admin User</span>
              </div>

              <div className="flex items-center gap-3">
                <Calendar size={16} />
                <span>20 Jun 2026</span>
              </div>

              <div className="flex items-center gap-3">
                <Clock size={16} />
                <span>03 Jul 2026</span>
              </div>

              <div className="flex items-center gap-3">
                <Award size={16} />
                <span>{assessment.status}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditAssessment;