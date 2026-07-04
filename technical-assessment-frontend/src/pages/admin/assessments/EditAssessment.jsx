import React, { useState, useMemo, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  X,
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

  // Performance Optimization: Cache total marks calculation
  const totalMarks = useMemo(() => {
    return questions.reduce((sum, q) => sum + q.marks, 0);
  }, [questions]);

  // Performance Optimization: Prevent handler recreated instances
  const removeQuestion = useCallback((questionId) => {
    setQuestions((prev) => prev.filter((q) => q.id !== questionId));
  }, []);

  const removeCandidate = useCallback((candidateId) => {
    setAssignedCandidates((prev) => prev.filter((c) => c.id !== candidateId));
  }, []);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setAssessment((prev) => ({
      ...prev,
      [name]: name === "duration" || name === "passingScore" ? Number(value) : value,
    }));
  }, []);

  const handleSave = useCallback(() => {
    console.log("Updated Assessment", {
      assessment,
      questions,
      assignedCandidates,
    });
    alert("Assessment Updated Successfully");
    navigate(`/admin/assessments/${assessment.id}`);
  }, [assessment, questions, assignedCandidates, navigate]);

  return (
    <main className="px-4 py-4 md:px-6 md:pb-6 md:pt-0 bg-[#F8FAFC] min-h-screen space-y-6 text-slate-800">
      
      {/* Header Container */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-4 sm:border-none sm:pb-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            aria-label="Go back to previous page"
            className="w-10 h-10 min-w-[40px] flex items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>

          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
              Edit Assessment
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Update assessment details and settings
            </p>
          </div>
        </div>

        {/* Form Global Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
          <button
            onClick={() => navigate(-1)}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-400 transition-colors min-h-[44px]"
          >
            <X size={16} aria-hidden="true" />
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors min-h-[44px]"
          >
            <Save size={16} aria-hidden="true" />
            Save Changes
          </button>
        </div>
      </header>

      {/* Main Structural Responsive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Columns - Form Details */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Section: Assessment Details */}
          <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm">
            <h2 className="font-bold text-base sm:text-lg text-slate-900 mb-5">
              Assessment Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="assessment-id" className="block text-xs sm:text-sm font-medium text-slate-700 mb-1">
                  Assessment ID
                </label>
                <input
                  id="assessment-id"
                  value={assessment.id}
                  readOnly
                  aria-readonly="true"
                  className="w-full px-3 py-2.5 sm:px-4 sm:py-3 border border-slate-200 rounded-xl bg-slate-50 text-slate-500 font-mono text-sm focus:outline-none cursor-not-allowed"
                />
              </div>

              <div>
                <label htmlFor="assessment-title" className="block text-xs sm:text-sm font-medium text-slate-700 mb-1">
                  Assessment Title
                </label>
                <input
                  id="assessment-title"
                  name="title"
                  value={assessment.title}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 sm:px-4 sm:py-3 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow"
                />
              </div>

              <div>
                <label htmlFor="assessment-role" className="block text-xs sm:text-sm font-medium text-slate-700 mb-1">
                  Target Role
                </label>
                <input
                  id="assessment-role"
                  name="role"
                  value={assessment.role}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 sm:px-4 sm:py-3 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow"
                />
              </div>

              <div>
                <label htmlFor="assessment-category" className="block text-xs sm:text-sm font-medium text-slate-700 mb-1">
                  Category
                </label>
                <input
                  id="assessment-category"
                  name="category"
                  value={assessment.category}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 sm:px-4 sm:py-3 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow"
                />
              </div>

              <div>
                <label htmlFor="assessment-duration" className="block text-xs sm:text-sm font-medium text-slate-700 mb-1">
                  Duration (Minutes)
                </label>
                <input
                  id="assessment-duration"
                  type="number"
                  name="duration"
                  min="1"
                  value={assessment.duration}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 sm:px-4 sm:py-3 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow"
                />
              </div>

              <div>
                <label htmlFor="assessment-passing" className="block text-xs sm:text-sm font-medium text-slate-700 mb-1">
                  Passing Score (%)
                </label>
                <input
                  id="assessment-passing"
                  type="number"
                  name="passingScore"
                  min="0"
                  max="100"
                  value={assessment.passingScore}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 sm:px-4 sm:py-3 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow"
                />
              </div>

              <div>
                <label htmlFor="assessment-deadline" className="block text-xs sm:text-sm font-medium text-slate-700 mb-1">
                  Deadline Date
                </label>
                <input
                  id="assessment-deadline"
                  type="date"
                  name="deadline"
                  value={assessment.deadline}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 sm:px-4 sm:py-3 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow"
                />
              </div>

              <div>
                <label htmlFor="assessment-status" className="block text-xs sm:text-sm font-medium text-slate-700 mb-1">
                  Status
                </label>
                <select
                  id="assessment-status"
                  name="status"
                  value={assessment.status}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 sm:px-4 sm:py-3 border border-slate-300 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow"
                >
                  <option value="Draft">Draft</option>
                  <option value="Active">Active</option>
                  <option value="Completed">Completed</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>
            </div>
          </section>

          {/* Section: System Instructions */}
          <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm">
            <label htmlFor="assessment-instructions" className="block font-bold text-base sm:text-lg text-slate-900 mb-4">
              Assessment Instructions
            </label>
            <textarea
              id="assessment-instructions"
              rows={5}
              name="instructions"
              value={assessment.instructions}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-xl p-3 sm:p-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow resize-none"
            />
          </section>

          {/* Section: Question Bank Assignments */}
          <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <h2 className="font-bold text-base sm:text-lg text-slate-900">
                Selected Questions
              </h2>
              <button
                type="button"
                className="w-full sm:w-auto text-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs sm:text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition-colors min-h-[38px]"
              >
                Add More Questions
              </button>
            </div>

            <div className="space-y-4">
              {questions.map((q) => (
                <div
                  key={q.id}
                  className="border border-slate-200 rounded-xl p-4 hover:border-slate-300 transition-colors bg-white shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <span className="text-xs font-mono text-slate-400 block">
                        {q.id}
                      </span>
                      <h3 className="font-semibold text-slate-900 text-sm sm:text-base">
                        {q.question}
                      </h3>
                      <div className="flex flex-wrap gap-2 mt-3">
                        <span className="px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-100 rounded text-xs font-medium">
                          {q.type}
                        </span>
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 border border-amber-100 rounded text-xs font-medium">
                          {q.difficulty}
                        </span>
                        <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded text-xs font-medium">
                          {q.marks} Marks
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeQuestion(q.id)}
                      aria-label={`Remove question ${q.id}`}
                      className="text-slate-400 hover:text-red-600 p-1 rounded-lg hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                    >
                      <Trash2 size={18} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section: Candidate Assignments */}
          <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <h2 className="font-bold text-base sm:text-lg text-slate-900">
                Assigned Candidates
              </h2>
              <button
                type="button"
                onClick={() => navigate(`/admin/assessments/${assessment.id}/assign`)}
                className="w-full sm:w-auto text-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium text-xs sm:text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 transition-colors min-h-[38px]"
              >
                Assign More
              </button>
            </div>

            <div className="space-y-4">
              {assignedCandidates.length === 0 ? (
                <div className="text-center py-8 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 text-sm">
                  No candidates assigned to this assessment.
                </div>
              ) : (
                assignedCandidates.map((candidate) => (
                  <div
                    key={candidate.id}
                    className="border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white hover:border-slate-300 transition-colors shadow-sm"
                  >
                    <div className="space-y-0.5">
                      <h3 className="font-semibold text-slate-900 text-sm sm:text-base">
                        {candidate.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500">
                        {candidate.role}
                      </p>
                      <p className="text-xs font-mono text-slate-400">
                        {candidate.email}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center w-full sm:w-auto">
                      <button
                        type="button"
                        onClick={() => navigate(`/admin/candidates/${candidate.id}`)}
                        className="flex-1 sm:flex-initial text-center px-3 py-1.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-600 text-slate-700 font-medium rounded-lg text-xs min-h-[32px] transition-colors"
                      >
                        View
                      </button>
                      <button
                        type="button"
                        onClick={() => removeCandidate(candidate.id)}
                        className="flex-1 sm:flex-initial text-center px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 font-medium rounded-lg text-xs min-h-[32px] transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        {/* Right Sidebar Columns */}
        <aside className="space-y-6">
          
          {/* Summary Matrix Card */}
          <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm" aria-labelledby="summary-heading">
            <h2 id="summary-heading" className="font-bold text-base sm:text-lg text-slate-900 mb-5">
              Assessment Summary
            </h2>

            <div className="divide-y divide-slate-100 text-sm">
              <div className="flex justify-between py-3">
                <span className="text-slate-500">Questions</span>
                <span className="font-semibold text-slate-900">{questions.length}</span>
              </div>
              <div className="flex justify-between py-3">
                <span className="text-slate-500">Total Marks</span>
                <span className="font-semibold text-slate-900">{totalMarks}</span>
              </div>
              <div className="flex justify-between py-3">
                <span className="text-slate-500">Duration</span>
                <span className="font-semibold text-slate-900">{assessment.duration} Min</span>
              </div>
              <div className="flex justify-between py-3">
                <span className="text-slate-500">Passing Score</span>
                <span className="font-semibold text-slate-900">{assessment.passingScore}%</span>
              </div>
              <div className="flex justify-between py-3">
                <span className="text-slate-500">Assigned Candidates</span>
                <span className="font-semibold text-slate-900">{assignedCandidates.length}</span>
              </div>
              <div className="flex justify-between py-3">
                <span className="text-slate-500">Status</span>
                <span className="font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-medium">
                  {assessment.status}
                </span>
              </div>
            </div>
          </section>

          {/* System Audit / Metadata Metadata Card */}
          <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm" aria-labelledby="metadata-heading">
            <h2 id="metadata-heading" className="font-bold text-base sm:text-lg text-slate-900 mb-5">
              Metadata
            </h2>

            <div className="space-y-4 text-sm text-slate-600">
              <div className="flex items-center gap-3 py-1">
                <User size={16} className="text-slate-400" aria-hidden="true" />
                <span>Author: <strong className="text-slate-800 font-medium">Admin User</strong></span>
              </div>
              <div className="flex items-center gap-3 py-1">
                <Calendar size={16} className="text-slate-400" aria-hidden="true" />
                <span>Created: <strong className="text-slate-800 font-medium">20 Jun 2026</strong></span>
              </div>
              <div className="flex items-center gap-3 py-1">
                <Clock size={16} className="text-slate-400" aria-hidden="true" />
                <span>Last Updated: <strong className="text-slate-800 font-medium">03 Jul 2026</strong></span>
              </div>
              <div className="flex items-center gap-3 py-1">
                <Award size={16} className="text-slate-400" aria-hidden="true" />
                <span>Current Stage: <strong className="text-slate-800 font-medium">{assessment.status}</strong></span>
              </div>
            </div>
          </section>
        </aside>

      </div>
    </main>
  );
};

export default EditAssessment;