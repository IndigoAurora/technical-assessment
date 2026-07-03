import React, { useState } from "react";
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

const AdminQuestions = () => {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAssessment, setSelectedAssessment] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedQuestions, setSelectedQuestions] = useState([]);
  
  // Track which row has its action menu dropdown open
  const [activeMenuId, setActiveMenuId] = useState(null);

  // STEP 1 — Stabilized usage counts inside individual question objects
  const questions = [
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

  const handleQuestionSelect = (question) => {
    const exists = selectedQuestions.find((q) => q.id === question.id);

    if (exists) {
      setSelectedQuestions(
        selectedQuestions.filter((q) => q.id !== question.id)
      );
    } else {
      setSelectedQuestions([...selectedQuestions, question]);
    }
  };

  const assessments = [...new Set(questions.map((q) => q.assessment))];
  
  const getDifficultyCount = (diff) => questions.filter((q) => q.difficulty === diff).length;
  const getTypeCount = (type) => questions.filter((q) => q.type === type).length;
  const getAssessmentCount = (asm) => questions.filter((q) => q.assessment === asm).length;

  const filteredQuestions = questions.filter(
    (item) => {
      const matchesSearch =
        item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.assessment.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.id.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesAssessment = !selectedAssessment || item.assessment === selectedAssessment;
      const matchesDifficulty = !selectedDifficulty || item.difficulty === selectedDifficulty;
      const matchesType = !selectedType || item.type === selectedType;

      return matchesSearch && matchesAssessment && matchesDifficulty && matchesType;
    }
  );

  const isAnyFilterActive = selectedAssessment || selectedDifficulty || selectedType || searchTerm;

  return (
    <div 
      className="px-6 pb-6 pt-0 bg-[#F8FAFC] min-h-screen space-y-2 antialiased font-sans"
      onClick={() => setActiveMenuId(null)} // Closes custom dropdown if user clicks anywhere outside
    >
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
          <button 
            onClick={() => alert("Import Questions Coming Soon")}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 transition-colors duration-150"
          >
            <Download size={16} className="text-slate-500" />
            Import Questions
          </button>

          <button 
            onClick={() => navigate("/admin/questions/create")}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white rounded-xl text-sm font-semibold shadow-sm transition-colors duration-150"
          >
            <Plus size={16} />
            Add Question
          </button>
        </div>
      </div>

      {/* Top Section / Metrics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div 
          onClick={() => {
            setSearchTerm("");
            setSelectedAssessment("");
            setSelectedDifficulty("");
            setSelectedType("");
          }}
          className={`bg-white rounded-2xl p-5 shadow-sm flex justify-between items-center cursor-pointer transition-all ${
            !isAnyFilterActive
              ? "border-2 border-blue-500 ring-2 ring-blue-500/5"
              : "border border-slate-200 hover:border-blue-300 hover:shadow-md"
          }`}
        >
          <div>
            <h2 className="text-4xl font-bold text-slate-900 tracking-tight">
              {filteredQuestions.length}
            </h2>
            <p className="text-slate-500 text-sm font-medium mt-1">
              {!isAnyFilterActive ? "Total Questions" : "Filtered Matches"}
            </p>
          </div>
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-colors ${
            !isAnyFilterActive ? "bg-blue-50 border-blue-100" : "bg-slate-50 border-slate-100"
          }`}>
            <FileText size={22} className={!isAnyFilterActive ? "text-blue-600" : "text-slate-500"} />
          </div>
        </div>

        {/* Assessments Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <h3 className="font-bold text-sm text-slate-900 tracking-wide uppercase mb-2">
            Assessments
          </h3>
          <div className="space-y-1 text-sm text-slate-900 max-h-[110px] overflow-y-auto pr-1">
            {assessments.slice(0, 4).map((asm) => {
              const isActive = selectedAssessment === asm;
              return (
                <div
                  key={asm}
                  onClick={() => setSelectedAssessment(isActive ? "" : asm)}
                  className={`flex justify-between items-center cursor-pointer px-2 py-1 rounded-lg transition-colors text-xs font-medium ${
                    isActive ? "bg-blue-50 text-blue-700 font-semibold" : "hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  <span className="truncate mr-2">{asm}</span>
                  <span className={`px-1.5 py-0.5 text-[10px] rounded border ${
                    isActive ? "bg-blue-100 border-blue-200 text-blue-800" : "bg-slate-50 border-slate-100 text-slate-600"
                  }`}>
                    {getAssessmentCount(asm)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Difficulty Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <h3 className="font-bold text-sm text-slate-900 tracking-wide uppercase mb-2">
            Difficulty
          </h3>
          <div className="space-y-1 text-sm text-slate-600">
            {["Easy", "Medium", "Hard"].map((level) => {
              const isActive = selectedDifficulty === level;
              return (
                <div 
                  key={level}
                  onClick={() => setSelectedDifficulty(isActive ? "" : level)}
                  className={`flex items-center justify-between px-2 py-1 rounded-lg cursor-pointer transition-colors text-xs font-medium ${
                    isActive ? "bg-blue-50 text-blue-700 font-semibold" : "hover:bg-slate-50 text-slate-600"
                  }`}
                >
                  <span>{level}</span>
                  <span className={isActive ? "text-blue-700 font-bold" : "font-semibold text-slate-900"}>
                    {getDifficultyCount(level)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Question Types Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <h3 className="font-bold text-sm text-slate-900 tracking-wide uppercase mb-2">
            Question Types
          </h3>
          <div className="space-y-1 text-sm text-slate-600">
            {["MCQ", "Short Answer", "Coding", "Long Answer"].map((type) => {
              const isActive = selectedType === type;
              return (
                <div 
                  key={type}
                  onClick={() => setSelectedType(isActive ? "" : type)}
                  className={`flex justify-between items-center px-2 py-1 rounded-lg cursor-pointer transition-colors text-xs font-medium ${
                    isActive ? "bg-blue-50 text-blue-700 font-semibold" : "hover:bg-slate-50 text-slate-600"
                  }`}
                >
                  <span>{type}</span>
                  <span className={isActive ? "text-blue-700 font-bold" : "font-semibold text-slate-900"}>
                    {getTypeCount(type)}
                  </span>
                </div>
              );
            })}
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
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 placeholder:text-slate-400 transition-all duration-150"
            />
          </div>

          <select 
            value={selectedAssessment}
            onChange={(e) => setSelectedAssessment(e.target.value)}
            className="px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer"
          >
            <option value="">All Assessments</option>
            {assessments.map((assessment) => (
              <option key={assessment} value={assessment}>
                {assessment}
              </option>
            ))}
          </select>

          <select 
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer"
          >
            <option value="">All Difficulty</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

          <select 
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer"
          >
            <option value="">All Types</option>
            <option value="MCQ">MCQ</option>
            <option value="Short Answer">Short Answer</option>
            <option value="Coding">Coding</option>
            <option value="Long Answer">Long Answer</option>
          </select>

          {isAnyFilterActive && (
            <button 
              onClick={() => {
                setSearchTerm("");
                setSelectedAssessment("");
                setSelectedDifficulty("");
                setSelectedType("");
              }}
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors ml-auto animate-fade-in"
            >
              <RotateCcw size={14} />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Main Table Container */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-5 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-base text-slate-900">
              Question Bank
            </h2>

            <div className="text-sm font-semibold text-blue-600">
              Selected: {selectedQuestions.length}
            </div>
          </div>

          {/* STEP 2 — Create Assessment flow preserved exactly */}
          {selectedQuestions.length > 0 && (
            <div className="flex items-center mt-3 animate-fade-in">
              <button
                onClick={() =>
                  navigate("/admin/assessments/add", {
                    state: {
                      selectedQuestions,
                    },
                  })
                }
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
              >
                Create Assessment ({selectedQuestions.length})
              </button>
              
              <button
                onClick={() => alert("Bulk deletion feature sequence integrated.")}
                className="ml-3 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors"
              >
                Delete Selected
              </button>
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-slate-500 text-[11px] font-bold uppercase tracking-wider">
                <th className="py-3 px-4 pl-6 w-12">
                  <input
                    type="checkbox"
                    className="rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedQuestions(filteredQuestions);
                      } else {
                        setSelectedQuestions([]);
                      }
                    }}
                    checked={filteredQuestions.length > 0 && selectedQuestions.length === filteredQuestions.length}
                  />
                </th>
                <th className="p-4">Question</th>
                <th className="p-4">Assessment</th>
                <th className="p-4">Type</th>
                <th className="p-4">Difficulty</th>
                <th className="p-4">Used In</th>
                <th className="p-4">Added On</th>
                <th className="p-4 pr-6 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredQuestions.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => navigate(`/admin/questions/${item.id}`)}
                  className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                >
                  <td className="py-4 px-4 pl-6" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      className="rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                      checked={selectedQuestions.some((q) => q.id === item.id)}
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

                  {/* STEP 1 — Static row target for usageCount values */}
                  <td className="p-4 text-sm font-semibold text-slate-600">
                    {item.usageCount}
                  </td>

                  <td className="p-4 text-sm text-slate-500 whitespace-nowrap">
                    {item.date}
                  </td>

                  <td className="p-4 pr-6 relative" onClick={(e) => e.stopPropagation()}>
                    <div className="flex justify-end items-center gap-1.5">
                      <button
                        onClick={() => navigate(`/admin/questions/${item.id}`)}
                        className="p-2 border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50 rounded-lg transition-all shadow-sm"
                      >
                        <Eye size={13} />
                      </button>
                      <button
                        onClick={() => navigate(`/admin/questions/${item.id}/edit`)}
                        className="p-2 border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50 rounded-lg transition-all shadow-sm"
                      >
                        <Edit2 size={13} />
                      </button>
                      
                      {/* STEP 3 — MoreVertical Dynamic Action Dropdown List Menu */}
                      <div className="relative">
                        <button 
                          onClick={() => setActiveMenuId(activeMenuId === item.id ? null : item.id)}
                          className={`p-2 rounded-lg transition-all ${
                            activeMenuId === item.id ? "bg-slate-100 text-slate-800" : "text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                          }`}
                        >
                          <MoreVertical size={14} />
                        </button>

                        {activeMenuId === item.id && (
                          <div className="absolute right-0 mt-1.5 w-48 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-50 animate-fade-in text-left">
                            <button
                              onClick={() => {
                                setActiveMenuId(null);
                                navigate(`/admin/questions/${item.id}`);
                              }}
                              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                            >
                              <Eye size={14} className="text-slate-400" />
                              View Details
                            </button>
                            <button
                              onClick={() => {
                                setActiveMenuId(null);
                                navigate(`/admin/questions/${item.id}/edit`);
                              }}
                              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                            >
                              <Edit2 size={14} className="text-slate-400" />
                              Edit Question
                            </button>
                            <button
                              onClick={() => {
                                setActiveMenuId(null);
                                navigate(`/admin/questions/${item.id}/edit`);
                              }}
                              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                            >
                              <Copy size={14} className="text-slate-400" />
                              Duplicate Question
                            </button>
                            <div className="h-px bg-slate-100 my-1"></div>
                            <button
                              onClick={() => {
                                setActiveMenuId(null);
                                alert(`Deleting Question ${item.id}...`);
                              }}
                              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors"
                            >
                              <Trash2 size={14} className="text-red-400" />
                              Delete Question
                            </button>
                          </div>
                        )}
                      </div>

                    </div>
                  </td>
                </tr>
              ))}

              {filteredQuestions.length === 0 && (
                <tr>
                  <td
                    colSpan="8"
                    className="text-center py-10 text-slate-500 font-medium"
                  >
                    No questions match the current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Clean Static Footer */}
        <div className="flex justify-between items-center p-4 border-t border-slate-100 bg-slate-50/40">
          <p className="text-xs font-medium text-slate-500">
            Showing <span className="text-slate-800">{filteredQuestions.length}</span> of <span className="text-slate-800">{questions.length}</span> total items
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-400 italic">
              
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminQuestions;