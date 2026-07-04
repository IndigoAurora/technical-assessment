import React, { useMemo, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Edit2,
  FileText,
  User,
  BarChart3,
  Layers,
  UserCheck,
} from "lucide-react";

const AssessmentDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  // useMemo prevents reference re-creation on parent tree re-renders
  const assessment = useMemo(() => ({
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
  }), [id]);

  const questions = useMemo(() => [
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
  ], []);

  // Stabilize navigation hooks to prevent layout callback thrashes
  const handleBack = useCallback(() => navigate(-1), [navigate]);
  
  const handleAssign = useCallback(() => {
    navigate(`/admin/assessments/${id}/assign`);
  }, [navigate, id]);

  const handleEdit = useCallback(() => {
    navigate(`/admin/assessments/${id}/edit`);
  }, [navigate, id]);

  const averageMarks = useMemo(() => {
    if (!assessment.totalQuestions) return 0;
    return Math.round(assessment.totalMarks / assessment.totalQuestions);
  }, [assessment.totalMarks, assessment.totalQuestions]);

  return (
    <main className="px-4 py-4 md:px-6 md:pb-6 md:pt-0 bg-[#F8FAFC] min-h-screen space-y-5 w-full overflow-x-hidden">
      {/* Header */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-4 sm:border-none sm:pb-0">
        <div className="flex items-center gap-3">
          <button
            onClick={handleBack}
            className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition-colors focus:ring-2 focus:ring-blue-500 focus:outline-none"
            aria-label="Go back to previous screen"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>

          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
              Assessment Details
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              View complete assessment information
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto">
          <button
            onClick={handleAssign}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs sm:text-sm font-semibold transition-colors focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            aria-label={`Assign candidates to assessment ${assessment.id}`}
          >
            <UserCheck size={16} aria-hidden="true" />
            <span className="whitespace-nowrap">Assign Candidate</span>
          </button>

          <button
            onClick={handleEdit}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs sm:text-sm font-semibold transition-colors focus:ring-2 focus:ring-blue-500 focus:outline-none"
            aria-label={`Edit details for assessment ${assessment.id}`}
          >
            <Edit2 size={16} aria-hidden="true" />
            <span className="whitespace-nowrap">Edit Assessment</span>
          </button>
        </div>
      </header>

      {/* Stats Quick Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4" aria-label="Key Assessment Metrics">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm transition-shadow hover:shadow-md">
          <p className="text-[10px] sm:text-xs font-medium uppercase tracking-wider text-slate-500 mb-1 sm:mb-2">
            Assessment ID
          </p>
          <h3 className="text-sm sm:text-base md:text-lg font-bold text-slate-900 truncate">
            {assessment.id}
          </h3>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm transition-shadow hover:shadow-md">
          <p className="text-[10px] sm:text-xs font-medium uppercase tracking-wider text-slate-500 mb-1 sm:mb-2">
            Questions
          </p>
          <h3 className="text-base sm:text-lg font-bold text-blue-600">
            {assessment.totalQuestions}
          </h3>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm transition-shadow hover:shadow-md">
          <p className="text-[10px] sm:text-xs font-medium uppercase tracking-wider text-slate-500 mb-1 sm:mb-2">
            Duration
          </p>
          <h3 className="text-base sm:text-lg font-bold text-amber-600">
            {assessment.duration}
          </h3>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm transition-shadow hover:shadow-md">
          <p className="text-[10px] sm:text-xs font-medium uppercase tracking-wider text-slate-500 mb-1 sm:mb-2">
            Passing Score
          </p>
          <h3 className="text-base sm:text-lg font-bold text-emerald-600">
            {assessment.passingScore}
          </h3>
        </div>
      </section>

      {/* Assessment Information Profile */}
      <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm" aria-labelledby="info-heading">
        <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-2">
            <FileText size={18} className="text-blue-600" aria-hidden="true" />
            <h2 id="info-heading" className="font-bold text-sm sm:text-base text-slate-900">
              Assessment Information
            </h2>
          </div>
        </div>

        <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          <div className="border-b border-slate-100 pb-3 sm:border-none sm:pb-0">
            <p className="text-xs text-slate-500 mb-0.5">Assessment Title</p>
            <p className="text-sm sm:text-base font-semibold text-slate-800">{assessment.title}</p>
          </div>
          <div className="border-b border-slate-100 pb-3 sm:border-none sm:pb-0">
            <p className="text-xs text-slate-500 mb-0.5">Role</p>
            <p className="text-sm sm:text-base font-semibold text-slate-800">{assessment.role}</p>
          </div>
          <div className="border-b border-slate-100 pb-3 sm:border-none sm:pb-0">
            <p className="text-xs text-slate-500 mb-0.5">Category</p>
            <p className="text-sm sm:text-base font-semibold text-slate-800">{assessment.category}</p>
          </div>
          <div className="border-b border-slate-100 pb-3 sm:border-none sm:pb-0">
            <p className="text-xs text-slate-500 mb-1">Status</p>
            <div>
              <span className="inline-flex items-center px-2.5 py-0.5 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                {assessment.status}
              </span>
            </div>
          </div>
          <div className="sm:col-span-2">
            <p className="text-xs text-slate-500 mb-0.5">Deadline</p>
            <p className="text-sm sm:text-base font-semibold text-slate-800">{assessment.deadline}</p>
          </div>
        </div>
      </section>

      {/* Assigned Candidates List Section */}
      <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm" aria-labelledby="candidates-heading">
        <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between">
          <h2 id="candidates-heading" className="font-bold text-sm sm:text-base text-slate-900">
            Assigned Candidates
          </h2>
          <span className="text-xs sm:text-sm font-medium text-slate-500 bg-slate-200/60 px-2 py-0.5 rounded-md">
            4 Candidates
          </span>
        </div>

        <div className="p-4 sm:p-6 space-y-3">
          <div className="border border-slate-200 rounded-xl p-3 sm:p-4 flex items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors">
            <div className="min-w-0 flex-1">
              <h4 className="font-semibold text-sm sm:text-base text-slate-900 truncate">
                Priya Sharma
              </h4>
              <p className="text-xs sm:text-sm text-slate-500 truncate">
                Frontend Developer
              </p>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-[10px] sm:text-xs font-semibold">
                Completed
              </span>
              <span className="font-bold text-sm sm:text-base text-green-600">
                85%
              </span>
            </div>
          </div>

          <div className="border border-slate-200 rounded-xl p-3 sm:p-4 flex items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors">
            <div className="min-w-0 flex-1">
              <h4 className="font-semibold text-sm sm:text-base text-slate-900 truncate">
                Rahul Verma
              </h4>
              <p className="text-xs sm:text-sm text-slate-500 truncate">
                Frontend Developer
              </p>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full text-[10px] sm:text-xs font-semibold">
                Pending
              </span>
              <span className="font-bold text-sm sm:text-base text-slate-400">
                --
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Instructions Pane */}
      <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm" aria-labelledby="instructions-heading">
        <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-slate-100 bg-slate-50/70">
          <h2 id="instructions-heading" className="font-bold text-sm sm:text-base text-slate-900">
            Assessment Instructions
          </h2>
        </div>
        <div className="p-4 sm:p-6">
          <p className="text-xs sm:text-sm md:text-base text-slate-700 leading-relaxed max-w-none">
            {assessment.instructions}
          </p>
        </div>
      </section>

      {/* Selected Questions Cards View */}
      <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm" aria-labelledby="questions-heading">
        <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-2">
            <Layers size={18} className="text-purple-600" aria-hidden="true" />
            <h2 id="questions-heading" className="font-bold text-sm sm:text-base text-slate-900">
              Selected Questions
            </h2>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-3.5">
          {questions.map((q) => (
            <div
              key={q.id}
              className="border border-slate-200 rounded-xl p-4 hover:border-slate-300 transition-colors bg-white shadow-sm"
            >
              <p className="text-[10px] font-mono tracking-wider text-slate-400 mb-1">
                {q.id}
              </p>
              <h4 className="font-semibold text-sm sm:text-base text-slate-800 leading-snug">
                {q.question}
              </h4>
              <div className="flex flex-wrap gap-1.5 mt-3">
                <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded-md text-[11px] font-medium">
                  {q.type}
                </span>
                <span className="px-2 py-0.5 bg-amber-50 text-amber-600 rounded-md text-[11px] font-medium">
                  {q.difficulty}
                </span>
                <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-md text-[11px] font-medium">
                  {q.marks} Marks
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Statistical Grid Overrides */}
      <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm" aria-labelledby="stats-panel-heading">
        <div className="flex items-center gap-2 mb-4 sm:mb-5">
          <BarChart3 size={18} className="text-blue-600" aria-hidden="true" />
          <h2 id="stats-panel-heading" className="font-bold text-sm sm:text-base text-slate-900">
            Assessment Statistics
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-100">
            <p className="text-[11px] sm:text-xs text-slate-500 font-medium">Total Questions</p>
            <h3 className="text-base sm:text-lg md:text-xl font-bold text-slate-800 mt-0.5">
              {assessment.totalQuestions}
            </h3>
          </div>

          <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-100">
            <p className="text-[11px] sm:text-xs text-slate-500 font-medium">Total Marks</p>
            <h3 className="text-base sm:text-lg md:text-xl font-bold text-slate-800 mt-0.5">
              {assessment.totalMarks}
            </h3>
          </div>

          <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-100">
            <p className="text-[11px] sm:text-xs text-slate-500 font-medium">Average Marks</p>
            <h3 className="text-base sm:text-lg md:text-xl font-bold text-slate-800 mt-0.5">
              {averageMarks}
            </h3>
          </div>

          <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-100">
            <p className="text-[11px] sm:text-xs text-slate-500 font-medium">Passing Score</p>
            <h3 className="text-base sm:text-lg md:text-xl font-bold text-slate-800 mt-0.5">
              {assessment.passingScore}
            </h3>
          </div>

          <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-100 col-span-2 sm:col-span-1">
            <p className="text-[11px] sm:text-xs text-slate-500 font-medium">Assigned Candidates</p>
            <h3 className="text-base sm:text-lg md:text-xl font-bold text-slate-800 mt-0.5">
              4
            </h3>
          </div>
        </div>
      </section>

      {/* Metadata Overview Block */}
      <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm" aria-labelledby="metadata-heading">
        <div className="flex items-center gap-2 mb-4 sm:mb-5">
          <User size={18} className="text-indigo-600" aria-hidden="true" />
          <h2 id="metadata-heading" className="font-bold text-sm sm:text-base text-slate-900">
            Metadata
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="border-b border-slate-50 pb-2 lg:border-none lg:pb-0">
            <p className="text-xs text-slate-500">Created By</p>
            <p className="text-sm font-semibold text-slate-800">{assessment.createdBy}</p>
          </div>

          <div className="border-b border-slate-50 pb-2 lg:border-none lg:pb-0">
            <p className="text-xs text-slate-500">Created Date</p>
            <p className="text-sm font-semibold text-slate-800">{assessment.createdAt}</p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Last Updated</p>
            <p className="text-sm font-semibold text-slate-800">{assessment.updatedAt}</p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Status</p>
            <p className="text-sm font-semibold text-green-600">{assessment.status}</p>
          </div>
        </div>
      </section>

      {/* Footer / Secondary Navigation Actions */}
      <footer className="flex flex-row items-center justify-end gap-3 pt-2">
        <button
          onClick={handleBack}
          className="px-4 py-2 sm:px-5 sm:py-2.5 border border-slate-200 bg-white rounded-xl text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors focus:ring-2 focus:ring-slate-400 focus:outline-none"
        >
          Back
        </button>

        <button
          onClick={handleEdit}
          className="px-4 py-2 sm:px-5 sm:py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs sm:text-sm font-semibold transition-colors focus:ring-2 focus:ring-blue-500 focus:outline-none"
        >
          Edit Assessment
        </button>
      </footer>
    </main>
  );
};

export default AssessmentDetails;