import React from "react";
import {
  Search,
  Plus,
  Download,
  ChevronLeft,
  ChevronRight,
  Filter,
  RotateCcw,
  Edit2,
  MoreVertical,
  FileText,
} from "lucide-react";

const AdminQuestions = () => {
  const questions = [
    {
      id: "Q-001",
      question: "What is the output of console.log(typeof NaN) in JavaScript?",
      assessment: "JavaScript Fundamentals",
      type: "MCQ",
      difficulty: "Easy",
      date: "24 Jun 2026",
    },
    {
      id: "Q-002",
      question: "Explain the Virtual DOM concept in React and its advantages.",
      assessment: "React Advanced",
      type: "Short Answer",
      difficulty: "Medium",
      date: "23 Jun 2026",
    },
    {
      id: "Q-003",
      question: "Write a function to reverse a string without using built-in methods.",
      assessment: "JavaScript Assessment",
      type: "Coding",
      difficulty: "Hard",
      date: "23 Jun 2026",
    },
    {
      id: "Q-004",
      question: "Which of the following is not a JavaScript primitive data type?",
      assessment: "JavaScript Fundamentals",
      type: "MCQ",
      difficulty: "Easy",
      date: "22 Jun 2026",
    },
    {
      id: "Q-005",
      question: "Describe the difference between let, const and var.",
      assessment: "Frontend Developer Test",
      type: "Short Answer",
      difficulty: "Medium",
      date: "21 Jun 2026",
    },
    {
      id: "Q-006",
      question: "Build a function that returns prime numbers between two values.",
      assessment: "Programming Assessment",
      type: "Coding",
      difficulty: "Hard",
      date: "20 Jun 2026",
    },
  ];

  return (
    <div className="px-6 pb-6 pt-0 bg-[#F8FAFC] min-h-screen space-y-2 antialiased font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 -mt-1">
        <div>
          <h1 className="text-3xl font-bold text-[#0F172A] tracking-tight">
            Questions
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Manage and organize all assessment questions
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 transition-colors duration-150">
            <Download size={16} className="text-slate-500" />
            Import Questions
          </button>

          <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white rounded-xl text-sm font-semibold shadow-sm transition-colors duration-150">
            <Plus size={16} />
            Add Question
          </button>
        </div>
      </div>

      {/* Top Section / Metrics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total Questions */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex justify-between items-center">
          <div>
            <h2 className="text-4xl font-bold text-slate-900 tracking-tight">
              1,248
            </h2>
            <p className="text-slate-500 text-sm font-medium mt-1">
              Total Questions
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center border border-blue-100">
            <FileText size={22} className="text-blue-600" />
          </div>
        </div>

        {/* Categories */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <h3 className="font-bold text-sm text-slate-900 tracking-wide uppercase mb-2">
            Categories
          </h3>
          <div className="space-y-2 text-sm text-slate-900">
            <div className="flex justify-between items-center">
              <span>Programming</span>
              <span className="font-semibold text-slate-900 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">15</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Web Development</span>
              <span className="font-semibold text-slate-900 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">12</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Database</span>
              <span className="font-semibold text-slate-900 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">8</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Design</span>
              <span className="font-semibold text-slate-900 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">6</span>
            </div>
          </div>
        </div>

        {/* Difficulty */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <h3 className="font-bold text-sm text-slate-900 tracking-wide uppercase mb-2">
            Difficulty
          </h3>
          <div className="space-y-2 text-sm text-slate-600">
            <div className="flex items-center justify-between">
              <span className="font-medium text-slate-600">Easy</span>
              <span className="font-semibold text-slate-900">24</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-medium text-slate-600">Medium</span>
              <span className="font-semibold text-slate-900">18</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-medium text-slate-600">Hard</span>
              <span className="font-semibold text-slate-900">10</span>
            </div>
          </div>
        </div>

        {/* Question Types */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <h3 className="font-bold text-sm text-slate-900 tracking-wide uppercase mb-2">
            Question Types
          </h3>

          <div className="space-y-2 text-sm text-slate-600">
            <div className="flex justify-between items-center">
              <span>MCQ</span>
              <span className="font-semibold text-slate-900">20</span>
            </div>

            <div className="flex justify-between items-center">
              <span>Short Answer</span>
              <span className="font-semibold text-slate-900">15</span>
            </div>

            <div className="flex justify-between items-center">
              <span>Coding</span>
              <span className="font-semibold text-slate-900">12</span>
            </div>

            <div className="flex justify-between items-center">
              <span>Long Answer</span>
              <span className="font-semibold text-slate-900">8</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[260px]">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Search questions..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 placeholder:text-slate-400 transition-all duration-150"
            />
          </div>

          <select className="px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer">
            <option>All Assessments</option>
          </select>

          <select className="px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer">
            <option>All Difficulty</option>
          </select>

          <select className="px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer">
            <option>All Types</option>
          </select>

          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium border border-slate-200 bg-white text-slate-700 rounded-xl hover:bg-slate-50 transition-colors shadow-sm">
            <Filter size={14} className="text-slate-500" />
            Filter
          </button>

          <button className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">
            <RotateCcw size={14} />
            Reset
          </button>
        </div>
      </div>

      {/* Main Table Container */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <h2 className="font-bold text-base text-slate-900">
            Question Bank
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-slate-500 text-[11px] font-bold uppercase tracking-wider">
                <th className="p-4 pl-6">Question</th>
                <th className="p-4">Assessment</th>
                <th className="p-4">Type</th>
                <th className="p-4">Difficulty</th>
                <th className="p-4">Added On</th>
                <th className="p-4 pr-6 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {questions.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-slate-50/80 transition-colors group"
                >
                  <td className="p-4 pl-6 max-w-xl">
                    <p className="font-semibold text-sm text-slate-800 leading-relaxed group-hover:text-blue-600 transition-colors">
                      {item.question}
                    </p>
                    <p className="text-[11px] font-mono text-slate-400 mt-1 bg-slate-100 inline-block px-1.5 py-0.5 rounded">
                      ID: {item.id}
                    </p>
                  </td>

                  <td className="p-4 text-sm text-slate-600 font-medium">
                    {item.assessment}
                  </td>

                  <td className="p-4">
                    <span className="inline-flex items-center px-2.5 py-1 bg-blue-50 text-blue-700 border border-blue-100 rounded-lg text-xs font-semibold whitespace-nowrap">
                      {item.type}
                    </span>
                  </td>

                  <td className="p-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border whitespace-nowrap ${
                        item.difficulty === "Easy"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                          : item.difficulty === "Medium"
                          ? "bg-amber-50 text-amber-700 border-amber-100"
                          : "bg-rose-50 text-rose-700 border-rose-100"
                      }`}
                    >
                      {item.difficulty}
                    </span>
                  </td>

                  <td className="p-4 text-sm text-slate-500 whitespace-nowrap">
                    {item.date}
                  </td>

                  <td className="p-4 pr-6">
                    <div className="flex justify-end items-center gap-1.5">
                      <button className="p-2 border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50 rounded-lg transition-all shadow-sm">
                        <Edit2 size={13} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all">
                        <MoreVertical size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer Pagination */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 border-t border-slate-100 bg-slate-50/30">
          <p className="text-xs font-medium text-slate-500">
            Showing <span className="text-slate-800">1 to 6</span> of <span className="text-slate-800">1,248</span> questions
          </p>

          <div className="flex items-center gap-1.5">
            <button className="p-1.5 border border-slate-200 rounded-lg bg-white text-slate-500 hover:bg-slate-50 disabled:opacity-40 shadow-sm transition-colors">
              <ChevronLeft size={14} />
            </button>

            <button className="w-7 h-7 flex items-center justify-center bg-blue-600 text-white rounded-lg text-xs font-bold shadow-sm">
              1
            </button>

            <button className="w-7 h-7 flex items-center justify-center border border-slate-200 bg-white text-slate-600 rounded-lg text-xs font-semibold hover:bg-slate-50 transition-colors">
              2
            </button>

            <button className="w-7 h-7 flex items-center justify-center border border-slate-200 bg-white text-slate-600 rounded-lg text-xs font-semibold hover:bg-slate-50 transition-colors">
              3
            </button>

            <span className="px-1 text-slate-400 text-xs font-medium">...</span>

            <button className="w-7 h-7 flex items-center justify-center border border-slate-200 bg-white text-slate-600 rounded-lg text-xs font-semibold hover:bg-slate-50 transition-colors">
              25
            </button>

            <button className="p-1.5 border border-slate-200 rounded-lg bg-white text-slate-500 hover:bg-slate-50 shadow-sm transition-colors">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminQuestions;