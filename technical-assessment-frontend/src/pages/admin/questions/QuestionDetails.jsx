import React from "react";
import { useNavigate, useParams } from "react-router-dom";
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

  const question = {
    id: id || "Q-001",
    question:
      "Explain the Virtual DOM concept in React and describe its advantages over direct DOM manipulation.",
    assessment: "React Advanced",
    type: "Short Answer",
    difficulty: "Medium",
    marks: 10,
    correctAnswer:
      "Virtual DOM is a lightweight JavaScript representation of the actual DOM. React compares changes using a diffing algorithm and updates only the necessary parts of the real DOM, improving performance and efficiency.",
    createdAt: "23 Jun 2026",
    updatedAt: "01 Jul 2026",
    status: "Active",
  };

  return (
    <div className="px-6 pb-6 pt-0 bg-[#F8FAFC] min-h-screen space-y-5">
      {/* Header */}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/admin/questions")}
            className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50"
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Question Details
            </h1>

            <p className="text-sm text-slate-500">
              View complete question information
            </p>
          </div>
        </div>

        <button
          onClick={() =>
            navigate(`/admin/questions/${id}/edit`)
          }
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold"
        >
          <Edit2 size={16} />
          Edit Question
        </button>
      </div>

      {/* Overview Cards */}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500 mb-2">
            Question ID
          </p>

          <h3 className="text-lg font-bold text-slate-900">
            {question.id}
          </h3>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500 mb-2">
            Question Type
          </p>

          <h3 className="text-lg font-bold text-blue-600">
            {question.type}
          </h3>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500 mb-2">
            Difficulty
          </p>

          <h3 className="text-lg font-bold text-amber-600">
            {question.difficulty}
          </h3>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500 mb-2">
            Marks
          </p>

          <h3 className="text-lg font-bold text-emerald-600">
            {question.marks}
          </h3>
        </div>
      </div>

      {/* Question Information */}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
          <div className="flex items-center gap-2">
            <FileText
              size={18}
              className="text-blue-600"
            />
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

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              {question.assessment}
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500 font-semibold mb-2">
              Question
            </p>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 leading-7 text-slate-800">
              {question.question}
            </div>
          </div>
        </div>
      </div>

      {/* Correct Answer */}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
          <div className="flex items-center gap-2">
            <CheckCircle
              size={18}
              className="text-emerald-600"
            />
            <h2 className="font-bold text-slate-900">
              Correct Answer
            </h2>
          </div>
        </div>

        <div className="p-6">
          <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-5 text-slate-700 leading-7">
            {question.correctAnswer}
          </div>
        </div>
      </div>

      {/* Metadata */}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
          <div className="flex items-center gap-2">
            <Layers
              size={18}
              className="text-purple-600"
            />
            <h2 className="font-bold text-slate-900">
              Metadata
            </h2>
          </div>
        </div>

        <div className="p-6">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-slate-50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Calendar
                  size={15}
                  className="text-slate-500"
                />
                <span className="text-xs text-slate-500">
                  Created
                </span>
              </div>

              <p className="font-semibold">
                {question.createdAt}
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock
                  size={15}
                  className="text-slate-500"
                />
                <span className="text-xs text-slate-500">
                  Updated
                </span>
              </div>

              <p className="font-semibold">
                {question.updatedAt}
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3
                  size={15}
                  className="text-slate-500"
                />
                <span className="text-xs text-slate-500">
                  Difficulty
                </span>
              </div>

              <p className="font-semibold">
                {question.difficulty}
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle
                  size={15}
                  className="text-slate-500"
                />
                <span className="text-xs text-slate-500">
                  Status
                </span>
              </div>

              <p className="font-semibold text-emerald-600">
                {question.status}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}

      <div className="flex justify-end gap-3">
        <button
          onClick={() =>
            navigate("/admin/questions")
          }
          className="px-5 py-2.5 border border-slate-200 bg-white rounded-xl font-medium hover:bg-slate-50"
        >
          Back
        </button>

        <button
          onClick={() =>
            navigate(`/admin/questions/${id}/edit`)
          }
          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold"
        >
          Edit Question
        </button>
      </div>
    </div>
  );
};

export default QuestionDetails;