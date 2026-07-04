import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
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
} from "lucide-react";

const ASSESSMENTS = [
  "React Advanced",
  "Frontend Developer Test",
  "JavaScript Fundamentals",
];

// Optimized sub-component for Type Icons to prevent inline switch execution on each frame
const TypeIcon = React.memo(({ type }) => {
  switch (type) {
    case "MCQ":
      return <HelpCircle size={14} className="mr-1 inline text-blue-600" aria-hidden="true" />;
    case "Coding":
      return <Code2 size={14} className="mr-1 inline text-blue-600" aria-hidden="true" />;
    case "Short Answer":
    case "Long Answer":
      return <FileText size={14} className="mr-1 inline text-blue-600" aria-hidden="true" />;
    default:
      return null;
  }
});
TypeIcon.displayName = "TypeIcon";

// Memoized Structural Blocks for Forms to optimize parent component updates
const MCQFields = React.memo(({ options, onOptionChange, type, mcqCorrect, onInputChange }) => {
  if (type !== "MCQ") return null;
  return (
    <fieldset className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm space-y-5 transition-all duration-200">
      <legend className="sr-only">MCQ Options Configuration</legend>
      <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center border border-blue-100" aria-hidden="true">
          <HelpCircle size={16} className="text-blue-600" />
        </div>
        <h2 className="font-bold text-base text-slate-900">
          MCQ Options Configuration
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                value={options[opt]}
                onChange={(e) => onOptionChange(opt, e.target.value)}
                required={type === "MCQ"}
                placeholder="Provide context parameter options..."
                className="w-full pl-12 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="pt-2">
        <label htmlFor="mcqCorrectSelect" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
          Designated Correct Answer Index
        </label>
        <select
          id="mcqCorrectSelect"
          name="mcqCorrect"
          value={mcqCorrect}
          onChange={onInputChange}
          className="w-full md:w-1/2 px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer"
        >
          <option value="A">Option A</option>
          <option value="B">Option B</option>
          <option value="C">Option C</option>
          <option value="D">Option D</option>
        </select>
      </div>
    </fieldset>
  );
});
MCQFields.displayName = "MCQFields";

const TextFields = React.memo(({ type, correctAnswer, explanation, onInputChange }) => {
  if (type !== "Short Answer" && type !== "Long Answer") return null;
  return (
    <fieldset className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm space-y-5 transition-all duration-200">
      <legend className="sr-only">Text Answer Configuration</legend>
      <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center border border-blue-100" aria-hidden="true">
          <FileText size={16} className="text-blue-600" />
        </div>
        <h2 className="font-bold text-base text-slate-900">
          Text Answer Configuration
        </h2>
      </div>

      <div>
        <label htmlFor="correctAnswerText" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
          Target Correct Assessment Evaluation Key
        </label>
        <textarea
          id="correctAnswerText"
          name="correctAnswer"
          value={correctAnswer}
          onChange={onInputChange}
          rows={4}
          required
          placeholder="Insert typical gold standard text answer grading references here..."
          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all leading-relaxed"
        />
      </div>

      <div>
        <label htmlFor="explanationText" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
          Explanation
        </label>
        <textarea
          id="explanationText"
          name="explanation"
          value={explanation}
          onChange={onInputChange}
          rows={4}
          placeholder="Explain why this evaluation key holds valid parameters..."
          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all leading-relaxed"
        />
      </div>
    </fieldset>
  );
});
TextFields.displayName = "TextFields";

const CodingFields = React.memo(({ type, codingLanguage, codingStarter, codingExpected, codingExplanation, onInputChange }) => {
  if (type !== "Coding") return null;
  return (
    <fieldset className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm space-y-5 transition-all duration-200">
      <legend className="sr-only">Coding Configuration</legend>
      <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center border border-blue-100" aria-hidden="true">
          <Code2 size={16} className="text-blue-600" />
        </div>
        <h2 className="font-bold text-base text-slate-900">
          Coding Configuration
        </h2>
      </div>

      <div>
        <label htmlFor="codingLanguageSelect" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
          Target Evaluation Compilation Language
        </label>
        <select
          id="codingLanguageSelect"
          name="codingLanguage"
          value={codingLanguage}
          onChange={onInputChange}
          className="w-full md:w-1/2 px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer"
        >
          <option value="JavaScript">JavaScript</option>
          <option value="Python">Python</option>
          <option value="Java">Java</option>
          <option value="C++">C++</option>
          <option value="C#">C#</option>
        </select>
      </div>

      <div>
        <label htmlFor="codingStarterArea" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
          Starter Template Code Block
        </label>
        <textarea
          id="codingStarterArea"
          name="codingStarter"
          value={codingStarter}
          onChange={onInputChange}
          rows={5}
          placeholder={"function solution() {\n   // Write initial dynamic function templates here\n}"}
          className="w-full px-3.5 py-2.5 text-sm bg-slate-900 border border-slate-800 rounded-xl text-emerald-400 font-mono placeholder:text-slate-600 focus:outline-none leading-relaxed"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="codingExpectedArea" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
            Expected Standard Output String
          </label>
          <textarea
            id="codingExpectedArea"
            name="codingExpected"
            value={codingExpected}
            onChange={onInputChange}
            rows={4}
            placeholder="Provide standard validation output expected parameters..."
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-mono placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>

        <div>
          <label htmlFor="codingExplanationArea" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
            Technical Solution Logic Explanation
          </label>
          <textarea
            id="codingExplanationArea"
            name="codingExplanation"
            value={codingExplanation}
            onChange={onInputChange}
            rows={4}
            placeholder="Provide contextual guidelines clarifying complex algorithms..."
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all leading-relaxed"
          />
        </div>
      </div>
    </fieldset>
  );
});
CodingFields.displayName = "CodingFields";

const CreateQuestion = () => {
  const navigate = useNavigate();
  const [isDirty, setIsDirty] = useState(false);

  const [formData, setFormData] = useState(() => {
    const randomId = `Q-${String(Math.floor(Math.random() * 9999)).padStart(4, "0")}`;
    const today = new Date().toLocaleDateString();
    return {
      id: randomId,
      assessment: "",
      type: "MCQ",
      difficulty: "Easy",
      marks: 5,
      status: "Draft",
      question: "",
      correctAnswer: "",
      explanation: "",
      mcqOptions: { a: "", b: "", c: "", d: "" },
      mcqCorrect: "A",
      codingLanguage: "JavaScript",
      codingStarter: "",
      codingExpected: "",
      codingExplanation: "",
      createdBy: "Admin User",
      createdAt: today,
      updatedAt: today,
    };
  });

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

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setIsDirty(true);
    
    setFormData((prev) => {
      const updatedData = {
        ...prev,
        [name]: name === "marks" ? (parseInt(value, 10) || "") : value,
      };

      if (name === "type") {
        updatedData.correctAnswer = "";
        updatedData.explanation = "";
        updatedData.codingStarter = "";
        updatedData.codingExpected = "";
        updatedData.codingExplanation = "";
        updatedData.mcqOptions = { a: "", b: "", c: "", d: "" };
      }

      return updatedData;
    });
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

  const handleSaveDraft = useCallback(() => {
    const draftPayload = { ...formData, status: "Draft" };
    console.log("Saving Draft Payload:", draftPayload);
    alert("Draft saved successfully!");
    setIsDirty(false);
    navigate("/admin/questions");
  }, [formData, navigate]);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    console.log("Submitting Question Payload:", formData);
    alert("Question created successfully!");
    setIsDirty(false);
    navigate("/admin/questions");
  }, [formData, navigate]);

  const handleCancel = useCallback(() => {
    navigate(-1);
  }, [navigate]);

  // Use Memo to prevent recalculation of text lengths
  const questionCharLength = useMemo(() => formData.question.length, [formData.question]);

  return (
    <div className="px-4 sm:px-6 pb-12 pt-4 sm:pt-0 bg-[#F8FAFC] min-h-screen space-y-6 antialiased font-sans">
      {/* Top Header Controls Bar */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-5">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={handleCancel}
            aria-label="Go Back to Questions List"
            className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all shadow-sm group focus:outline-none focus:ring-2 focus:ring-blue-500/40"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
          </button>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#0F172A] tracking-tight truncate">
                Create Question
              </h1>
              <span id="question-id-badge" className="bg-blue-50 text-blue-700 border border-blue-100 font-mono text-xs font-semibold px-2.5 py-0.5 rounded-lg">
                {formData.id}
              </span>
            </div>
            <p className="text-slate-500 text-xs sm:text-sm mt-0.5 truncate">
              Create a new question for assessments
            </p>
          </div>
        </div>

        {/* Form CTA Buttons Area */}
        <div className="flex flex-col sm:flex-row items-center gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={handleCancel}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-500/20 transition-colors duration-150 w-full sm:w-auto order-3 sm:order-1"
          >
            <X size={16} className="text-slate-500" />
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSaveDraft}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-700 hover:bg-slate-800 text-white rounded-xl text-sm font-semibold shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-700/20 transition-colors duration-150 w-full sm:w-auto order-2 sm:order-2"
          >
            Save Draft
          </button>

          <button
            type="submit"
            form="create-question-form"
            className="flex items-center justify-center gap-2 px-5 py-2.5 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white rounded-xl text-sm font-semibold shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors duration-150 w-full sm:w-auto order-1 sm:order-3"
          >
            <Save size={16} />
            Create Question
          </button>
        </div>
      </header>

      {/* Main Two-Column Dynamic Work Layout Splitter */}
      <form id="create-question-form" onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Columns Container */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Section 1: Question Core Meta Settings */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm space-y-5">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center border border-blue-100" aria-hidden="true">
                <ShieldCheck size={16} className="text-blue-600" />
              </div>
              <h2 className="font-bold text-base text-slate-900">
                Question Information
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="questionIdInput" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Question ID
                </label>
                <input
                  id="questionIdInput"
                  type="text"
                  value={formData.id}
                  readOnly
                  aria-describedby="question-id-badge"
                  className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-500 font-mono focus:outline-none cursor-not-allowed"
                />
              </div>

              <div>
                <label htmlFor="assessmentModuleSelect" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Assessment Module
                </label>
                <select
                  id="assessmentModuleSelect"
                  required
                  name="assessment"
                  value={formData.assessment}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer"
                >
                  <option value="">Select Assessment Module</option>
                  {ASSESSMENTS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="questionTypeSelect" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Question Type Evaluation
                </label>
                <select
                  id="questionTypeSelect"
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
                <label htmlFor="difficultySelect" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Difficulty Level
                </label>
                <select
                  id="difficultySelect"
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
                <label htmlFor="marksInput" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Allocated Marks Weight (1-100)
                </label>
                <input
                  id="marksInput"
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
                <label htmlFor="statusSelect" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Operational Status State
                </label>
                <select
                  id="statusSelect"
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
          </div>

          {/* Section 2: Question Content */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center border border-blue-100" aria-hidden="true">
                <FileText size={16} className="text-blue-600" />
              </div>
              <h2 className="font-bold text-base text-slate-900">
                Question Content
              </h2>
            </div>

            <div>
              <label htmlFor="problemStatementArea" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                Problem Statement Text
              </label>
              <textarea
                id="problemStatementArea"
                name="question"
                value={formData.question}
                onChange={handleInputChange}
                rows={4}
                required
                placeholder="Enter full descriptive problem scenario syntax..."
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all leading-relaxed"
              />
              <p className="text-xs text-slate-400 mt-2 text-right">
                {questionCharLength} characters
              </p>
            </div>
          </div>

          {/* Conditional Blocks wrapped into specialized memoized pure layouts */}
          <MCQFields 
            type={formData.type}
            options={formData.mcqOptions}
            mcqCorrect={formData.mcqCorrect}
            onOptionChange={handleMcqOptionChange}
            onInputChange={handleInputChange}
          />

          <TextFields 
            type={formData.type}
            correctAnswer={formData.correctAnswer}
            explanation={formData.explanation}
            onInputChange={handleInputChange}
          />

          <CodingFields 
            type={formData.type}
            codingLanguage={formData.codingLanguage}
            codingStarter={formData.codingStarter}
            codingExpected={formData.codingExpected}
            codingExplanation={formData.codingExplanation}
            onInputChange={handleInputChange}
          />
        </div>

        {/* Right Sidebar Context Summary Panels */}
        <div className="space-y-6">
          
          {/* Live Status Summary Preview Card */}
          <aside aria-label="Live Question Summary" className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <h3 className="font-bold text-sm text-slate-900 tracking-wide uppercase pb-2 border-b border-slate-100">
              Live Question Summary
            </h3>

            <div className="space-y-3.5 text-sm">
              <div className="flex justify-between items-start gap-4">
                <span className="text-slate-500 font-medium text-xs">Module:</span>
                <span className="text-slate-900 font-semibold text-right max-w-[180px] truncate">
                  {formData.assessment || "Unassigned"}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium text-xs">Evaluation Type:</span>
                <span className="inline-flex items-center px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-100 rounded-md text-xs font-semibold">
                  <TypeIcon type={formData.type} />
                  {formData.type}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium text-xs">Difficulty Rating:</span>
                <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold border ${
                  formData.difficulty === "Easy"
                    ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                    : formData.difficulty === "Medium"
                    ? "bg-amber-50 text-amber-700 border-amber-100"
                    : "bg-rose-50 text-rose-700 border-rose-100"
                }`}>
                  {formData.difficulty}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium text-xs">Total Marks:</span>
                <span className="text-slate-900 font-bold bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200 font-mono text-xs">
                  {formData.marks || 0} Pts
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium text-xs">Workflow Status:</span>
                <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold border ${
                  formData.status === "Active"
                    ? "bg-emerald-100 text-emerald-800 border-emerald-200"
                    : formData.status === "Draft"
                    ? "bg-slate-100 text-slate-700 border-slate-200"
                    : "bg-amber-100 text-amber-800 border-amber-200"
                }`}>
                  {formData.status}
                </span>
              </div>
            </div>
          </aside>

          {/* Question Preview Presentation Block */}
          <aside aria-label="Question Preview" className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
            <h3 className="font-bold text-sm mb-4">
              Question Preview
            </h3>

            <div className="space-y-3">
              <div>
                <h4 className="text-xs text-slate-500 font-normal">Question</h4>
                <p className="font-medium text-sm mt-1 break-words text-slate-800">
                  {formData.question || "Question will appear here"}
                </p>
              </div>

              <div>
                <h4 className="text-xs text-slate-500 font-normal">Assessment</h4>
                <p className="font-semibold text-sm text-slate-900">
                  {formData.assessment || "Not Selected"}
                </p>
              </div>

              <div>
                <h4 className="text-xs text-slate-500 font-normal">Type</h4>
                <p className="font-semibold text-sm text-slate-900">
                  {formData.type}
                </p>
              </div>

              <div>
                <h4 className="text-xs text-slate-500 font-normal">Difficulty</h4>
                <p className="font-semibold text-sm text-slate-900">
                  {formData.difficulty}
                </p>
              </div>

              <div>
                <h4 className="text-xs text-slate-500 font-normal">Marks</h4>
                <p className="font-semibold text-sm text-slate-900">
                  {formData.marks}
                </p>
              </div>
            </div>
          </aside>

          {/* Metadata Logging Panel */}
          <aside aria-label="Question Metadata" className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <h3 className="font-bold text-sm text-slate-900 tracking-wide uppercase pb-2 border-b border-slate-100">
              Question Metadata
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
    </div>
  );
};

export default CreateQuestion;