import React, { useState, useId } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  Plus,
  Clock,
  FileText,
  Award,
  Calendar,
} from "lucide-react";

const generateAssessmentId = () => {
  return `AST-${String(Math.floor(Math.random() * 9999)).padStart(4, "0")}`;
};

const AddAssessment = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Unique accessible IDs generation
  const idPrefix = useId();
  const titleId = `${idPrefix}-title`;
  const roleId = `${idPrefix}-role`;
  const categoryId = `${idPrefix}-category`;
  const statusId = `${idPrefix}-status`;
  const durationId = `${idPrefix}-duration`;
  const scoreId = `${idPrefix}-score`;
  const deadlineId = `${idPrefix}-deadline`;
  const descId = `${idPrefix}-desc`;
  const instId = `${idPrefix}-inst`;

  const selectedQuestions = location.state?.selectedQuestions || [];

  const [assessment, setAssessment] = useState({
    assessmentId: generateAssessmentId(),
    title: "",
    role: "",
    category: "",
    duration: 60,
    passingScore: 70,
    description: "",
    instructions: "",
    deadline: "",
    status: "Draft",
  });

  const totalMarks = selectedQuestions.reduce((sum, q) => sum + q.marks, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!assessment.title || selectedQuestions.length === 0) return;
    
    console.log("Assessment Created", {
      ...assessment,
      questions: selectedQuestions.map(q => q.id),
      totalMarks,
    });
    navigate("/admin/assessments");
  };

  const isCreateDisabled = !assessment.title || selectedQuestions.length === 0;

  return (
    <div className="p-4 md:p-6 bg-[#F8FAFC] min-h-screen w-full overflow-x-hidden font-sans antialiased text-slate-900">
      {/* Top Header Section */}
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            aria-label="Go back to previous page"
            className="p-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors focus:ring-2 focus:ring-blue-500 focus:outline-none min-w-[40px] min-h-[40px] flex items-center justify-center"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>

          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
              Create Assessment
            </h1>
            <p className="text-slate-500 text-sm mt-0.5">
              Create a new assessment using selected questions
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
          <button 
            type="button"
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 text-sm font-medium text-slate-700 transition-colors focus:ring-2 focus:ring-blue-500 focus:outline-none min-h-[44px]"
          >
            <Save size={16} aria-hidden="true" />
            <span>Save Draft</span>
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={isCreateDisabled}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium rounded-xl transition-colors focus:ring-2 focus:ring-blue-500 focus:outline-none min-h-[44px]"
          >
            <Plus size={16} aria-hidden="true" />
            <span>Create Assessment</span>
          </button>
        </div>
      </header>

      {/* Primary Layout Engine */}
      <form onSubmit={handleSubmit} className="grid xl:grid-cols-3 gap-6 items-start">
        {/* Left Interactive Configuration Block */}
        <div className="xl:col-span-2 space-y-6 max-w-full">
          
          {/* Assessment Information Form */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 md:p-6 shadow-sm">
            <h2 className="font-bold text-lg mb-5 text-slate-800">
              Assessment Information
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Assessment ID
                </label>
                <input
                  type="text"
                  value={assessment.assessmentId}
                  readOnly
                  disabled
                  aria-disabled="true"
                  className="w-full border rounded-xl px-4 py-3 bg-slate-50 text-slate-500 font-mono focus:outline-none cursor-not-allowed border-slate-200 text-sm"
                />
              </div>

              <div>
                <label htmlFor={titleId} className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Assessment Title <span className="text-red-500">*</span>
                </label>
                <input
                  id={titleId}
                  type="text"
                  required
                  placeholder="e.g. Frontend Engineering Lead"
                  value={assessment.title}
                  onChange={(e) => setAssessment({ ...assessment, title: e.target.value })}
                  className="w-full border rounded-xl px-4 py-3 border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-slate-50/50"
                />
              </div>

              <div>
                <label htmlFor={roleId} className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Role
                </label>
                <input
                  id={roleId}
                  type="text"
                  placeholder="e.g. Fullstack Developer"
                  value={assessment.role}
                  onChange={(e) => setAssessment({ ...assessment, role: e.target.value })}
                  className="w-full border rounded-xl px-4 py-3 border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-slate-50/50"
                />
              </div>

              <div>
                <label htmlFor={categoryId} className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Category
                </label>
                <input
                  id={categoryId}
                  type="text"
                  placeholder="e.g. Engineering"
                  value={assessment.category}
                  onChange={(e) => setAssessment({ ...assessment, category: e.target.value })}
                  className="w-full border rounded-xl px-4 py-3 border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-slate-50/50"
                />
              </div>

              <div>
                <label htmlFor={statusId} className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Status
                </label>
                <select
                  id={statusId}
                  value={assessment.status}
                  onChange={(e) => setAssessment({ ...assessment, status: e.target.value })}
                  className="w-full border rounded-xl px-4 py-3 border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-slate-50/50"
                >
                  <option value="Draft">Draft</option>
                  <option value="Ongoing">Ongoing</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div>
                <label htmlFor={durationId} className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Duration (Minutes)
                </label>
                <input
                  id={durationId}
                  type="number"
                  min="1"
                  placeholder="60"
                  value={assessment.duration}
                  onChange={(e) => setAssessment({ ...assessment, duration: parseInt(e.target.value) || 0 })}
                  className="w-full border rounded-xl px-4 py-3 border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-slate-50/50"
                />
              </div>

              <div>
                <label htmlFor={scoreId} className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Passing Score (%)
                </label>
                <input
                  id={scoreId}
                  type="number"
                  min="1"
                  max="100"
                  placeholder="70"
                  value={assessment.passingScore}
                  onChange={(e) => setAssessment({ ...assessment, passingScore: parseInt(e.target.value) || 0 })}
                  className="w-full border rounded-xl px-4 py-3 border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-slate-50/50"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor={deadlineId} className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Submission Deadline
                </label>
                <input
                  id={deadlineId}
                  type="date"
                  value={assessment.deadline}
                  onChange={(e) => setAssessment({ ...assessment, deadline: e.target.value })}
                  className="border rounded-xl px-4 py-3 border-slate-200 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full text-sm bg-slate-50/50"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor={descId} className="block text-sm font-semibold text-slate-700 mb-1.5">
                Assessment Description
              </label>
              <textarea
                id={descId}
                rows="4"
                placeholder="Provide a summary clear view of the test expectations..."
                value={assessment.description}
                onChange={(e) => setAssessment({ ...assessment, description: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-slate-50/50"
              />
            </div>

            <div className="mt-4">
              <label htmlFor={instId} className="block text-sm font-semibold text-slate-700 mb-1.5">
                Assessment Instructions
              </label>
              <textarea
                id={instId}
                rows="5"
                placeholder="Explicit step-by-step instructions for candidate submissions..."
                value={assessment.instructions}
                onChange={(e) => setAssessment({ ...assessment, instructions: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-slate-50/50"
              />
            </div>
          </div>

          {/* Selected Questions Container Review */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 md:p-6 shadow-sm">
            <h2 className="font-bold text-lg mb-4 text-slate-800">
              Selected Questions Review
            </h2>

            {selectedQuestions.length === 0 ? (
              <p className="text-slate-500 text-sm italic py-4">
                No questions received. Select questions on the previous view to seed this list.
              </p>
            ) : (
              <div className="space-y-3">
                {selectedQuestions.map((q) => (
                  <div
                    key={q.id}
                    className="border border-slate-100 bg-slate-50/70 rounded-xl p-4 transition-all hover:border-slate-200"
                  >
                    <p className="text-xs text-slate-400 font-mono mb-1">
                      {q.id}
                    </p>

                    <h3 className="font-medium text-slate-800 text-sm md:text-base">
                      {q.question}
                    </h3>

                    <div className="flex flex-wrap gap-2 mt-2.5">
                      <span className="text-xs font-medium bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md">
                        {q.type}
                      </span>
                      <span className="text-xs font-medium bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md">
                        {q.difficulty}
                      </span>
                      <span className="text-xs bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-md font-semibold">
                        {q.marks} Marks
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar Status Deck */}
        <div className="space-y-6 w-full">
          {/* Assessment Preview Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 md:p-6 shadow-sm">
            <h2 className="font-bold mb-5 text-slate-800 text-base tracking-tight">
              Assessment Preview
            </h2>

            <div className="space-y-4">
              <div className="pb-3 border-b border-slate-100 flex justify-between items-center gap-2">
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">ID</p>
                  <span className="font-bold text-blue-600 tracking-wide font-mono text-sm">
                    {assessment.assessmentId}
                  </span>
                </div>

                <div className="text-right">
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wide mb-1">Status</p>
                  <span className="inline-block px-2.5 py-1 bg-blue-50 text-blue-700 rounded-md text-xs font-bold uppercase tracking-wide">
                    {assessment.status}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                  <FileText className="text-blue-600" size={20} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">Assessment Title</p>
                  <h3 className="font-semibold text-sm text-slate-800 truncate">
                    {assessment.title || "Untitled Assessment"}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                  <Clock className="text-orange-600" size={20} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">Duration</p>
                  <h3 className="font-semibold text-sm text-slate-800">
                    {assessment.duration} mins
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                  <Award className="text-emerald-600" size={20} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">Passing Criteria</p>
                  <h3 className="font-semibold text-sm text-slate-800">
                    {assessment.passingScore}% Score
                  </h3>
                </div>
              </div>

              {assessment.deadline && (
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-purple-50 flex items-center justify-center shrink-0">
                    <Calendar className="text-purple-600" size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">Deadline</p>
                    <h3 className="font-semibold text-sm text-slate-800">
                      {assessment.deadline}
                    </h3>
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-slate-100 flex justify-between items-center gap-4">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-tight">Questions</p>
                  <p className="text-2xl font-black text-blue-600 mt-0.5">
                    {selectedQuestions.length}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-tight">Total Value</p>
                  <p className="text-2xl font-black text-emerald-600 mt-0.5">
                    {totalMarks} <span className="text-xs font-normal text-slate-400">pts</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Configuration Stats Summary Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 md:p-6 shadow-sm">
            <h2 className="font-bold mb-4 text-slate-800 text-sm uppercase tracking-wider text-slate-400">
              Live Configuration Stats
            </h2>

            <div className="space-y-3 text-sm text-slate-600">
              <div className="flex justify-between pb-1.5 border-b border-slate-100">
                <span>Questions Added</span>
                <span className="font-semibold text-slate-900">{selectedQuestions.length}</span>
              </div>

              <div className="flex justify-between pb-1.5 border-b border-slate-100">
                <span>Maximum Score</span>
                <span className="font-semibold text-slate-900">{totalMarks}</span>
              </div>

              <div className="flex justify-between pb-2 border-b border-slate-100">
                <span>Target Passing Condition</span>
                <span className="font-semibold text-slate-900">
                  {Math.round((totalMarks * assessment.passingScore) / 100)} Marks ({assessment.passingScore}%)
                </span>
              </div>

              {/* Live Difficulty Counter Breakdown */}
              <div className="pt-2 space-y-2 text-xs text-slate-500 border-b border-slate-100 pb-3">
                <p className="font-bold text-slate-400 text-[10px] uppercase tracking-wider mb-1">Difficulty Breakdown</p>
                <div className="flex justify-between">
                  <span>Easy Questions</span>
                  <span className="font-semibold text-slate-700">
                    {selectedQuestions.filter(q => q.difficulty === "Easy").length}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Medium Questions</span>
                  <span className="font-semibold text-slate-700">
                    {selectedQuestions.filter(q => q.difficulty === "Medium").length}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Hard Questions</span>
                  <span className="font-semibold text-slate-700">
                    {selectedQuestions.filter(q => q.difficulty === "Hard").length}
                  </span>
                </div>
              </div>

              {/* Dynamic Format/Type Breakdown Distribution */}
              <div className="pt-2 space-y-2 text-xs text-slate-500">
                <p className="font-bold text-slate-400 text-[10px] uppercase tracking-wider mb-1">Question Type Distribution</p>
                <div className="flex justify-between">
                  <span>MCQ Format</span>
                  <span className="font-semibold text-slate-700">
                    {selectedQuestions.filter(q => q.type === "MCQ").length}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Short Answer Format</span>
                  <span className="font-semibold text-slate-700">
                    {selectedQuestions.filter(q => q.type === "Short Answer").length}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Coding Tasks</span>
                  <span className="font-semibold text-slate-700">
                    {selectedQuestions.filter(q => q.type === "Coding").length}
                  </span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddAssessment;