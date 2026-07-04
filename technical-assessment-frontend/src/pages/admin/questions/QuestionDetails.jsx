import React, { useMemo } from "react";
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
  Trash2,
} from "lucide-react";

const QuestionDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();

  // Memoizing the static default fallback to guarantee stable object identity across render ticks
  const defaultQuestion = useMemo(() => ({
    id: "Q-001",
    question: "Explain the Virtual DOM concept in React and describe its advantages over direct DOM manipulation.",
    assessment: "React Advanced",
    type: "Short Answer",
    difficulty: "Medium",
    marks: 10,
    usageCount: 2,
    correctAnswer: "Virtual DOM is a lightweight JavaScript representation of the actual DOM. React compares changes using a diffing algorithm and updates only the necessary parts of the real DOM, improving performance and efficiency.",
    explanation: "React uses a Virtual DOM to compare changes efficiently before updating the real DOM.",
    usedIn: ["React Advanced Assessment", "Frontend Developer Test"],
    createdAt: "23 Jun 2026",
    updatedAt: "01 Jul 2026",
    status: "Active",
  }), []);

  // Safe runtime merge of passed dynamic location history parameters or standard fallback
  const question = useMemo(() => {
    const rawQuestion = location.state?.question;
    if (!rawQuestion) {
      return { ...defaultQuestion, id: id || defaultQuestion.id };
    }
    return rawQuestion;
  }, [location.state?.question, id, defaultQuestion]);

  return (
    <main className="px-4 py-4 sm:px-6 sm:pb-6 sm:pt-2 bg-[#F8FAFC] min-h-screen space-y-6 antialiased font-sans max-w-7xl mx-auto">
      {/* Header Landmark Row */}
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 pb-4 sm:border-0 sm:pb-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/admin/questions")}
            aria-label="Go back to questions list"
            className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors active:bg-slate-100 min-w-[40px]"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>

          <div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
              Question Details
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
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
          aria-label={`Edit question ${question.id}`}
          className="flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors active:bg-blue-800 text-sm"
        >
          <Edit2 size={16} aria-hidden="true" />
          <span>Edit Question</span>
        </button>
      </header>

      {/* Metrics Row - Fluid CSS Grid breakout handling form-factors down to 320px */}
      <section aria-label="Question Overview Metrics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm transition-all">
          <p className="text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">Question ID</p>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 truncate">{question.id}</h3>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm transition-all">
          <p className="text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">Type</p>
          <h3 className="text-base sm:text-lg font-bold text-blue-600 truncate">{question.type}</h3>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm transition-all">
          <p className="text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">Difficulty</p>
          <h3 className="text-base sm:text-lg font-bold text-amber-600 truncate">{question.difficulty}</h3>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm transition-all">
          <p className="text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">Marks</p>
          <h3 className="text-base sm:text-lg font-bold text-emerald-600 truncate">{question.marks}</h3>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm transition-all">
          <p className="text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">Usage Count</p>
          <h3 className="text-base sm:text-lg font-bold text-purple-600 truncate">{question.usageCount ?? 0}</h3>
        </div>
      </section>

      {/* Main Core Structural Layout */}
      <div className="space-y-6">
        {/* Question Information */}
        <article className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-slate-100 bg-slate-50/50">
            <div className="flex items-center gap-2">
              <FileText size={18} className="text-blue-600" aria-hidden="true" />
              <h2 className="font-bold text-slate-900 text-sm sm:text-base">Question Information</h2>
            </div>
          </div>

          <div className="p-4 sm:p-6 space-y-5">
            <div>
              <h4 className="text-xs uppercase tracking-wide text-slate-500 font-semibold mb-2">Assessment</h4>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 sm:p-4 text-sm font-medium text-slate-700 break-words">
                {question.assessment}
              </div>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-wide text-slate-500 font-semibold mb-2">Question Text</h4>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 sm:p-4 text-sm sm:text-base leading-relaxed text-slate-800 font-medium break-words">
                {question.question}
              </div>
            </div>
          </div>
        </article>

        {/* Correct Answer Box */}
        <article className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-slate-100 bg-slate-50/50">
            <div className="flex items-center gap-2">
              <CheckCircle size={18} className="text-emerald-600" aria-hidden="true" />
              <h2 className="font-bold text-slate-900 text-sm sm:text-base">Correct Answer</h2>
            </div>
          </div>
          <div className="p-4 sm:p-6">
            <div className="bg-emerald-50/60 border border-emerald-100 rounded-xl p-4 sm:p-5 text-sm sm:text-base leading-relaxed text-slate-800 font-medium break-words">
              {question.correctAnswer}
            </div>
          </div>
        </article>

        {/* Explanation Section */}
        <article className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-slate-100 bg-slate-50">
            <h2 className="font-bold text-slate-900 text-sm sm:text-base">Explanation</h2>
          </div>
          <div className="p-4 sm:p-6">
            <div className="bg-blue-50/60 border border-blue-100 rounded-xl p-4 sm:p-5 text-sm leading-relaxed text-slate-700 font-medium break-words">
              {question.explanation}
            </div>
          </div>
        </article>

        {/* Metadata Panel */}
        <section aria-label="System Metadata" className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-slate-100 bg-slate-50/50">
            <div className="flex items-center gap-2">
              <Layers size={18} className="text-purple-600" aria-hidden="true" />
              <h2 className="font-bold text-slate-900 text-sm sm:text-base">Metadata Definitions</h2>
            </div>
          </div>

          <div className="p-4 sm:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div className="bg-slate-50 rounded-xl p-3 sm:p-4 border border-slate-100">
                <div className="flex items-center gap-2 mb-1.5">
                  <Calendar size={14} className="text-slate-400" aria-hidden="true" />
                  <span className="text-xs text-slate-500 font-medium">Created</span>
                </div>
                <p className="text-sm font-semibold text-slate-800">{question.createdAt}</p>
              </div>

              <div className="bg-slate-50 rounded-xl p-3 sm:p-4 border border-slate-100">
                <div className="flex items-center gap-2 mb-1.5">
                  <Clock size={14} className="text-slate-400" aria-hidden="true" />
                  <span className="text-xs text-slate-500 font-medium">Updated</span>
                </div>
                <p className="text-sm font-semibold text-slate-800">{question.updatedAt}</p>
              </div>

              <div className="bg-slate-50 rounded-xl p-3 sm:p-4 border border-slate-100">
                <div className="flex items-center gap-2 mb-1.5">
                  <BarChart3 size={14} className="text-slate-400" aria-hidden="true" />
                  <span className="text-xs text-slate-500 font-medium">Difficulty Level</span>
                </div>
                <p className="text-sm font-semibold text-slate-800">{question.difficulty}</p>
              </div>

              <div className="bg-slate-50 rounded-xl p-3 sm:p-4 border border-slate-100">
                <div className="flex items-center gap-2 mb-1.5">
                  <CheckCircle size={14} className="text-slate-400" aria-hidden="true" />
                  <span className="text-xs text-slate-500 font-medium">Lifecycle Status</span>
                </div>
                <p className="text-sm font-semibold text-emerald-600">{question.status}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Used In Assessments Context Lists */}
        <section aria-label="Assigned Assessment Contexts" className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-slate-100 bg-slate-50">
            <h2 className="font-bold text-slate-900 text-sm sm:text-base">Used In Assessments</h2>
          </div>

          <div className="p-4 sm:p-6 space-y-3">
            {question.usedIn?.map((assessment) => (
              <button 
                key={assessment}
                onClick={() => alert(`Navigation handler sequence mapped for: ${assessment}`)}
                aria-label={`View context for ${assessment}`}
                className="w-full text-left border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 bg-slate-50/30 rounded-xl p-3 sm:p-4 hover:bg-slate-100 hover:text-blue-600 hover:border-slate-300 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 block break-words"
              >
                {assessment}
              </button>
            ))}
            {(!question.usedIn || question.usedIn.length === 0) && (
              <p className="text-sm text-slate-500 italic py-2">Not assigned to any assessments yet.</p>
            )}
          </div>
        </section>
      </div>

      {/* Bottom Action Trays - Mobile friendly stack to side-by-side array */}
      <footer className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4 border-t border-slate-100">
        <button
          onClick={() => navigate("/admin/questions")}
          className="w-full sm:w-auto text-center px-5 py-2.5 border border-slate-200 bg-white rounded-xl font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 shadow-sm transition-colors text-sm"
        >
          Back
        </button>

        <button
          onClick={() => {
            if (window.confirm("Are you sure you want to delete this question?")) {
              alert(`Question ${question.id} has been removed.`);
              navigate("/admin/questions");
            }
          }}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 shadow-sm transition-colors text-sm"
        >
          <Trash2 size={15} aria-hidden="true" />
          <span>Delete Question</span>
        </button>

        <button
          onClick={() =>
            navigate(`/admin/questions/${question.id}/edit`, {
              state: { question },
            })
          }
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-sm transition-colors text-sm"
        >
          <Edit2 size={15} aria-hidden="true" />
          <span>Edit Question</span>
        </button>
      </footer>
    </main>
  );
};

export default QuestionDetails;