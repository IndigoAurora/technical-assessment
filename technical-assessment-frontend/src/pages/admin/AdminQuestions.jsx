import React, { useState, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  Download,
  RotateCcw,
  Edit2,
  MoreVertical,
  FileText,
  Eye,
  Copy,
  Trash2
} from "lucide-react";

// Static Mock Data declared outside component scope to prevent memory allocation recreation on every render pass
const QUESTIONS_DATA = [
  {
    id: "Q-001",
    question: "What is the output of console.log(typeof NaN) in JavaScript?",
    assessment: "JavaScript Fundamentals",
    type: "MCQ",
    difficulty: "Easy",
    usageCount: 2,
    date: "24 Jun 2026",
  },
  {
    id: "Q-002",
    question: "Explain the Virtual DOM concept in React and its advantages.",
    assessment: "React Advanced",
    type: "Short Answer",
    difficulty: "Medium",
    usageCount: 4,
    date: "23 Jun 2026",
  },
  {
    id: "Q-003",
    question: "Write a function to reverse a string without using built-in methods.",
    assessment: "JavaScript Assessment",
    type: "Coding",
    difficulty: "Hard",
    usageCount: 1,
    date: "23 Jun 2026",
  },
  {
    id: "Q-004",
    question: "Which of the following is not a JavaScript primitive data type?",
    assessment: "JavaScript Fundamentals",
    type: "MCQ",
    difficulty: "Easy",
    usageCount: 0,
    date: "22 Jun 2026",
  },
  {
    id: "Q-005",
    question: "Describe the difference between let, const and var.",
    assessment: "Frontend Developer Test",
    type: "Short Answer",
    difficulty: "Medium",
    usageCount: 3,
    date: "21 Jun 2026",
  },
  {
    id: "Q-006",
    question: "Build a function that returns prime numbers between two values.",
    assessment: "Programming Assessment",
    type: "Coding",
    difficulty: "Hard",
    usageCount: 2,
    date: "20 Jun 2026",
  },
];

