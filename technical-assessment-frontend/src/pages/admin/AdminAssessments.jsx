import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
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
  FileText,
  PlayCircle,
  FileEdit,
  CheckCircle2
} from "lucide-react";

const AssessmentsContent = () => {
  const navigate = useNavigate();

  // Active Menu State for Three Dots dropdown
  const [activeMenuId, setActiveMenuId] = useState(null);

  // Filter States
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedRole, setSelectedRole] = useState("");

  const assessmentList = [
    { id: "AST-001", title: "Frontend Developer Test", role: "Frontend Developer", category: "Web Development", questions: 25, duration: "60 mins", status: "Completed", date: "Jun 24, 2026", initial: "FD", color: "bg-blue-50 text-blue-600" },
    { id: "AST-002", title: "React Advanced Assessment", role: "React Developer", category: "Frontend", questions: 30, duration: "75 mins", status: "Ongoing", date: "Jun 23, 2026", initial: "RA", color: "bg-emerald-50 text-emerald-600" }
  ];

  // Dynamic values extracted from the list
  const categories = [...new Set(assessmentList.map(item => item.category))];
  const roles = [...new Set(assessmentList.map(item => item.role))];

  // Filter Logic Implementation
  const filteredAssessments = assessmentList.filter((item) => {
    const matchesSearch = 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesStatus = selectedStatus ? item.status === selectedStatus : true;
    const matchesCategory = selectedCategory ? item.category === selectedCategory : true;
    const matchesRole = selectedRole ? item.role === selectedRole : true;

    return matchesSearch && matchesStatus && matchesCategory && matchesRole;
  });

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
          <button
            onClick={() => navigate("/admin/assessments/add")}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition shadow-2xs"
          >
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
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">4</h2>
            <p className="text-xs font-semibold text-slate-900 mt-0.5">Total Assessments</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-blue-50/70 flex items-center justify-center shrink-0">
            <FileText size={18} className="text-blue-600" />
          </div>
        </div>

        {/* Ongoing Assessments */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">1</h2>
            <p className="text-xs font-semibold text-slate-900 mt-0.5">Ongoing Assessments</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-emerald-50/70 flex items-center justify-center shrink-0">
            <PlayCircle size={18} className="text-emerald-600" />
          </div>
        </div>

        {/* Draft Assessments */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">2</h2>
            <p className="text-xs font-semibold text-slate-900 mt-0.5">Draft Assessments</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-purple-50/70 flex items-center justify-center shrink-0">
            <FileEdit size={18} className="text-purple-600" />
          </div>
        </div>

        {/* Completed Assessments */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">1</h2>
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
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by assessment name, role or category..."
            className="w-full pl-8 pr-3 py-1.5 bg-slate-50/50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:bg-white focus:border-blue-500 placeholder-slate-400 text-slate-700 font-medium transition-all"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 font-medium cursor-pointer hover:bg-slate-50 focus:outline-none"
          >
            <option value="">All Status</option>
            <option value="Ongoing">Ongoing</option>
            <option value="Draft">Draft</option>
            <option value="Completed">Completed</option>
          </select>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 font-medium cursor-pointer hover:bg-slate-50 focus:outline-none"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 font-medium cursor-pointer hover:bg-slate-50 focus:outline-none"
          >
            <option value="">All Roles</option>
            {roles.map((role) => (
              <option key={role} value={role}>{role}</option>
            ))}
          </select>

          <div className="h-5 w-px bg-slate-200/60 mx-0.5"></div>

          <button className="flex items-center gap-1 px-2.5 py-1.5 border border-slate-200 text-xs font-medium text-slate-600 rounded-lg bg-white hover:bg-slate-50 transition-colors">
            <Filter size={12} className="text-slate-400" />
            Filter
          </button>
          <button
            onClick={() => {
              setSearchTerm("");
              setSelectedStatus("");
              setSelectedCategory("");
              setSelectedRole("");
            }}
            className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 px-1 py-1.5 transition-colors"
          >
            <RotateCcw size={12} />
            Reset
          </button>
        </div>
      </div>

      {/* Assessment Table Container */}
      <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-visible">
        <div className="p-3.5 border-b border-slate-100">
          <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Assessment List</h2>
        </div>

        <div className="overflow-visible">
          <table className="w-full text-left text-xs relative">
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
            <tbody className="divide-y divide-slate-100 pb-40">
              {filteredAssessments.map((item, i) => (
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
                      <button
                        onClick={() => navigate(`/admin/assessments/${item.id}`, { state: { assessment: item } })}
                        className="p-1 text-slate-900 hover:text-black border border-slate-200 bg-slate-50/50 rounded-md transition shadow-3xs"
                      >
                        <Eye size={12} />
                      </button>
                      <button
                        onClick={() => navigate(`/admin/assessments/${item.id}/edit`, { state: { assessment: item } })}
                        className="p-1 text-slate-900 hover:text-black border border-slate-200 bg-slate-50/50 rounded-md transition shadow-3xs"
                      >
                        <Edit2 size={12} />
                      </button>
                      
                      {/* Context Menu Dropdown */}
                      <div className="relative z-[99999]">
                        <button
                          onClick={() => setActiveMenuId(activeMenuId === item.id ? null : item.id)}
                          className="p-1 text-slate-900 hover:text-black transition"
                        >
                          <MoreVertical size={13} />
                        </button>

                        {activeMenuId === item.id && (
                          <>
                            {/* Backdrop overlay layer to intercept clicks outside the menu */}
                            <div
                              className="fixed inset-0 z-40"
                              onClick={() => setActiveMenuId(null)}
                            />

                            {/* Menu Container */}
                            <div className="absolute right-0 bottom-8 bg-white border border-slate-200 rounded-xl shadow-lg w-44 z-[99999] text-left py-1 overflow-hidden">
                              <button
                                onClick={() => {
                                  setActiveMenuId(null);
                                  navigate(`/admin/assessments/${item.id}`, { state: { assessment: item } });
                                }}
                                className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 transition-colors"
                              >
                                View Details
                              </button>

                              <button
                                onClick={() => {
                                  setActiveMenuId(null);
                                  navigate(`/admin/assessments/${item.id}/edit`, { state: { assessment: item } });
                                }}
                                className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 transition-colors"
                              >
                                Edit Assessment
                              </button>

                              <button
                                onClick={() => {
                                  setActiveMenuId(null);
                                  // Your custom deletion logic
                                }}
                                className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition-colors"
                              >
                                Delete Assessment
                              </button>
                            </div>
                          </>
                        )}
                      </div>

                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AssessmentsContent;