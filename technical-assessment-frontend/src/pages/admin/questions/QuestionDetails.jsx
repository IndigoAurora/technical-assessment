import React from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  Edit2,
  Calendar,
  FileText,
  Layers,
  BarChart3,
  CheckCircle,
  Clock,
} from "lucide-react";

const QuestionDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();

  // STEP 2 — Standardized localized fallback object keys with usageCount included
  const question = location.state?.question || {
    id: id || "Q-001",
    question:
      "Explain the Virtual DOM concept in React and describe its advantages over direct DOM manipulation.",
    assessment: "React Advanced",
    type: "Short Answer",
    difficulty: "Medium",
    marks: 10,
    usageCount: 2, 
    correctAnswer:
      "Virtual DOM is a lightweight JavaScript representation of the actual DOM. React compares changes using a diffing algorithm and updates only the necessary parts of the real DOM, improving performance and efficiency.",
    explanation:
      "React uses a Virtual DOM to compare changes efficiently before updating the real DOM.",
    usedIn: [
      "React Advanced Assessment",
      "Frontend Developer Test",
    ],
    createdAt: "23 Jun 2026",
    updatedAt: "01 Jul 2026",
    status: "Active",
  };

  return (
    <div className="px-6 pb-6 pt-0 bg-[#F8FAFC] min-h-screen space-y-5 antialiased font-sans">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/admin/questions")}
            className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
              Question Details
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">
              View complete question information
            </p>
          </div>
        </div>

        <button
          onClick={() =>
            navigate(`/admin/questions/${question.id}/edit`, {
              state: { question },
            })
          }
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold shadow-sm transition-colors"
        >
          <Edit2 size={16} />
          Edit Question
        </button>
      </div>

      {/* STEP 1 — Refactored Overview Metric Titles (Type & Usage Count) */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <p className="text-xs text-slate-500 mb-2">
            Question ID
          </p>
          <h3 className="text-lg font-bold text-slate-900">
            {question.id}
          </h3>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <p className="text-xs text-slate-500 mb-2">
            Type
          </p>
          <h3 className="text-lg font-bold text-blue-600">
            {question.type}
          </h3>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <p className="text-xs text-slate-500 mb-2">
            Difficulty
          </p>
          <h3 className="text-lg font-bold text-amber-600">
            {question.difficulty}
          </h3>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <p className="text-xs text-slate-500 mb-2">
            Marks
          </p>
          <h3 className="text-lg font-bold text-emerald-600">
            {question.marks}
          </h3>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <p className="text-xs text-slate-500 mb-2">
            Usage Count
          </p>
          <h3 className="text-lg font-bold text-purple-600">
            {question.usageCount ?? 0}
          </h3>
        </div>
      </div>

      {/* Question Information */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2">
            <FileText size={18} className="text-blue-600" />
            <h2 className="font-bold text-slate-900">
              Question Information
            </h2>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500 font-semibold mb-2">
              Assessment
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 font-medium text-slate-700">
              {question.assessment}
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500 font-semibold mb-2">
              Question
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 leading-7 text-slate-800 font-medium">
              {question.question}
            </div>
          </div>
        </div>
      </div>

      {/* Correct Answer */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2">
            <CheckCircle size={18} className="text-emerald-600" />
            <h2 className="font-bold text-slate-900">
              Check Answer
            </h2>
          </div>
        </div>

        <div className="p-6">
          <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-5 text-slate-700 leading-7 font-medium">
            {question.correctAnswer}
          </div>
        </div>
      </div>

      {/* Explanation Section */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
          <h2 className="font-bold text-slate-900">
            Explanation
          </h2>
        </div>

        <div className="p-6">
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 text-sm leading-6 text-slate-700 font-medium">
            {question.explanation}
          </div>
        </div>
      </div>

      {/* Metadata Panel */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2">
            <Layers size={18} className="text-purple-600" />
            <h2 className="font-bold text-slate-900">
              Metadata
            </h2>
          </div>
        </div>

        <div className="p-6">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <div className="flex items-center gap-2 mb-2">
                <Calendar size={15} className="text-slate-500" />
                <span className="text-xs text-slate-500 font-medium">Created</span>
              </div>
              <p className="font-semibold text-slate-800">{question.createdAt}</p>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <div className="flex items-center gap-2 mb-2">
                <Clock size={15} className="text-slate-500" />
                <span className="text-xs text-slate-500 font-medium">Updated</span>
              </div>
              <p className="font-semibold text-slate-800">{question.updatedAt}</p>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 size={15} className="text-slate-500" />
                <span className="text-xs text-slate-500 font-medium">Difficulty</span>
              </div>
              <p className="font-semibold text-slate-800">{question.difficulty}</p>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle size={15} className="text-slate-500" />
                <span className="text-xs text-slate-500 font-medium">Status</span>
              </div>
              <p className="font-semibold text-emerald-600">{question.status}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Used In Assessments mapped container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b bg-slate-50">
          <h2 className="font-bold text-slate-900">
            Used In Assessments
          </h2>
        </div>

        <div className="p-6 space-y-3">
          {/* STEP 3 — Made list containers clickable for backend scaling */}
          {question.usedIn?.map((assessment) => (
            <div 
              key={assessment}
              onClick={() => alert(`Navigation handler sequence mapped for: ${assessment}`)}
              className="cursor-pointer border border-slate-200 text-sm font-semibold text-slate-700 bg-slate-50/30 rounded-xl p-4 hover:bg-slate-100 hover:text-blue-600 hover:border-slate-300 transition-all duration-150"
            >
              {assessment}
            </div>
          ))}
          {(!question.usedIn || question.usedIn.length === 0) && (
            <p className="text-sm text-slate-500 italic">Not assigned to any assessments yet.</p>
          )}
        </div>
      </div>

      {/* Bottom Actions Trays */}
      <div className="flex justify-end gap-3 pt-2">
        <button
          onClick={() => navigate("/admin/questions")}
          className="px-5 py-2.5 border border-slate-200 bg-white rounded-xl font-semibold text-slate-700 hover:bg-slate-50 shadow-sm transition-colors"
        >
          Back
        </button>

        <button
          onClick={() => {
            if (confirm("Are you sure you want to delete this question?")) {
              alert(`Question ${question.id} has been removed.`);
              navigate("/admin/questions");
            }
          }}
          className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold shadow-sm transition-colors"
        >
          Delete Question
        </button>

        <button
          onClick={() =>
            navigate(`/admin/questions/${question.id}/edit`, {
              state: { question },
            })
          }
          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold shadow-sm transition-colors"
        >
          Edit Question
        </button>
      </div>
    </div>
  );
};

export default QuestionDetails;