const AdminQuestions = () => {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAssessment, setSelectedAssessment] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedQuestions, setSelectedQuestions] = useState([]);
  const [activeMenuId, setActiveMenuId] = useState(null);

  // Memoize Assessment categories array extraction
  const assessments = useMemo(() => {
    return [...new Set(QUESTIONS_DATA.map((q) => q.assessment))];
  }, []);

  // Optimized Filtered Questions compute node
  const filteredQuestions = useMemo(() => {
    const cleanSearch = searchTerm.trim().toLowerCase();
    return QUESTIONS_DATA.filter((item) => {
      const matchesSearch = !cleanSearch ||
        item.question.toLowerCase().includes(cleanSearch) ||
        item.assessment.toLowerCase().includes(cleanSearch) ||
        item.id.toLowerCase().includes(cleanSearch);

      const matchesAssessment = !selectedAssessment || item.assessment === selectedAssessment;
      const matchesDifficulty = !selectedDifficulty || item.difficulty === selectedDifficulty;
      const matchesType = !selectedType || item.type === selectedType;

      return matchesSearch && matchesAssessment && matchesDifficulty && matchesType;
    });
  }, [searchTerm, selectedAssessment, selectedDifficulty, selectedType]);

  // Memoize counts tracking logic to eliminate heavy O(N) filtering inside UI layouts
  const metrics = useMemo(() => {
    const difficultyCounts = { Easy: 0, Medium: 0, Hard: 0 };
    const typeCounts = { MCQ: 0, "Short Answer": 0, Coding: 0, "Long Answer": 0 };
    const assessmentCounts = {};

    QUESTIONS_DATA.forEach((q) => {
      if (difficultyCounts[q.difficulty] !== undefined) difficultyCounts[q.difficulty]++;
      if (typeCounts[q.type] !== undefined) typeCounts[q.type]++;
      assessmentCounts[q.assessment] = (assessmentCounts[q.assessment] || 0) + 1;
    });

    return { difficultyCounts, typeCounts, assessmentCounts };
  }, []);

  const isAnyFilterActive = useMemo(() => {
    return !!(selectedAssessment || selectedDifficulty || selectedType || searchTerm.trim());
  }, [selectedAssessment, selectedDifficulty, selectedType, searchTerm]);

  // Memoized stable event handler execution states
  const handleQuestionSelect = useCallback((question) => {
    setSelectedQuestions((prev) => {
      const exists = prev.some((q) => q.id === question.id);
      if (exists) {
        return prev.filter((q) => q.id !== question.id);
      } else {
        return [...prev, question];
      }
    });
  }, []);

  const handleSelectAll = useCallback((e) => {
    if (e.target.checked) {
      setSelectedQuestions(filteredQuestions);
    } else {
      setSelectedQuestions([]);
    }
  }, [filteredQuestions]);

  const handleResetFilters = useCallback(() => {
    setSearchTerm("");
    setSelectedAssessment("");
    setSelectedDifficulty("");
    setSelectedType("");
  }, []);

  const closeDropdown = useCallback(() => {
    setActiveMenuId(null);
  }, []);

  return (
    <main 
      className="px-4 sm:px-6 pb-6 pt-2 bg-[#F8FAFC] min-h-screen space-y-6 antialiased font-sans text-slate-900"
      onClick={closeDropdown}
    >
      {/* Structural Header Section */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
            Questions
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Manage and organize all assessment questions
          </p>
        </div>

        <div className="flex flex-col xs:flex-row items-center gap-3 w-full sm:w-auto">
          <button 
            type="button"
            onClick={() => alert("Import Questions Coming Soon")}
            aria-label="Import questions from external storage files"
            className="flex items-center justify-center gap-2 w-full xs:w-auto px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 focus:ring-2 focus:ring-blue-500/20 transition-colors duration-150"
          >
            <Download size={16} className="text-slate-500" aria-hidden="true" />
            <span>Import Questions</span>
          </button>

          <button 
            type="button"
            onClick={() => navigate("/admin/questions/create")}
            aria-label="Create a brand new question node entry"
            className="flex items-center justify-center gap-2 w-full xs:w-auto px-4 py-2.5 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white rounded-xl text-sm font-semibold shadow-sm focus:ring-2 focus:ring-blue-500/20 transition-colors duration-150"
          >
            <Plus size={16} aria-hidden="true" />
            <span>Add Question</span>
          </button>
        </div>
      </header>

      {/* Metrics Dashboard Layout Area */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" aria-label="Metrics Panels Overview">
        <div 
          onClick={handleResetFilters}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && handleResetFilters()}
          aria-label={`View matching items counter. Currently showing ${filteredQuestions.length} matches.`}
          className={`bg-white rounded-2xl p-5 shadow-sm flex justify-between items-center cursor-pointer border transition-all duration-150 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
            !isAnyFilterActive
              ? "border-blue-500 ring-2 ring-blue-500/5"
              : "border-slate-200 hover:border-blue-300 hover:shadow-md"
          }`}
        >
          <div>
            <span className="text-4xl font-bold text-slate-900 tracking-tight block">
              {filteredQuestions.length}
            </span>
            <p className="text-slate-500 text-sm font-medium mt-1">
              {!isAnyFilterActive ? "Total Questions" : "Filtered Matches"}
            </p>
          </div>
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-colors ${
            !isAnyFilterActive ? "bg-blue-50 border-blue-100" : "bg-slate-50 border-slate-100"
          }`}>
            <FileText size={22} className={!isAnyFilterActive ? "text-blue-600" : "text-slate-500"} aria-hidden="true" />
          </div>
        </div>

        {/* Dynamic Assessments Metric Tracker Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <h2 className="font-bold text-xs text-slate-400 tracking-wider uppercase mb-2">
            Assessments
          </h2>
          <div className="space-y-1 text-sm text-slate-900 max-h-[110px] overflow-y-auto pr-1">
            {assessments.slice(0, 4).map((asm) => {
              const isActive = selectedAssessment === asm;
              return (
                <div
                  key={asm}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedAssessment(isActive ? "" : asm)}
                  onKeyDown={(e) => e.key === 'Enter' && setSelectedAssessment(isActive ? "" : asm)}
                  className={`flex justify-between items-center cursor-pointer px-2 py-1 rounded-lg transition-colors text-xs font-medium outline-none focus-visible:bg-slate-100 ${
                    isActive ? "bg-blue-50 text-blue-700 font-semibold" : "hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  <span className="truncate mr-2">{asm}</span>
                  <span className={`px-1.5 py-0.5 text-[10px] rounded border ${
                    isActive ? "bg-blue-100 border-blue-200 text-blue-800" : "bg-slate-50 border-slate-100 text-slate-600"
                  }`}>
                    {metrics.assessmentCounts[asm] || 0}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Difficulty Matrix Component Block */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <h2 className="font-bold text-xs text-slate-400 tracking-wider uppercase mb-2">
            Difficulty Levels
          </h2>
          <div className="space-y-1 text-sm text-slate-600">
            {["Easy", "Medium", "Hard"].map((level) => {
              const isActive = selectedDifficulty === level;
              return (
                <div 
                  key={level}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedDifficulty(isActive ? "" : level)}
                  onKeyDown={(e) => e.key === 'Enter' && setSelectedDifficulty(isActive ? "" : level)}
                  className={`flex items-center justify-between px-2 py-1 rounded-lg cursor-pointer transition-colors text-xs font-medium outline-none focus-visible:bg-slate-100 ${
                    isActive ? "bg-blue-50 text-blue-700 font-semibold" : "hover:bg-slate-50 text-slate-600"
                  }`}
                >
                  <span>{level}</span>
                  <span className={isActive ? "text-blue-700 font-bold" : "font-semibold text-slate-900"}>
                    {metrics.difficultyCounts[level] || 0}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Question Types Tracker Panel block */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <h2 className="font-bold text-xs text-slate-400 tracking-wider uppercase mb-2">
            Question Formats
          </h2>
          <div className="space-y-1 text-sm text-slate-600">
            {["MCQ", "Short Answer", "Coding", "Long Answer"].map((type) => {
              const isActive = selectedType === type;
              return (
                <div 
                  key={type}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedType(isActive ? "" : type)}
                  onKeyDown={(e) => e.key === 'Enter' && setSelectedType(isActive ? "" : type)}
                  className={`flex justify-between items-center px-2 py-1 rounded-lg cursor-pointer transition-colors text-xs font-medium outline-none focus-visible:bg-slate-100 ${
                    isActive ? "bg-blue-50 text-blue-700 font-semibold" : "hover:bg-slate-50 text-slate-600"
                  }`}
                >
                  <span>{type}</span>
                  <span className={isActive ? "text-blue-700 font-bold" : "font-semibold text-slate-900"}>
                    {metrics.typeCounts[type] || 0}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dynamic Filters Toolbar Container */}
      <section className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm" aria-label="Query Search Controls">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <div className="relative flex-1">
            <label htmlFor="search_input_node" className="sr-only">Search across questions titles or parameters</label>
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="search_input_node"
              type="text"
              placeholder="Search questions by text or catalog ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 placeholder:text-slate-400 transition-all"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label htmlFor="assessment_filter_node" className="sr-only">Filter by assessment title group</label>
              <select 
                id="assessment_filter_node"
                value={selectedAssessment}
                onChange={(e) => setSelectedAssessment(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer"
              >
                <option value="">All Assessments</option>
                {assessments.map((assessment) => (
                  <option key={assessment} value={assessment}>
                    {assessment}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="difficulty_filter_node" className="sr-only">Filter items context by structural difficulty rating</label>
              <select 
                id="difficulty_filter_node"
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer"
              >
                <option value="">All Difficulty</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            <div>
              <label htmlFor="type_filter_node" className="sr-only">Filter elements by response interaction schema design type</label>
              <select 
                id="type_filter_node"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer"
              >
                <option value="">All Types</option>
                <option value="MCQ">MCQ</option>
                <option value="Short Answer">Short Answer</option>
                <option value="Coding">Coding</option>
                <option value="Long Answer">Long Answer</option>
              </select>
            </div>
          </div>

          {isAnyFilterActive && (
            <button 
              type="button"
              onClick={handleResetFilters}
              className="flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors md:ml-auto focus:outline-none focus:underline"
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>
      </section>

      {/* Question Bank Container Module */}
      <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm" aria-label="Question Database Explorer View">
        <div className="p-4 sm:p-5 border-b border-slate-100 bg-slate-50/50">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-bold text-base text-slate-900">
              Question Bank Catalog
            </h2>
            <div className="text-sm font-semibold text-blue-600" aria-live="polite">
              Selected: {selectedQuestions.length} elements
            </div>
          </div>

          {selectedQuestions.length > 0 && (
            <div className="flex flex-wrap items-center gap-3 mt-4">
              <button
                type="button"
                onClick={() =>
                  navigate("/admin/assessments/add", {
                    state: { selectedQuestions },
                  })
                }
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors shadow-sm focus:ring-2 focus:ring-blue-500/20"
              >
                Create Assessment ({selectedQuestions.length})
              </button>
              
              <button
                type="button"
                onClick={() => alert("Bulk deletion feature sequence integrated.")}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors shadow-sm focus:ring-2 focus:ring-red-500/20"
              >
                Delete Selected Block
              </button>
            </div>
          )}
        </div>

        {/* RESPONSIVE LAYOUT ENGINE: Table view for desktop / Cards fallback for mobile */}
        
        {/* Desktop Data Grid Mode */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-slate-500 text-[11px] font-bold uppercase tracking-wider">
                <th className="py-3 px-4 pl-6 w-12">
                  <label htmlFor="select_all_checkbox_root" className="sr-only">Select all matching filter queries elements</label>
                  <input
                    id="select_all_checkbox_root"
                    type="checkbox"
                    className="rounded text-blue-600 focus:ring-blue-500 border-slate-300 w-4 h-4 cursor-pointer"
                    onChange={handleSelectAll}
                    checked={filteredQuestions.length > 0 && selectedQuestions.length === filteredQuestions.length}
                  />
                </th>
                <th className="p-4">Question</th>
                <th className="p-4">Assessment Context</th>
                <th className="p-4">Type</th>
                <th className="p-4">Difficulty</th>
                <th className="p-4">Usage Frequency</th>
                <th className="p-4">Added On</th>
                <th className="p-4 pr-6 text-right">Actions Matrix</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredQuestions.map((item) => {
                const isSelected = selectedQuestions.some((q) => q.id === item.id);
                const isMenuOpen = activeMenuId === item.id;
                
                return (
                  <tr
                    key={item.id}
                    onClick={() => navigate(`/admin/questions/${item.id}`)}
                    className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                  >
                    <td className="py-4 px-4 pl-6" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        aria-label={`Select tracking instance item node references ID ${item.id}`}
                        className="rounded text-blue-600 focus:ring-blue-500 border-slate-300 w-4 h-4 cursor-pointer"
                        checked={isSelected}
                        onChange={() => handleQuestionSelect(item)}
                      />
                    </td>

                    <td className="p-4 max-w-xl">
                      <p 
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/admin/questions/${item.id}`);
                        }}
                        className="font-semibold text-sm text-slate-800 leading-relaxed group-hover:text-blue-600 transition-colors cursor-pointer"
                      >
                        {item.question}
                      </p>
                      <span className="text-[11px] font-mono text-slate-500 mt-1.5 inline-block bg-slate-100 px-2 py-0.5 rounded-md font-medium">
                        ID: {item.id}
                      </span>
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

                    <td className="p-4 text-sm font-semibold text-slate-600">
                      {item.usageCount} times
                    </td>

                    <td className="p-4 text-sm text-slate-500 whitespace-nowrap">
                      {item.date}
                    </td>

                    <td className="p-4 pr-6 relative" onClick={(e) => e.stopPropagation()}>
                      <div className="flex justify-end items-center gap-2">
                        <button
                          type="button"
                          onClick={() => navigate(`/admin/questions/${item.id}`)}
                          aria-label={`View full core details file content from entry block ID ${item.id}`}
                          className="p-2 border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50 rounded-lg transition-all shadow-sm focus:ring-2 focus:ring-blue-500/25"
                        >
                          <Eye size={13} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate(`/admin/questions/${item.id}/edit`)}
                          aria-label={`Modify target structure field properties elements attributes from ID ${item.id}`}
                          className="p-2 border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50 rounded-lg transition-all shadow-sm focus:ring-2 focus:ring-blue-500/25"
                        >
                          <Edit2 size={13} aria-hidden="true" />
                        </button>
                        
                        <div className="relative">
                          <button 
                            type="button"
                            onClick={() => setActiveMenuId(isMenuOpen ? null : item.id)}
                            aria-expanded={isMenuOpen}
                            aria-label={`Open structural actions options drawer block for node ${item.id}`}
                            className={`p-2 rounded-lg transition-all focus:ring-2 focus:ring-blue-500/25 ${
                              isMenuOpen ? "bg-slate-100 text-slate-800" : "text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                            }`}
                          >
                            <MoreVertical size={14} aria-hidden="true" />
                          </button>

                          {isMenuOpen && (
                            <div className="absolute right-0 mt-1.5 w-48 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-50 text-left">
                              <button
                                type="button"
                                onClick={() => { closeDropdown(); navigate(`/admin/questions/${item.id}`); }}
                                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                              >
                                <Eye size={14} className="text-slate-400" aria-hidden="true" />
                                <span>View Details</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => { closeDropdown(); navigate(`/admin/questions/${item.id}/edit`); }}
                                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                              >
                                <Edit2 size={14} className="text-slate-400" aria-hidden="true" />
                                <span>Edit Question</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => { closeDropdown(); navigate(`/admin/questions/${item.id}/edit`); }}
                                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                              >
                                <Copy size={14} className="text-slate-400" aria-hidden="true" />
                                <span>Duplicate Question</span>
                              </button>
                              <div className="h-px bg-slate-100 my-1"></div>
                              <button
                                type="button"
                                onClick={() => { closeDropdown(); alert(`Deleting Question ${item.id}...`); }}
                                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors"
                              >
                                <Trash2 size={14} className="text-red-400" aria-hidden="true" />
                                <span>Delete Question</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Mobile/Tablet Cards Grid Layout System */}
        <div className="block lg:hidden divide-y divide-slate-100 p-3 sm:p-4 bg-slate-50/30">
          {filteredQuestions.map((item) => {
            const isSelected = selectedQuestions.some((q) => q.id === item.id);
            const isMenuOpen = activeMenuId === item.id;

            return (
              <div 
                key={item.id}
                onClick={() => navigate(`/admin/questions/${item.id}`)}
                className="py-4 flex flex-col gap-3 bg-white border border-slate-200/60 p-4 rounded-xl shadow-xs mb-3 last:mb-0 hover:border-blue-400 transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      aria-label={`Select item tracker node ID link references ${item.id}`}
                      className="rounded text-blue-600 focus:ring-blue-500 border-slate-300 w-4.5 h-4.5 cursor-pointer"
                      checked={isSelected}
                      onChange={() => handleQuestionSelect(item)}
                    />
                    <span className="text-xs font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                      {item.id}
                    </span>
                  </div>

                  <div className="relative">
                    <button 
                      type="button"
                      onClick={() => setActiveMenuId(isMenuOpen ? null : item.id)}
                      aria-expanded={isMenuOpen}
                      className="p-1.5 border border-slate-200 rounded-lg text-slate-500"
                    >
                      <MoreVertical size={14} />
                    </button>
                    {isMenuOpen && (
                      <div className="absolute right-0 mt-1 w-44 bg-white border border-slate-200 rounded-xl shadow-lg py-1 z-50">
                        <button
                          type="button"
                          onClick={() => navigate(`/admin/questions/${item.id}`)}
                          className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 block"
                        >
                          View Details
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate(`/admin/questions/${item.id}/edit`)}
                          className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 block"
                        >
                          Edit Question
                        </button>
                        <button
                          type="button"
                          onClick={() => alert(`Deleting ${item.id}`)}
                          className="w-full text-left px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 block"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <p className="font-semibold text-sm text-slate-800 leading-snug hover:text-blue-600 transition-colors">
                    {item.question}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100 mt-1">
                  <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-sm">
                    {item.assessment}
                  </span>
                  <span className="text-xs bg-blue-50 text-blue-700 font-semibold px-2 py-0.5 rounded-sm">
                    {item.type}
                  </span>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-sm ${
                    item.difficulty === "Easy" ? "bg-emerald-50 text-emerald-700" :
                    item.difficulty === "Medium" ? "bg-amber-50 text-amber-700" : "bg-rose-50 text-rose-700"
                  }`}>
                    {item.difficulty}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium">
                  <span>Used: {item.usageCount} times</span>
                  <span>Added: {item.date}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty Search Fallback State Element */}
        {filteredQuestions.length === 0 && (
          <div className="text-center py-12 px-4 text-slate-500 font-medium bg-white" role="status">
            No questions match the current configuration parameters.
          </div>
        )}

        {/* Footer Panel Layout Section */}
        <footer className="flex flex-col xs:flex-row justify-between items-center gap-3 p-4 border-t border-slate-100 bg-slate-50/40">
          <p className="text-xs font-medium text-slate-500 text-center xs:text-left">
            Showing <span className="text-slate-800 font-bold">{filteredQuestions.length}</span> of <span className="text-slate-800 font-bold">{QUESTIONS_DATA.length}</span> total catalog entries
          </p>
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="text-xs font-medium text-slate-400 italic">
              All records updated
            </span>
          </div>
        </footer>
      </section>
    </main>
  );
};

export default AdminQuestions;