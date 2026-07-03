import React, { useState } from "react";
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

  // Retrieve incoming question structures from router state payload context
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

  const handleSubmit = () => {
    console.log("Assessment Created", {
      ...assessment,
      questions: selectedQuestions.map(q => q.id),
      totalMarks,
    });
    navigate("/admin/assessments");
  };

  const isCreateDisabled = !assessment.title || selectedQuestions.length === 0;

  return (
    <div className="p-6 bg-[#F8FAFC] min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50"
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Create Assessment
            </h1>
            {/* Professional subheader update */}
            <p className="text-slate-500 text-sm">
              Create a new assessment using selected questions
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl bg-white hover:bg-slate-50">
            <Save size={16} />
            Save Draft
          </button>

          <button
            onClick={handleSubmit}
            disabled={isCreateDisabled}
            className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl transition-colors"
          >
            <Plus size={16} />
            Create Assessment
          </button>
        </div>
      </div>

      <div className="grid xl:grid-cols-3 gap-6">
        {/* Left Form Column */}
        <div className="xl:col-span-2 space-y-6">
          {/* Assessment Information Form */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="font-bold text-lg mb-5 text-slate-800">
              Assessment Information
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-600 mb-2">
                  Assessment ID
                </label>
                <input
                  type="text"
                  value={assessment.assessmentId}
                  readOnly
                  className="w-full border rounded-xl px-4 py-3 bg-slate-50 text-slate-500 font-mono focus:outline-none cursor-not-allowed border-slate-200"
                />
              </div>

              <input
                type="text"
                placeholder="Assessment Title"
                value={assessment.title}
                onChange={(e) =>
                  setAssessment({ ...assessment, title: e.target.value })
                }
                className="border rounded-xl px-4 py-3 border-slate-200 focus:outline-none focus:border-blue-500"
              />

              <input
                type="text"
                placeholder="Role"
                value={assessment.role}
                onChange={(e) =>
                  setAssessment({ ...assessment, role: e.target.value })
                }
                className="border rounded-xl px-4 py-3 border-slate-200 focus:outline-none focus:border-blue-500"
              />

              <input
                type="text"
                placeholder="Category"
                value={assessment.category}
                onChange={(e) =>
                  setAssessment({ ...assessment, category: e.target.value })
                }
                className="border rounded-xl px-4 py-3 border-slate-200 focus:outline-none focus:border-blue-500"
              />

              <select
                value={assessment.status}
                onChange={(e) =>
                  setAssessment({ ...assessment, status: e.target.value })
                }
                className="border rounded-xl px-4 py-3 border-slate-200 focus:outline-none focus:border-blue-500"
              >
                <option>Draft</option>
                <option>Ongoing</option>
                <option>Completed</option>
              </select>

              <div className="flex flex-col">
                <label className="block text-sm font-medium text-slate-600 mb-2">
                  Duration (Minutes)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 60"
                  value={assessment.duration}
                  onChange={(e) =>
                    setAssessment({ ...assessment, duration: e.target.value })
                  }
                  className="border rounded-xl px-4 py-3 border-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex flex-col">
                <label className="block text-sm font-medium text-slate-600 mb-2">
                  Passing Score (%)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 70"
                  value={assessment.passingScore}
                  onChange={(e) =>
                    setAssessment({ ...assessment, passingScore: e.target.value })
                  }
                  className="border rounded-xl px-4 py-3 border-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="md:col-span-2 flex flex-col">
                <label className="block text-sm font-medium text-slate-600 mb-2">
                  Submission Deadline
                </label>
                <input
                  type="date"
                  value={assessment.deadline}
                  onChange={(e) =>
                    setAssessment({ ...assessment, deadline: e.target.value })
                  }
                  className="border rounded-xl px-4 py-3 border-slate-200 text-slate-700 focus:outline-none focus:border-blue-500 w-full"
                />
              </div>
            </div>

            <textarea
              rows="4"
              placeholder="Assessment Description..."
              value={assessment.description}
              onChange={(e) =>
                setAssessment({ ...assessment, description: e.target.value })
              }
              className="w-full mt-4 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
            />

            <div className="mt-4">
              <textarea
                rows="5"
                placeholder="Assessment Instructions..."
                value={assessment.instructions}
                onChange={(e) =>
                  setAssessment({ ...assessment, instructions: e.target.value })
                }
                className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Selected Questions Container Review */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="font-bold text-lg mb-4 text-slate-800">
              Selected Questions Review
            </h2>

            {selectedQuestions.length === 0 ? (
              <p className="text-slate-500 text-sm italic">
                No questions received. Select questions on the previous view to seed this list.
              </p>
            ) : (
              <div className="space-y-3">
                {selectedQuestions.map((q) => (
                  <div
                    key={q.id}
                    className="border border-slate-100 bg-slate-50 rounded-xl p-4"
                  >
                    {/* Added clean Question ID rendering context display above text title */}
                    <p className="text-xs text-slate-400 font-mono mb-1">
                      {q.id}
                    </p>

                    <h4 className="font-medium text-slate-800">
                      {q.question}
                    </h4>

                    <div className="flex gap-2 mt-2">
                      <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded">
                        {q.type}
                      </span>
                      <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">
                        {q.difficulty}
                      </span>
                      <span className="text-xs bg-emerald-50 text-emerald-600 px-2 py-1 rounded font-medium">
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
        <div className="space-y-6">
          {/* Assessment Preview Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="font-bold mb-5 text-slate-800">
              Assessment Preview
            </h2>

            <div className="space-y-4">
              <div className="pb-3 border-b border-slate-100 flex justify-between items-center">
                <div>
                  <p className="text-xs text-slate-400">Assessment ID</p>
                  <h3 className="font-bold text-blue-600 tracking-wide font-mono text-sm">
                    {assessment.assessmentId}
                  </h3>
                </div>

                <div className="text-right">
                  <p className="text-xs text-slate-400 mb-1">Status</p>
                  <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded-md text-xs font-semibold uppercase tracking-wide">
                    {assessment.status}
                  </span>
                </div>
              </div>

              <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-2">
                <FileText className="text-blue-600" size={24} />
              </div>

              <div className="flex items-center gap-3">
                <div>
                  <p className="text-xs text-slate-500">Assessment</p>
                  <h4 className="font-semibold text-sm text-slate-800">
                    {assessment.title || "Untitled Assessment"}
                  </h4>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="text-orange-500" size={18} />
                <div>
                  <p className="text-xs text-slate-500">Duration</p>
                  <h4 className="font-semibold text-sm text-slate-800">
                    {assessment.duration} mins
                  </h4>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Award className="text-green-600" size={18} />
                <div>
                  <p className="text-xs text-slate-500">Passing Score</p>
                  <h4 className="font-semibold text-sm text-slate-800">
                    {assessment.passingScore}%
                  </h4>
                </div>
              </div>

              {assessment.deadline && (
                <div className="flex items-center gap-3">
                  <Calendar className="text-purple-600" size={18} />
                  <div>
                    <p className="text-xs text-slate-500">Deadline</p>
                    <h4 className="font-semibold text-sm text-slate-800">
                      {assessment.deadline}
                    </h4>
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-slate-100 flex justify-between items-center">
                <div>
                  <p className="text-xs text-slate-500">Selected Questions</p>
                  <h3 className="text-2xl font-bold text-blue-600 mt-0.5">
                    {selectedQuestions.length}
                  </h3>
                </div>

                <div>
                  <p className="text-xs text-slate-500 text-right">Total Marks</p>
                  <h3 className="text-2xl font-bold text-emerald-600 mt-0.5 text-right">
                    {totalMarks}
                  </h3>
                </div>
              </div>
            </div>
          </div>

          {/* Configuration Stats Summary Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="font-bold mb-4 text-slate-800">
              Live Configuration Stats
            </h2>

            <div className="space-y-3 text-sm text-slate-600">
              <div className="flex justify-between pb-1 border-b border-slate-50">
                <span>Questions Added</span>
                <span className="font-semibold text-slate-900">{selectedQuestions.length}</span>
              </div>

              <div className="flex justify-between pb-1 border-b border-slate-50">
                <span>Maximum Score</span>
                <span className="font-semibold text-slate-900">{totalMarks}</span>
              </div>

              <div className="flex justify-between pb-1 border-b border-slate-50">
                <span>Target Passing Condition</span>
                <span className="font-semibold text-slate-900">
                  {Math.round((totalMarks * assessment.passingScore) / 100)} Marks ({assessment.passingScore}%)
                </span>
              </div>

              <div className="flex justify-between pb-2 border-b border-slate-100">
                <span>Allocated Time</span>
                <span className="font-semibold text-slate-900">{assessment.duration} mins</span>
              </div>

              {/* Live Difficulty Counter Breakdown */}
              <div className="pt-1 space-y-2 text-xs text-slate-500 border-b border-slate-100 pb-3">
                <p className="font-medium text-slate-400 text-[11px] uppercase tracking-wider mb-1">Difficulty Breakdown</p>
                <div className="flex justify-between">
                  <span>Easy Questions</span>
                  <span className="font-medium text-slate-700">
                    {selectedQuestions.filter(q => q.difficulty === "Easy").length}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Medium Questions</span>
                  <span className="font-medium text-slate-700">
                    {selectedQuestions.filter(q => q.difficulty === "Medium").length}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Hard Questions</span>
                  <span className="font-medium text-slate-700">
                    {selectedQuestions.filter(q => q.difficulty === "Hard").length}
                  </span>
                </div>
              </div>

              {/* Dynamic Format/Type Breakdown Distribution */}
              <div className="pt-1 space-y-2 text-xs text-slate-500">
                <p className="font-medium text-slate-400 text-[11px] uppercase tracking-wider mb-1">Question Type Distribution</p>
                <div className="flex justify-between">
                  <span>MCQ Format</span>
                  <span className="font-medium text-slate-700">
                    {selectedQuestions.filter(q => q.type === "MCQ").length}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Short Answer Format</span>
                  <span className="font-medium text-slate-700">
                    {selectedQuestions.filter(q => q.type === "Short Answer").length}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Coding Tasks</span>
                  <span className="font-medium text-slate-700">
                    {selectedQuestions.filter(q => q.type === "Coding").length}
                  </span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddAssessment;