import React, { useState, useMemo, useCallback } from "react";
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

// Memoized Table Row for optimal rendering isolation
const AssessmentRow = React.memo(({ item, onNavigate, activeMenuId, setActiveMenuId }) => {
  const isMenuOpen = activeMenuId === item.id;

  return (
    <tr className="hover:bg-slate-50/40 transition-colors">
      <td className="py-3 px-4">
        <div className="flex items-center gap-2.5">
          <div className={`w-7 h-7 rounded-lg font-bold text-[10px] flex items-center justify-center shrink-0 ${item.color}`} aria-hidden="true">
            {item.initial}
          </div>
          <div>
            <p className="font-semibold text-slate-800 text-xs leading-tight">{item.title}</p>
            <p className="text-[10px] text-slate-400 font-medium mt-0.5">ID: {item.id}</p>
          </div>
        </div>
      </td>
      <td className="py-3 px-4 text-slate-600 font-medium whitespace-nowrap">{item.role}</td>
      <td className="py-3 px-4 text-slate-500 whitespace-nowrap">{item.category}</td>
      <td className="py-3 px-4 text-slate-600 font-medium">{item.questions}</td>
      <td className="py-3 px-4 text-slate-500 whitespace-nowrap">{item.duration}</td>
      <td className="py-3 px-4">
        <span 
          className={`font-semibold px-2 py-0.5 rounded text-[10px] inline-flex items-center gap-1 ${
            item.status === "Ongoing" 
              ? "bg-emerald-50 text-emerald-600" 
              : item.status === "Completed"
              ? "bg-blue-50 text-blue-600"
              : "bg-purple-50 text-purple-600"
          }`}
        >
          <span className={`w-1 h-1 rounded-full ${item.status === "Ongoing" ? "bg-emerald-500" : item.status === "Completed" ? "bg-blue-500" : "bg-purple-400"}`} aria-hidden="true"></span>
          {item.status}
        </span>
      </td>
      <td className="py-3 px-4 text-slate-500 font-medium whitespace-nowrap">{item.date}</td>
      <td className="py-3 px-4 text-right">
        <div className="flex items-center justify-end gap-1">
          <button
            onClick={() => onNavigate(`/admin/assessments/${item.id}`, item)}
            className="p-1 text-slate-700 hover:text-black hover:bg-slate-100 border border-slate-200 bg-white rounded-md transition shadow-2xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
            aria-label={`View details for ${item.title}`}
          >
            <Eye size={12} />
          </button>
          <button
            onClick={() => onNavigate(`/admin/assessments/${item.id}/edit`, item)}
            className="p-1 text-slate-700 hover:text-black hover:bg-slate-100 border border-slate-200 bg-white rounded-md transition shadow-2xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
            aria-label={`Edit ${item.title}`}
          >
            <Edit2 size={12} />
          </button>
          
          <div className="relative">
            <button
              onClick={() => setActiveMenuId(isMenuOpen ? null : item.id)}
              className="p-1 text-slate-700 hover:text-black hover:bg-slate-100 rounded-md transition focus:ring-2 focus:ring-blue-500 focus:outline-none"
              aria-label={`More actions for ${item.title}`}
              aria-expanded={isMenuOpen}
              aria-haspopup="true"
            >
              <MoreVertical size={13} />
            </button>

            {isMenuOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setActiveMenuId(null)} />
                <div className="absolute right-0 bottom-8 bg-white border border-slate-200 rounded-xl shadow-lg w-44 z-50 text-left py-1 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-150">
                  <button
                    onClick={() => {
                      setActiveMenuId(null);
                      onNavigate(`/admin/assessments/${item.id}`, item);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 text-xs transition-colors focus:bg-slate-50 focus:outline-none"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => {
                      setActiveMenuId(null);
                      onNavigate(`/admin/assessments/${item.id}/edit`, item);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 text-xs transition-colors focus:bg-slate-50 focus:outline-none"
                  >
                    Edit Assessment
                  </button>
                  <button
                    onClick={() => {
                      setActiveMenuId(null);
                    }}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 text-xs transition-colors focus:bg-red-50 focus:outline-none"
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
  );
});

AssessmentRow.displayName = "AssessmentRow";

// Memoized Mobile Card Component for Viewports < 768px
const AssessmentMobileCard = React.memo(({ item, onNavigate, activeMenuId, setActiveMenuId }) => {
  const isMenuOpen = activeMenuId === item.id;

  return (
    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className={`w-8 h-8 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 ${item.color}`} aria-hidden="true">
            {item.initial}
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 text-sm leading-tight">{item.title}</h3>
            <p className="text-[10px] text-slate-400 font-medium mt-0.5">ID: {item.id}</p>
          </div>
        </div>
        <span 
          className={`font-semibold px-2 py-0.5 rounded text-[10px] inline-flex items-center gap-1 shrink-0 ${
            item.status === "Ongoing" ? "bg-emerald-50 text-emerald-600" : item.status === "Completed" ? "bg-blue-50 text-blue-600" : "bg-purple-50 text-purple-600"
          }`}
        >
          {item.status}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-y-2 gap-x-4 border-t border-b border-slate-100 py-2 text-[11px]">
        <div>
          <span className="text-slate-400 block font-medium">Role</span>
          <span className="text-slate-700 font-semibold">{item.role}</span>
        </div>
        <div>
          <span className="text-slate-400 block font-medium">Category</span>
          <span className="text-slate-600">{item.category}</span>
        </div>
        <div>
          <span className="text-slate-400 block font-medium">Questions</span>
          <span className="text-slate-700 font-semibold">{item.questions} Qs</span>
        </div>
        <div>
          <span className="text-slate-400 block font-medium">Duration</span>
          <span className="text-slate-600">{item.duration}</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] pt-1">
        <div className="text-slate-400 font-medium">
          Created: <span className="text-slate-600 font-semibold">{item.date}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onNavigate(`/admin/assessments/${item.id}`, item)}
            className="px-2.5 py-1 text-slate-700 hover:bg-slate-50 border border-slate-200 bg-white rounded-md font-medium transition"
          >
            View
          </button>
          <button
            onClick={() => onNavigate(`/admin/assessments/${item.id}/edit`, item)}
            className="px-2.5 py-1 text-slate-700 hover:bg-slate-50 border border-slate-200 bg-white rounded-md font-medium transition"
          >
            Edit
          </button>
        </div>
      </div>
    </div>
  );
});

AssessmentMobileCard.displayName = "AssessmentMobileCard";

const AssessmentsContent = () => {
  const navigate = useNavigate();

  const [activeMenuId, setActiveMenuId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedRole, setSelectedRole] = useState("");

  const assessmentList = useMemo(() => [
    { id: "AST-001", title: "Frontend Developer Test", role: "Frontend Developer", category: "Web Development", questions: 25, duration: "60 mins", status: "Completed", date: "Jun 24, 2026", initial: "FD", color: "bg-blue-50 text-blue-600" },
    { id: "AST-002", title: "React Advanced Assessment", role: "React Developer", category: "Frontend", questions: 30, duration: "75 mins", status: "Ongoing", date: "Jun 23, 2026", initial: "RA", color: "bg-emerald-50 text-emerald-600" }
  ], []);

  const categories = useMemo(() => [...new Set(assessmentList.map(item => item.category))], [assessmentList]);
  const roles = useMemo(() => [...new Set(assessmentList.map(item => item.role))], [assessmentList]);

  const filteredAssessments = useMemo(() => {
    const lowerSearch = searchTerm.toLowerCase().trim();
    return assessmentList.filter((item) => {
      const matchesSearch = !lowerSearch || 
        item.title.toLowerCase().includes(lowerSearch) ||
        item.role.toLowerCase().includes(lowerSearch) ||
        item.category.toLowerCase().includes(lowerSearch);
        
      const matchesStatus = !selectedStatus || item.status === selectedStatus;
      const matchesCategory = !selectedCategory || item.category === selectedCategory;
      const matchesRole = !selectedRole || item.role === selectedRole;

      return matchesSearch && matchesStatus && matchesCategory && matchesRole;
    });
  }, [assessmentList, searchTerm, selectedStatus, selectedCategory, selectedRole]);

  const handleNavigation = useCallback((path, item) => {
    navigate(path, { state: { assessment: item } });
  }, [navigate]);

  const handleResetFilters = useCallback(() => {
    setSearchTerm("");
    setSelectedStatus("");
    setSelectedCategory("");
    setSelectedRole("");
  }, []);

  return (
    <main className="p-3 sm:p-4 pt-1 space-y-4 w-full bg-[#F8FAFC] font-sans antialiased text-slate-900">
      {/* Upper Action Main Toolbar */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        <div>
          <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight">Assessments</h1>
          <p className="text-slate-500 text-xs mt-0.5">
            Create, manage and monitor all assessments
          </p>
        </div>
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button 
            className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 bg-white rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-50 transition shadow-2xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
            aria-label="Export assessment reports menu"
          >
            <Download size={13} className="text-slate-400" aria-hidden="true" />
            <span>Export</span>
            <ChevronDown size={11} className="text-slate-400" aria-hidden="true" />
          </button>
          <button
            onClick={() => navigate("/admin/assessments/add")}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition shadow-2xs focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
          >
            <Plus size={14} aria-hidden="true" />
            <span>Add Assessment</span>
          </button>
        </div>
      </div>

      {/* Analytics Metric Highlights Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white rounded-xl sm:rounded-2xl p-4 border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-3xl font-bold text-slate-900 tracking-tight block">4</span>
            <p className="text-xs font-semibold text-slate-500 mt-0.5">Total Assessments</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center shrink-0" aria-hidden="true">
            <FileText size={18} className="text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl sm:rounded-2xl p-4 border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-3xl font-bold text-slate-900 tracking-tight block">1</span>
            <p className="text-xs font-semibold text-slate-500 mt-0.5">Ongoing Assessments</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0" aria-hidden="true">
            <PlayCircle size={18} className="text-emerald-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl sm:rounded-2xl p-4 border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-3xl font-bold text-slate-900 tracking-tight block">2</span>
            <p className="text-xs font-semibold text-slate-500 mt-0.5">Draft Assessments</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-purple-50 flex items-center justify-center shrink-0" aria-hidden="true">
            <FileEdit size={18} className="text-purple-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl sm:rounded-2xl p-4 border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-3xl font-bold text-slate-900 tracking-tight block">1</span>
            <p className="text-xs font-semibold text-slate-500 mt-0.5">Completed Assessments</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-orange-50 flex items-center justify-center shrink-0" aria-hidden="true">
            <CheckCircle2 size={18} className="text-orange-500" />
          </div>
        </div>
      </div>

      {/* Navigation Filter Options Ribbon */}
      <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-3xs flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="relative w-full lg:max-w-sm">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            id="assessment-search"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by assessment name, role or category..."
            className="w-full pl-8 pr-3 py-1.5 bg-slate-50/50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-slate-400 text-slate-700 font-medium transition-all"
            aria-label="Search by name, role or category"
          />
        </div>

        <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 w-full lg:w-auto">
          <select
            id="status-filter"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 font-medium cursor-pointer hover:bg-slate-50 focus:outline-none focus:ring-1 focus:ring-blue-500"
            aria-label="Filter assessments by status"
          >
            <option value="">All Status</option>
            <option value="Ongoing">Ongoing</option>
            <option value="Draft">Draft</option>
            <option value="Completed">Completed</option>
          </select>

          <select
            id="category-filter"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 font-medium cursor-pointer hover:bg-slate-50 focus:outline-none focus:ring-1 focus:ring-blue-500"
            aria-label="Filter assessments by category"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <select
            id="role-filter"
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 font-medium cursor-pointer hover:bg-slate-50 focus:outline-none focus:ring-1 focus:ring-blue-500 col-span-2 sm:col-span-1"
            aria-label="Filter assessments by professional role"
          >
            <option value="">All Roles</option>
            {roles.map((role) => (
              <option key={role} value={role}>{role}</option>
            ))}
          </select>

          <div className="hidden sm:block h-5 w-px bg-slate-200 mx-1"></div>

          <div className="flex gap-1.5 col-span-2 sm:col-span-1 w-full justify-end">
            <button className="flex-1 sm:flex-initial flex items-center justify-center gap-1 px-2.5 py-1.5 border border-slate-200 text-xs font-medium text-slate-600 rounded-lg bg-white hover:bg-slate-50 transition-colors focus:ring-1 focus:ring-blue-500 focus:outline-none">
              <Filter size={12} className="text-slate-400" aria-hidden="true" />
              <span>Filter</span>
            </button>
            <button
              onClick={handleResetFilters}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 px-2 py-1.5 transition-colors focus:ring-1 focus:ring-blue-500 focus:outline-none"
            >
              <RotateCcw size={12} aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Assessment Presentation Container */}
      <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Assessment List</h2>
        </div>

        {/* Responsive Layout Switching Logic */}
        {/* Desktop View Table: Evaluates from md (768px) and upwards */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] text-slate-400 text-[10px] font-bold uppercase tracking-wider border-b border-slate-100">
              <tr>
                <th scope="col" className="py-3 px-4">Assessment</th>
                <th scope="col" className="py-3 px-4">Role</th>
                <th scope="col" className="py-3 px-4">Category</th>
                <th scope="col" className="py-3 px-4">Questions</th>
                <th scope="col" className="py-3 px-4">Duration</th>
                <th scope="col" className="py-3 px-4">Status</th>
                <th scope="col" className="py-3 px-4">Created On</th>
                <th scope="col" className="py-3 px-4 text-right text-slate-900 font-bold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAssessments.length > 0 ? (
                filteredAssessments.map((item) => (
                  <AssessmentRow
                    key={item.id}
                    item={item}
                    onNavigate={handleNavigation}
                    activeMenuId={activeMenuId}
                    setActiveMenuId={setActiveMenuId}
                  />
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center py-8 text-slate-400 font-medium">
                    No assessments matched your selected filter configuration.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile / Tablet Grid Card Layout: Evaluates below md (768px) */}
        <div className="block md:hidden p-3 bg-slate-50/50 space-y-3">
          {filteredAssessments.length > 0 ? (
            filteredAssessments.map((item) => (
              <AssessmentMobileCard
                key={item.id}
                item={item}
                onNavigate={handleNavigation}
                activeMenuId={activeMenuId}
                setActiveMenuId={setActiveMenuId}
              />
            ))
          ) : (
            <div className="text-center py-6 text-slate-400 font-medium text-xs bg-white rounded-xl p-4 border border-slate-200">
              No assessments matched your selected filter configuration.
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default AssessmentsContent;