import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  X,
  FileText,
  HelpCircle,
  Code2,
  Calendar,
  User,
  Clock,
  ShieldCheck,
  Trash2,
} from "lucide-react";

// Optimized sub-component for localized context isolation to eliminate main form thrashing
const LiveSummaryCard = React.memo(({ assessment, type, difficulty, marks, status }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
      <h3 className="font-bold text-sm text-slate-900 tracking-wide uppercase pb-2 border-b border-slate-100">
        Live Question Summary
      </h3>
      <div className="space-y-3.5 text-sm">
        <div className="flex justify-between items-start gap-4">
          <span className="text-slate-500 font-medium text-xs">Module:</span>
          <span className="text-slate-900 font-semibold text-right max-w-[180px] truncate">
            {assessment || "Unassigned"}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-slate-500 font-medium text-xs">Evaluation Type:</span>
          <span className="inline-flex items-center px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-100 rounded-md text-xs font-semibold">
            {type}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-slate-500 font-medium text-xs">Difficulty Rating:</span>
          <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold border ${
            difficulty === "Easy"
              ? "bg-emerald-50 text-emerald-700 border-emerald-100"
              : difficulty === "Medium"
              ? "bg-amber-50 text-amber-700 border-amber-100"
              : "bg-rose-50 text-rose-700 border-rose-100"
          }`}>
            {difficulty}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-slate-500 font-medium text-xs">Total Marks:</span>
          <span className="text-slate-900 font-bold bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200 font-mono text-xs">
            {marks || 0} Pts
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-slate-500 font-medium text-xs">Workflow Status:</span>
          <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold border ${
            status === "Active"
              ? "bg-emerald-100 text-emerald-800 border-emerald-200"
              : status === "Draft"
              ? "bg-slate-100 text-slate-700 border-slate-200"
              : "bg-amber-100 text-amber-800 border-amber-200"
          }`}>
            {status}
          </span>
        </div>
      </div>
    </div>
  );
});
LiveSummaryCard.displayName = "LiveSummaryCard";

const EditQuestion = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  // Memoized initial state configuration avoids layout-recomputation hits on internal state changes
  const initialQuestion = useMemo(() => {
    return location.state?.question || {
      id: id || "Q-001",
      assessment: "React Advanced",
      type: "Short Answer",
      difficulty: "Medium",
      marks: 10,
      status: "Active",
      question: "Explain the Virtual DOM concept in React and describe its advantages over direct DOM manipulation.",
      correctAnswer: "Virtual DOM is a lightweight JavaScript representation of the actual DOM. React compares changes and updates only the necessary nodes.",
      explanation: "",
      mcqOptions: { a: "", b: "", c: "", d: "" },
      mcqCorrect: "A",
      codingLanguage: "JavaScript",
      codingStarter: "",
      codingExpected: "",
      codingExplanation: "",
      createdBy: "Admin User",
      createdAt: "1 july 2026",
      updatedAt: "2 july 2026",
    };
  }, [id, location.state]);

  const [formData, setFormData] = useState(initialQuestion);
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isDirty]);

  useEffect(() => {
    if (id && !location.state?.question) {
      setFormData((prev) => (prev.id !== id ? { ...prev, id } : prev));
    }
  }, [id, location.state]);

  // UseCallback prevents reference changes and deep component tree re-evaluation
  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setIsDirty(true);
    setFormData((prev) => ({
      ...prev,
      [name]: name === "marks" ? parseInt(value, 10) || "" : value,
    }));
  }, []);

  const handleMcqOptionChange = useCallback((optionKey, value) => {
    setIsDirty(true);
    setFormData((prev) => ({
      ...prev,
      mcqOptions: {
        ...prev.mcqOptions,
        [optionKey]: value,
      },
    }));
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    alert("Question updated successfully!");
    setIsDirty(false);
    navigate(`/admin/questions/${formData.id}`);
  }, [navigate, formData.id]);

  const handleDelete = useCallback(() => {
    if (window.confirm("Are you sure you want to permanently delete this question?")) {
      alert("Question deleted successfully!");
      setIsDirty(false);
      navigate("/admin/questions");
    }
  }, [navigate]);

  return (
    <main className="px-4 sm:px-6 pb-12 pt-4 bg-[#F8FAFC] min-h-screen space-y-6 antialiased font-sans">
      {/* Structural Accessible Navigation Headers */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 pb-5">
        <div className="flex items-start sm:items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back to previous page"
            className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all shadow-sm group focus:ring-2 focus:ring-blue-500/40 focus:outline-none"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" aria-hidden="true" />
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#0F172A] tracking-tight">
                Edit Question
              </h1>
              <span className="bg-blue-50 text-blue-700 border border-blue-100 font-mono text-xs font-semibold px-2.5 py-0.5 rounded-lg">
                {formData.id}
              </span>
            </div>
            <p className="text-slate-500 text-xs sm:text-sm mt-1">
              Update and manage assessment question core details
            </p>
          </div>
        </div>

        {/* Form Controls - Stacked fully on mobile mobile layouts, side-by-side on tablet/desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-3 md:flex items-center gap-3 w-full md:w-auto">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 transition-colors duration-150 w-full md:w-auto focus:ring-2 focus:ring-slate-400/40 focus:outline-none"
          >
            <X size={16} className="text-slate-500" aria-hidden="true" />
            Cancel
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-semibold shadow-sm transition-colors duration-150 w-full md:w-auto focus:ring-2 focus:ring-red-500/40 focus:outline-none"
          >
            <Trash2 size={16} aria-hidden="true" />
            Delete
          </button>
          <button
            type="submit"
            form="edit-question-form"
            className="flex items-center justify-center gap-2 px-5 py-2.5 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white rounded-xl text-sm font-semibold shadow-sm transition-colors duration-150 w-full md:w-auto focus:ring-2 focus:ring-blue-500/40 focus:outline-none"
          >
            <Save size={16} aria-hidden="true" />
            Save Changes
          </button>
        </div>
      </div>

      {/* Main Structural Column System */}
      <form id="edit-question-form" onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 space-y-6">
          
          {/* Form Segment 1: Global Identity */}
          <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm space-y-5" aria-labelledby="sec-question-info">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center border border-blue-100" aria-hidden="true">
                <ShieldCheck size={16} className="text-blue-600" />
              </div>
              <h2 id="sec-question-info" className="font-bold text-base text-slate-900">
                Question Information
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="questionId" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Question ID
                </label>
                <input
                  id="questionId"
                  type="text"
                  value={formData.id}
                  readOnly
                  className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-500 font-mono cursor-not-allowed focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="assessmentModule" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Assessment Module
                </label>
                <select
                  id="assessmentModule"
                  name="assessment"
                  value={formData.assessment}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer"
                >
                  <option value="JavaScript Fundamentals">JavaScript Fundamentals</option>
                  <option value="React Advanced">React Advanced</option>
                  <option value="JavaScript Assessment">JavaScript Assessment</option>
                  <option value="Frontend Developer Test">Frontend Developer Test</option>
                  <option value="Programming Assessment">Programming Assessment</option>
                </select>
              </div>

              <div>
                <label htmlFor="questionType" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Question Type Evaluation
                </label>
                <select
                  id="questionType"
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer"
                >
                  <option value="MCQ">MCQ</option>
                  <option value="Short Answer">Short Answer</option>
                  <option value="Coding">Coding</option>
                  <option value="Long Answer">Long Answer</option>
                </select>
              </div>

              <div>
                <label htmlFor="difficultyLevel" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Difficulty Level
                </label>
                <select
                  id="difficultyLevel"
                  name="difficulty"
                  value={formData.difficulty}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>

              <div>
                <label htmlFor="allocatedMarks" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Allocated Marks Weight (1-100)
                </label>
                <input
                  id="allocatedMarks"
                  type="number"
                  name="marks"
                  value={formData.marks}
                  onChange={handleInputChange}
                  min="1"
                  max="100"
                  required
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>

              <div>
                <label htmlFor="operationalStatus" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Operational Status State
                </label>
                <select
                  id="operationalStatus"
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer"
                >
                  <option value="Active">Active</option>
                  <option value="Draft">Draft</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>
            </div>
          </section>

          {/* Form Segment 2: Problem Statement Content */}
          <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm space-y-4" aria-labelledby="sec-question-content">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center border border-blue-100" aria-hidden="true">
                <FileText size={16} className="text-blue-600" />
              </div>
              <h2 id="sec-question-content" className="font-bold text-base text-slate-900">
                Question Content
              </h2>
            </div>

            <div>
              <label htmlFor="problemStatement" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                Problem Statement Text
              </label>
              <textarea
                id="problemStatement"
                name="question"
                value={formData.question}
                onChange={handleInputChange}
                rows={4}
                required
                placeholder="Enter full descriptive problem scenario syntax..."
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all leading-relaxed"
              />
            </div>
          </section>

          {/* Form Segment 3: Conditional Layouts Context */}
          {formData.type === "MCQ" && (
            <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm space-y-5" aria-labelledby="sec-mcq-config">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center border border-blue-100" aria-hidden="true">
                  <HelpCircle size={16} className="text-blue-600" />
                </div>
                <h2 id="sec-mcq-config" className="font-bold text-base text-slate-900">
                  MCQ Options Configuration
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {["a", "b", "c", "d"].map((opt) => (
                  <div key={opt}>
                    <label htmlFor={`mcq-opt-${opt}`} className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                      Option {opt.toUpperCase()}
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-xs text-slate-400 font-mono uppercase bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded" aria-hidden="true">
                        {opt}
                      </span>
                      <input
                        id={`mcq-opt-${opt}`}
                        type="text"
                        value={formData.mcqOptions[opt]}
                        onChange={(e) => handleMcqOptionChange(opt, e.target.value)}
                        required={formData.type === "MCQ"}
                        placeholder="Provide context parameter options..."
                        className="w-full pl-12 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <label htmlFor="mcqCorrectIndex" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Designated Correct Answer Index
                </label>
                <select
                  id="mcqCorrectIndex"
                  name="mcqCorrect"
                  value={formData.mcqCorrect}
                  onChange={handleInputChange}
                  className="w-full sm:w-1/2 px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer"
                >
                  <option value="A">Option A</option>
                  <option value="B">Option B</option>
                  <option value="C">Option C</option>
                  <option value="D">Option D</option>
                </select>
              </div>
            </section>
          )}

          {(formData.type === "Short Answer" || formData.type === "Long Answer") && (
            <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm space-y-5" aria-labelledby="sec-text-config">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center border border-blue-100" aria-hidden="true">
                  <FileText size={16} className="text-blue-600" />
                </div>
                <h2 id="sec-text-config" className="font-bold text-base text-slate-900">
                  Text Answer Configuration
                </h2>
              </div>

              <div>
                <label htmlFor="correctAnswerKey" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Target Correct Assessment Evaluation Key
                </label>
                <textarea
                  id="correctAnswerKey"
                  name="correctAnswer"
                  value={formData.correctAnswer}
                  onChange={handleInputChange}
                  rows={4}
                  required
                  placeholder="Insert typical gold standard text answer grading references here..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all leading-relaxed"
                />
              </div>

              <div>
                <label htmlFor="answerExplanation" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Explanation
                </label>
                <textarea
                  id="answerExplanation"
                  name="explanation"
                  value={formData.explanation || ""}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Explain why this evaluation key holds valid parameters..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all leading-relaxed"
                />
              </div>
            </section>
          )}

          {formData.type === "Coding" && (
            <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm space-y-5" aria-labelledby="sec-coding-config">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center border border-blue-100" aria-hidden="true">
                  <Code2 size={16} className="text-blue-600" />
                </div>
                <h2 id="sec-coding-config" className="font-bold text-base text-slate-900">
                  Coding Configuration
                </h2>
              </div>

              <div>
                <label htmlFor="codingLanguage" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Target Evaluation Compilation Language
                </label>
                <select
                  id="codingLanguage"
                  name="codingLanguage"
                  value={formData.codingLanguage}
                  onChange={handleInputChange}
                  className="w-full sm:w-1/2 px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer"
                >
                  <option value="JavaScript">JavaScript</option>
                  <option value="Python">Python</option>
                  <option value="Java">Java</option>
                  <option value="C++">C++</option>
                  <option value="C#">C#</option>
                </select>
              </div>

              <div>
                <label htmlFor="starterTemplate" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Starter Template Code Block
                </label>
                <textarea
                  id="starterTemplate"
                  name="codingStarter"
                  value={formData.codingStarter}
                  onChange={handleInputChange}
                  rows={5}
                  placeholder="function solution() {\n  // Write initial dynamic function templates here\n}"
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-900 border border-slate-800 rounded-xl text-emerald-400 font-mono placeholder:text-slate-600 focus:outline-none leading-relaxed focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="expectedOutput" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                    Expected Standard Output String
                  </label>
                  <textarea
                    id="expectedOutput"
                    name="codingExpected"
                    value={formData.codingExpected}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Provide standard validation output expected parameters..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-mono placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="solutionExplanation" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                    Technical Solution Logic Explanation
                  </label>
                  <textarea
                    id="solutionExplanation"
                    name="codingExplanation"
                    value={formData.codingExplanation}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Provide contextual guidelines clarifying complex algorithms..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all leading-relaxed"
                  />
                </div>
              </div>
            </section>
          )}
        </div>

        {/* Right Sticky Sidebar Assembly */}
        <div className="space-y-6 lg:sticky lg:top-4">
          
          <LiveSummaryCard 
            assessment={formData.assessment}
            type={formData.type}
            difficulty={formData.difficulty}
            marks={formData.marks}
            status={formData.status}
          />

          <aside className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4" aria-label="Audit tracking metadata">
            <h3 className="font-bold text-sm text-slate-900 tracking-wide uppercase pb-2 border-b border-slate-100">
              System Audit Metadata
            </h3>

            <div className="space-y-3.5 text-xs">
              <div className="flex items-center gap-3 text-slate-600">
                <div className="text-slate-400" aria-hidden="true">
                  <Calendar size={14} />
                </div>
                <div className="flex-1">
                  <p className="text-slate-400 font-medium text-[10px] uppercase tracking-wider">Date Created</p>
                  <p className="text-slate-800 font-semibold mt-0.5">{formData.createdAt}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-slate-600">
                <div className="text-slate-400" aria-hidden="true">
                  <Clock size={14} />
                </div>
                <div className="flex-1">
                  <p className="text-slate-400 font-medium text-[10px] uppercase tracking-wider">Last Sync Modification</p>
                  <p className="text-slate-800 font-semibold mt-0.5">{formData.updatedAt}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-slate-600">
                <div className="text-slate-400" aria-hidden="true">
                  <User size={14} />
                </div>
                <div className="flex-1">
                  <p className="text-slate-400 font-medium text-[10px] uppercase tracking-wider">Author Identity</p>
                  <p className="text-slate-800 font-semibold mt-0.5">{formData.createdBy}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-slate-600">
                <div className="text-slate-400" aria-hidden="true">
                  <FileText size={14} />
                </div>
                <div className="flex-1">
                  <p className="text-slate-400 font-medium text-[10px] uppercase tracking-wider">Unique File Identification Hash</p>
                  <p className="text-slate-700 font-mono font-semibold bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded mt-1 inline-block">
                    {formData.id}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </form>
    </main>
  );
};

export default EditQuestion;