import React from "react";
import {
  Download,
  ChevronDown,
  Plus,
  Search,
  Filter,
  RotateCcw,
  Eye,
  Edit2,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  FileText,
  PlayCircle,
  FileEdit,
  CheckCircle2
} from "lucide-react";

const AssessmentsContent = () => {
  const assessmentList = [
    { id: "AST-001", title: "Frontend Developer Test", role: "Frontend Developer", category: "Web Development", questions: 25, duration: "60 mins", status: "Ongoing", date: "Jun 24, 2026", initial: "FD", color: "bg-blue-50 text-blue-600" },
    { id: "AST-002", title: "React Advanced Assessment", role: "React Developer", category: "Frontend", questions: 30, duration: "75 mins", status: "Ongoing", date: "Jun 23, 2026", initial: "RA", color: "bg-emerald-50 text-emerald-600" },
    { id: "AST-003", title: "JavaScript Fundamentals", role: "JavaScript Developer", category: "Programming", questions: 20, duration: "45 mins", status: "Draft", date: "Jun 22, 2026", initial: "JS", color: "bg-purple-50 text-purple-600" },
    { id: "AST-004", title: "Python Programming Test", role: "Python Developer", category: "Programming", questions: 25, duration: "60 mins", status: "Ongoing", date: "Jun 21, 2026", initial: "PY", color: "bg-orange-50 text-orange-600" },
    { id: "AST-005", title: "UI/UX Design Assessment", role: "UI/UX Designer", category: "Design", questions: 20, duration: "50 mins", status: "Completed", date: "Jun 20, 2026", initial: "UI", color: "bg-teal-50 text-teal-600" },
    { id: "AST-006", title: "Backend Developer Test", role: "Backend Developer", category: "Backend", questions: 30, duration: "90 mins", status: "Completed", date: "Jun 19, 2026", initial: "BE", color: "bg-amber-50 text-amber-600" },
    { id: "AST-007", title: "Data Structures & Algorithms", role: "Software Engineer", category: "Programming", questions: 35, duration: "90 mins", status: "Draft", date: "Jun 18, 2026", initial: "DS", color: "bg-pink-50 text-pink-600" },
    { id: "AST-008", title: "QA Automation Assessment", role: "QA Engineer", category: "Testing", questions: 25, duration: "60 mins", status: "Ongoing", date: "Jun 17, 2026", initial: "QA", color: "bg-sky-50 text-sky-600" },
  ];

  return (
    <div className="p-4 pt-1 space-y-3 w-full bg-[#F8FAFC] font-sans antialiased">
      {/* Upper Action Main Toolbar */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 tracking-tight">Assessments</h1>
          <p className="text-slate-400 text-[11px] font-medium mt-0">
            Create, manage and monitor all assessments
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 bg-white rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-50 transition shadow-2xs">
            <Download size={13} className="text-slate-400" />
            Export
            <ChevronDown size={11} className="text-slate-400 ml-0.5" />
          </button>
          <button className="flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition shadow-2xs">
            <Plus size={14} />
            Add Assessment
          </button>
        </div>
      </div>

      {/* Analytics Metric Highlights Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-1">
        {/* Total Assessments */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">342</h2>
            <p className="text-xs font-semibold text-slate-900 mt-0.5">Total Assessments</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-blue-50/70 flex items-center justify-center shrink-0">
            <FileText size={18} className="text-blue-600" />
          </div>
        </div>

        {/* Ongoing Assessments */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">68</h2>
            <p className="text-xs font-semibold text-slate-900 mt-0.5">Ongoing Assessments</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-emerald-50/70 flex items-center justify-center shrink-0">
            <PlayCircle size={18} className="text-emerald-600" />
          </div>
        </div>

        {/* Draft Assessments */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">132</h2>
            <p className="text-xs font-semibold text-slate-900 mt-0.5">Draft Assessments</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-purple-50/70 flex items-center justify-center shrink-0">
            <FileEdit size={18} className="text-purple-600" />
          </div>
        </div>

        {/* Completed Assessments */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">142</h2>
            <p className="text-xs font-semibold text-slate-900 mt-0.5">Completed Assessments</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-orange-50/70 flex items-center justify-center shrink-0">
            <CheckCircle2 size={18} className="text-orange-500" />
          </div>
        </div>
      </div>

      {/* Navigation Filter Options Ribbon */}
      <div className="bg-white p-2 rounded-xl border border-slate-200/60 shadow-3xs flex flex-wrap items-center justify-between gap-2">
        <div className="relative flex-1 min-w-[240px] max-w-sm">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by assessment name, role or category..."
            className="w-full pl-8 pr-3 py-1.5 bg-slate-50/50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:bg-white focus:border-blue-500 placeholder-slate-400 text-slate-700 font-medium transition-all"
          />
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center justify-between gap-4 px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-700 cursor-pointer hover:bg-slate-50">
            <span>All Status</span>
            <ChevronDown size={12} className="text-slate-400" />
          </div>
          <div className="flex items-center justify-between gap-4 px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-700 cursor-pointer hover:bg-slate-50">
            <span>All Categories</span>
            <ChevronDown size={12} className="text-slate-400" />
          </div>
          <div className="flex items-center justify-between gap-4 px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-700 cursor-pointer hover:bg-slate-50">
            <span>All Roles</span>
            <ChevronDown size={12} className="text-slate-400" />
          </div>

          <div className="h-5 w-px bg-slate-200/60 mx-0.5"></div>

          <button className="flex items-center gap-1 px-2.5 py-1.5 border border-slate-200 text-xs font-medium text-slate-600 rounded-lg bg-white hover:bg-slate-50 transition-colors">
            <Filter size={12} className="text-slate-400" />
            Filter
          </button>
          <button className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 px-1 py-1.5 transition-colors">
            <RotateCcw size={12} />
            Reset
          </button>
        </div>
      </div>

      {/* Assessment Table Container */}
      <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
        <div className="p-3.5 border-b border-slate-100">
          <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Assessment List</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] text-slate-400 text-[10px] font-bold uppercase tracking-wider border-b border-slate-100">
              <tr>
                <th className="py-2.5 px-4">Assessment</th>
                <th className="py-2.5 px-4">Role</th>
                <th className="py-2.5 px-4">Category</th>
                <th className="py-2.5 px-4">Questions</th>
                <th className="py-2.5 px-4">Duration</th>
                <th className="py-2.5 px-4">Status</th>
                <th className="py-2.5 px-4">Created On</th>
                <th className="py-2.5 px-4 text-right text-slate-900 font-bold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {assessmentList.map((item, i) => (
                <tr key={i} className="hover:bg-slate-50/40 transition-colors">
                  <td className="py-2.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-7 h-7 rounded-lg font-bold text-[10px] flex items-center justify-center shrink-0 ${item.color}`}>
                        {item.initial}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800 text-xs leading-tight">{item.title}</p>
                        <p className="text-[10px] text-slate-400 font-medium mt-0.5">ID: {item.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-2.5 px-4 text-slate-600 font-medium">{item.role}</td>
                  <td className="py-2.5 px-4 text-slate-500">{item.category}</td>
                  <td className="py-2.5 px-4 text-slate-600 font-medium">{item.questions}</td>
                  <td className="py-2.5 px-4 text-slate-500">{item.duration}</td>
                  <td className="py-2.5 px-4">
                    <span 
                      className={`font-semibold px-2 py-0.5 rounded text-[10px] inline-flex items-center gap-1 ${
                        item.status === "Ongoing" 
                          ? "bg-emerald-50 text-emerald-600" 
                          : item.status === "Completed"
                          ? "bg-blue-50 text-blue-600"
                          : "bg-purple-50 text-purple-600"
                      }`}
                    >
                      <span className={`w-1 h-1 rounded-full ${item.status === "Ongoing" ? "bg-emerald-500" : item.status === "Completed" ? "bg-blue-500" : "bg-purple-400"}`}></span>
                      {item.status}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-slate-500 font-medium whitespace-nowrap">
                    {item.date}
                  </td>
                  <td className="py-2.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1 text-slate-900 hover:text-black border border-slate-200 bg-slate-50/50 rounded-md transition shadow-3xs">
                        <Eye size={12} />
                      </button>
                      <button className="p-1 text-slate-900 hover:text-black border border-slate-200 bg-slate-50/50 rounded-md transition shadow-3xs">
                        <Edit2 size={12} />
                      </button>
                      <button className="p-1 text-slate-900 hover:text-black transition">
                        <MoreVertical size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Dynamic Pagination Controls Footer */}
        <div className="px-4 py-2.5 bg-white border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-medium">
          <p>Showing 1 to 8 of 342 assessments</p>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-0.5">
              <button className="p-1 rounded-md text-slate-300 hover:text-slate-500 transition">
                <ChevronLeft size={13} />
              </button>
              <button className="w-5 h-5 rounded-md bg-blue-600 text-white font-bold flex items-center justify-center text-[10px]">1</button>
              <button className="w-5 h-5 rounded-md text-slate-600 hover:bg-slate-50 font-semibold flex items-center justify-center text-[10px]">2</button>
              <button className="w-5 h-5 rounded-md text-slate-600 hover:bg-slate-50 font-semibold flex items-center justify-center text-[10px]">3</button>
              <span className="px-1 text-[9px] tracking-widest text-slate-300">...</span>
              <button className="w-5 h-5 rounded-md text-slate-600 hover:bg-slate-50 font-semibold flex items-center justify-center text-[10px]">43</button>
              <button className="p-1 rounded-md text-slate-400 hover:text-slate-600 transition">
                <ChevronRight size={13} />
              </button>
            </div>

            <div className="flex items-center gap-1 px-2 py-1 bg-white border border-slate-200 rounded-lg font-semibold text-slate-600 cursor-pointer hover:bg-slate-50 text-[11px]">
              <span>10 / page</span>
              <ChevronDown size={11} className="text-slate-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssessmentsContent;