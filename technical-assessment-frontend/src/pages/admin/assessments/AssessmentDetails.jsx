import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Edit2,
  FileText,
  Clock,
  Award,
  CheckCircle,
  Calendar,
  User,
  BarChart3,
  Layers,
} from "lucide-react";

const AssessmentDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const assessment = {
    id: id || "AST-001",
    title: "Frontend Developer Test",
    role: "Frontend Developer",
    category: "Web Development",
    duration: "60 Minutes",
    passingScore: "70%",
    status: "Active",
    totalQuestions: 25,
    totalMarks: 100,
    createdBy: "Admin",
    createdAt: "20 Jun 2026",
    updatedAt: "03 Jul 2026",
    deadline: "20 Jul 2026",
    instructions:
      "Read all questions carefully. Do not switch tabs during the assessment. Ensure a stable internet connection before starting.",
  };

  const questions = [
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
  ];

  return (
    <div className="px-6 pb-6 pt-0 bg-[#F8FAFC] min-h-screen space-y-5">
      {/* Header */}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/admin/assessments")}
            className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50"
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Assessment Details
            </h1>

            <p className="text-sm text-slate-500">
              View complete assessment information
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() =>
              navigate(`/admin/assessments/${id}/assign`)
            }
            className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold"
          >
            Assign Candidate
          </button>

          <button
            onClick={() =>
              navigate(`/admin/assessments/${id}/edit`)
            }
            className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold"
          >
            <Edit2 size={16} />
            Edit Assessment
          </button>
        </div>
      </div>

      {/* Stats */}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500 mb-2">
            Assessment ID
          </p>

          <h3 className="text-lg font-bold text-slate-900">
            {assessment.id}
          </h3>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500 mb-2">
            Questions
          </p>

          <h3 className="text-lg font-bold text-blue-600">
            {assessment.totalQuestions}
          </h3>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500 mb-2">
            Duration
          </p>

          <h3 className="text-lg font-bold text-amber-600">
            {assessment.duration}
          </h3>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500 mb-2">
            Passing Score
          </p>

          <h3 className="text-lg font-bold text-emerald-600">
            {assessment.passingScore}
          </h3>
        </div>
      </div>

      {/* Assessment Information */}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
          <div className="flex items-center gap-2">
            <FileText
              size={18}
              className="text-blue-600"
            />

            <h2 className="font-bold text-slate-900">
              Assessment Information
            </h2>
          </div>
        </div>

        <div className="p-6 grid md:grid-cols-2 gap-5">
          <div>
            <p className="text-xs text-slate-500 mb-1">
              Assessment Title
            </p>

            <p className="font-semibold">
              {assessment.title}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500 mb-1">
              Role
            </p>

            <p className="font-semibold">
              {assessment.role}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500 mb-1">
              Category
            </p>

            <p className="font-semibold">
              {assessment.category}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500 mb-1">
              Status
            </p>

            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
              {assessment.status}
            </span>
          </div>

          <div>
            <p className="text-xs text-slate-500 mb-1">
              Deadline
            </p>

            <p className="font-semibold">
              {assessment.deadline}
            </p>
          </div>
        </div>
      </div>

      {/* Assigned Candidates */}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
          <h2 className="font-bold text-slate-900">
            Assigned Candidates
          </h2>

          <span className="text-sm text-slate-500">
            4 Candidates
          </span>
        </div>

        <div className="p-6 space-y-4">
          <div className="border border-slate-200 rounded-xl p-4 flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-slate-900">
                Priya Sharma
              </h4>

              <p className="text-sm text-slate-500">
                Frontend Developer
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                Completed
              </span>

              <span className="font-bold text-green-600">
                85%
              </span>
            </div>
          </div>

          <div className="border border-slate-200 rounded-xl p-4 flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-slate-900">
                Rahul Verma
              </h4>

              <p className="text-sm text-slate-500">
                Frontend Developer
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold">
                Pending
              </span>

              <span className="font-bold text-slate-400">
                --
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Instructions */}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
          <h2 className="font-bold text-slate-900">
            Assessment Instructions
          </h2>
        </div>

        <div className="p-6">
          <p className="text-slate-700 leading-7">
            {assessment.instructions}
          </p>
        </div>
      </div>

      {/* Questions */}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
          <div className="flex items-center gap-2">
            <Layers
              size={18}
              className="text-purple-600"
            />

            <h2 className="font-bold text-slate-900">
              Selected Questions
            </h2>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {questions.map((q) => (
            <div
              key={q.id}
              className="border border-slate-200 rounded-xl p-4"
            >
              <p className="text-xs text-slate-400 mb-2">
                {q.id}
              </p>

              <h4 className="font-semibold text-slate-800">
                {q.question}
              </h4>

              <div className="flex flex-wrap gap-2 mt-3">
                <span className="px-2 py-1 bg-blue-50 text-blue-600 rounded-md text-xs">
                  {q.type}
                </span>

                <span className="px-2 py-1 bg-amber-50 text-amber-600 rounded-md text-xs">
                  {q.difficulty}
                </span>

                <span className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded-md text-xs">
                  {q.marks} Marks
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Statistics */}

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex items-center gap-2 mb-5">
          <BarChart3
            size={18}
            className="text-blue-600"
          />

          <h2 className="font-bold text-slate-900">
            Assessment Statistics
          </h2>
        </div>

        {/* Adjusted column count from md:grid-cols-4 to md:grid-cols-5 to accommodate the new card cleanly */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="bg-slate-50 rounded-xl p-4">
            <p className="text-xs text-slate-500">
              Total Questions
            </p>

            <h3 className="text-xl font-bold">
              {assessment.totalQuestions}
            </h3>
          </div>

          <div className="bg-slate-50 rounded-xl p-4">
            <p className="text-xs text-slate-500">
              Total Marks
            </p>

            <h3 className="text-xl font-bold">
              {assessment.totalMarks}
            </h3>
          </div>

          <div className="bg-slate-50 rounded-xl p-4">
            <p className="text-xs text-slate-500">
              Average Marks
            </p>

            <h3 className="text-xl font-bold">
              {Math.round(
                assessment.totalMarks /
                  assessment.totalQuestions
              )}
            </h3>
          </div>

          <div className="bg-slate-50 rounded-xl p-4">
            <p className="text-xs text-slate-500">
              Passing Score
            </p>

            <h3 className="text-xl font-bold">
              {assessment.passingScore}
            </h3>
          </div>

          <div className="bg-slate-50 rounded-xl p-4">
            <p className="text-xs text-slate-500">
              Assigned Candidates
            </p>

            <h3 className="text-xl font-bold">
              4
            </h3>
          </div>
        </div>
      </div>

      {/* Metadata */}

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex items-center gap-2 mb-5">
          <User
            size={18}
            className="text-indigo-600"
          />

          <h2 className="font-bold text-slate-900">
            Metadata
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-4">
          <div>
            <p className="text-xs text-slate-500">
              Created By
            </p>

            <p className="font-semibold">
              {assessment.createdBy}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">
              Created Date
            </p>

            <p className="font-semibold">
              {assessment.createdAt}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">
              Last Updated
            </p>

            <p className="font-semibold">
              {assessment.updatedAt}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">
              Status
            </p>

            <p className="font-semibold text-green-600">
              {assessment.status}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Buttons */}

      <div className="flex justify-end gap-3">
        <button
          onClick={() =>
            navigate("/admin/assessments")
          }
          className="px-5 py-2.5 border border-slate-200 bg-white rounded-xl font-medium hover:bg-slate-50"
        >
          Back
        </button>

        <button
          onClick={() =>
            navigate(`/admin/assessments/${id}/edit`)
          }
          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold"
        >
          Edit Assessment
        </button>
      </div>
    </div>
  );
};

export default AssessmentDetails;