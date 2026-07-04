import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Editor from "@monaco-editor/react";
import {
  Clock3,
  Send,
  SkipForward,
  ChevronLeft,
  Maximize2,
  RotateCcw,
  Bookmark,
  CheckCircle2,
  HelpCircle,
  FileText,
} from "lucide-react";

// Immutable static configuration data declared outside component to prevent reference re-creation
const LANGUAGES = [
  { label: "JavaScript", value: "javascript" },
  { label: "TypeScript", value: "typescript" },
  { label: "Python", value: "python" },
  { label: "Java", value: "java" },
  { label: "C", value: "c" },
  { label: "C++", value: "cpp" },
  { label: "C#", value: "csharp" },
  { label: "Go", value: "go" },
  { label: "Rust", value: "rust" },
  { label: "PHP", value: "php" },
  { label: "Ruby", value: "ruby" },
  { label: "Kotlin", value: "kotlin" },
  { label: "Swift", value: "swift" },
  { label: "SQL", value: "sql" },
];

const Assessment = () => {
  const navigate = useNavigate();
  
  // Tab control state
  const [activeTab, setActiveTab] = useState("problem"); // "problem" | "constraints" | "examples"
  const [language, setLanguage] = useState("javascript");
  const [timeLeft, setTimeLeft] = useState(90 * 60 - 9); // Set around 89:51

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [skippedQuestions, setSkippedQuestions] = useState([]);
  const [showEndModal, setShowEndModal] = useState(false);

  const [questions, setQuestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // References for managing keyboard accessibility trap inside the modal
  const modalRef = useRef(null);
  const triggerButtonRef = useRef(null);

  // HOOK 1 : FETCH DATA FROM BACKEND
  useEffect(() => {
    let isMounted = true;
    fetch("http://127.0.0.1:8000/api/assessment/user123")
      .then((res) => res.json())
      .then((data) => {
        if (isMounted) {
          setQuestions(data.questions || []);
          setIsLoading(false);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch:", err);
        if (isMounted) setIsLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  //------------2 JULY 14:15 BY AKSHAY-----------------
  // Wrapped in useCallback to preserve functional reference across continuous countdown ticks
  const submitToDatabase = useCallback(async () => {
    const formattedAnswers = Object.keys(answers).map((qIndex) => {
      return {
        question_id: questions[qIndex]?.id,
        code: answers[qIndex],
      };
    });

    const payload = {
      user_id: "user123",
      answers: formattedAnswers,
    };

    try {
      const response = await fetch("http://127.0.0.1:8000/api/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        console.log("Successfully saved to database!");
        navigate("/submitted");
      } else {
        console.error("Failed to submit to backend");
      }
    } catch (error) {
      console.error("Network error:", error);
    }
  }, [answers, questions, navigate]);

  // HOOK 2 : Continuous optimized single interval timer 
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          submitToDatabase();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [submitToDatabase]);

  // Handle accessibility focus lock when modal opens/closes
  useEffect(() => {
    if (showEndModal) {
      triggerButtonRef.current = document.activeElement;
      const focusableElements = modalRef.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusableElements && focusableElements.length > 0) {
        focusableElements[0].focus();
      }

      const handleKeyDown = (e) => {
        if (e.key === "Escape") setShowEndModal(false);
        if (e.key === "Tab") {
          const firstElement = focusableElements[0];
          const lastElement = focusableElements[focusableElements.length - 1];
          if (e.shiftKey) {
            if (document.activeElement === firstElement) {
              lastElement.focus();
              e.preventDefault();
            }
          } else {
            if (document.activeElement === lastElement) {
              firstElement.focus();
              e.preventDefault();
            }
          }
        }
      };

      document.addEventListener("keydown", handleKeyDown);
      return () => document.removeEventListener("keydown", handleKeyDown);
    } else if (triggerButtonRef.current) {
      triggerButtonRef.current.focus();
    }
  }, [showEndModal]);

  // Handlers optimized with useCallback to prevent downstream rendering cascades
  const handleCodeChange = useCallback((value) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion]: value }));
    if (value?.trim()) {
      setSkippedQuestions((prev) => prev.filter((q) => q !== currentQuestion));
    }
  }, [currentQuestion]);

  const handlePrevious = useCallback(() => {
    if (currentQuestion > 0) setCurrentQuestion((prev) => prev - 1);
  }, [currentQuestion]);

  const totalQuestions = questions.length;

  const handleNext = useCallback(() => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      submitToDatabase();
    }
  }, [currentQuestion, totalQuestions, submitToDatabase]);

  const handleSkip = useCallback(() => {
    if (answers[currentQuestion]?.trim()) {
      handleNext();
      return;
    }
    if (!skippedQuestions.includes(currentQuestion)) {
      setSkippedQuestions((prev) => [...prev, currentQuestion]);
    }
    handleNext();
  }, [answers, currentQuestion, skippedQuestions, handleNext]);

  const handleResetCode = useCallback(() => {
    handleCodeChange("// Write your code here");
  }, [handleCodeChange]);

  const handleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  }, []);

  // Performance Optimization: Memoized calculations to prevent recalculations during timer ticks
  const answeredCount = useMemo(() => 
    Object.keys(answers).filter((k) => answers[k]?.trim()).length,
    [answers]
  );

  const skippedCount = useMemo(() => skippedQuestions.length, [skippedQuestions]);
  
  const remainingCount = useMemo(() => 
    totalQuestions - answeredCount - skippedCount,
    [totalQuestions, answeredCount, skippedCount]
  );

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  if (isLoading) {
    return (
      <div role="status" aria-live="polite" className="flex items-center justify-center min-h-screen text-xl font-bold text-slate-500 bg-[#F8FAFC]">
        <span className="sr-only">Loading</span>
        Loading Assessment...
      </div>
    );
  }

  if (totalQuestions === 0) {
    return (
      <div role="alert" className="flex items-center justify-center min-h-screen text-xl font-bold text-red-500 bg-[#F8FAFC]">
        Error: No questions found in the database.
      </div>
    );
  }

  const currentQData = questions[currentQuestion];

  return (
    <main className="flex-1 bg-[#F8FAFC] min-h-screen p-3 xs:p-4 sm:p-6 w-full overflow-x-hidden">
      
      {/* Top Header Bar */}
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-slate-100 mb-6 gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            Question {currentQuestion + 1} of {totalQuestions}
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">Technical Assessment</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
          <div 
            aria-live="off" 
            className="flex items-center gap-2 text-blue-700 font-semibold text-base sm:text-lg bg-blue-50/80 border border-blue-100 px-3 sm:px-4 py-2 rounded-xl whitespace-nowrap"
          >
            <Clock3 size={18} className="text-blue-600" aria-hidden="true" />
            <span>{formatTime(timeLeft)}</span>
            <span className="text-xs text-slate-500 font-normal ml-1 hidden xs:inline">Time Remaining</span>
          </div>

          <button
            onClick={() => setShowEndModal(true)}
            className="px-3 sm:px-4 py-2 rounded-xl border border-red-200 text-red-600 font-medium bg-white hover:bg-red-50 focus:ring-2 focus:ring-red-500 outline-none transition text-sm flex items-center gap-1.5 whitespace-nowrap"
          >
            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" aria-hidden="true" />
            End Assessment
          </button>
        </div>
      </header>

      {/* Metrics & Navigator Row */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_auto] gap-6 mb-6">
        
        {/* Left Side Status Counters */}
        <section aria-label="Assessment Metrics" className="grid grid-cols-1 xs:grid-cols-3 gap-3 sm:gap-4">
          <div className="bg-white rounded-2xl border border-slate-100 p-4 flex items-center gap-4 shadow-sm min-w-0">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0" aria-hidden="true">
              <CheckCircle2 size={20} />
            </div>
            <div className="min-w-0">
              <p className="text-slate-500 text-xs font-medium truncate">Answered</p>
              <h2 className="text-xl font-bold text-slate-800">{answeredCount}</h2>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 p-4 flex items-center gap-4 shadow-sm min-w-0">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0" aria-hidden="true">
              <SkipForward size={20} />
            </div>
            <div className="min-w-0">
              <p className="text-slate-500 text-xs font-medium truncate">Skipped</p>
              <h2 className="text-xl font-bold text-slate-800">{skippedCount}</h2>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 p-4 flex items-center gap-4 shadow-sm min-w-0">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0" aria-hidden="true">
              <FileText size={20} />
            </div>
            <div className="min-w-0">
              <p className="text-slate-500 text-xs font-medium truncate">Remaining</p>
              <h2 className="text-xl font-bold text-slate-800">{remainingCount}</h2>
            </div>
          </div>
        </section>

        {/* Right Side Question Navigator */}
        <nav aria-label="Question Navigation Map" className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4 lg:gap-6 overflow-hidden max-w-full">
          <div className="shrink-0">
            <span className="text-sm font-semibold text-slate-700 block">Question Navigator</span>
            <div className="flex flex-wrap gap-2 sm:gap-3 mt-1.5 text-[11px] text-slate-500 font-medium">
              <div className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-emerald-500" aria-hidden="true" /> Answered</div>
              <div className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-amber-500" aria-hidden="true" /> Skipped</div>
              <div className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-blue-600" aria-hidden="true" /> Current</div>
              <div className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-slate-200" aria-hidden="true" /> Unvisited</div>
            </div>
          </div>

          <div className="overflow-x-auto w-full py-1">
            <div className="flex md:grid md:grid-cols-10 md:grid-rows-2 gap-1.5 pb-2 md:pb-0">
              {Array.from({ length: totalQuestions }, (_, i) => {
                let statusText = "Unvisited";
                let btnClass = "bg-slate-100 text-slate-700 hover:bg-slate-200";
                
                if (currentQuestion === i) {
                  statusText = "Current Question";
                  btnClass = "bg-blue-600 text-white shadow-md shadow-blue-100";
                } else if (answers[i]?.trim()) {
                  statusText = "Answered";
                  btnClass = "bg-emerald-500 text-white";
                } else if (skippedQuestions.includes(i)) {
                  statusText = "Skipped";
                  btnClass = "bg-amber-500 text-white";
                }

                return (
                  <button
                    key={i}
                    onClick={() => setCurrentQuestion(i)}
                    aria-label={`Go to Question ${i + 1}. Status: ${statusText}`}
                    className={`w-8 h-8 rounded-lg text-xs font-semibold shrink-0 transition-all focus:ring-2 focus:ring-blue-500 outline-none ${btnClass}`}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      </div>

      {/* Main Split Coding Arena Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch w-full">
        
        {/* Left Column: Problem Panel */}
        <section aria-label="Problem Details" className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-[500px] sm:h-[600px] lg:h-[700px] min-w-0">
          <div role="tablist" className="flex items-center border-b border-slate-100 bg-slate-50/50 px-4 sm:px-6 pt-3 gap-4 sm:gap-6 overflow-x-auto shrink-0">
            <button
              role="tab"
              aria-selected={activeTab === "problem"}
              aria-controls="problem-tab-panel"
              id="problem-tab"
              onClick={() => setActiveTab("problem")}
              className={`pb-3 text-sm font-semibold transition-all relative whitespace-nowrap focus:outline-none focus:text-blue-600 ${
                activeTab === "problem" ? "text-blue-600" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Problem Statement
              {activeTab === "problem" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />}
            </button>
            <button
              role="tab"
              aria-selected={activeTab === "constraints"}
              aria-controls="constraints-tab-panel"
              id="constraints-tab"
              onClick={() => setActiveTab("constraints")}
              className={`pb-3 text-sm font-semibold transition-all relative whitespace-nowrap focus:outline-none focus:text-blue-600 ${
                activeTab === "constraints" ? "text-blue-600" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Constraints
              {activeTab === "constraints" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />}
            </button>
            <button
              role="tab"
              aria-selected={activeTab === "examples"}
              aria-controls="examples-tab-panel"
              id="examples-tab"
              onClick={() => setActiveTab("examples")}
              className={`pb-3 text-sm font-semibold transition-all relative whitespace-nowrap focus:outline-none focus:text-blue-600 ${
                activeTab === "examples" ? "text-blue-600" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Examples
              {activeTab === "examples" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />}
            </button>
          </div>

          {/* Dynamic Tab Body Content */}
          <div className="p-4 sm:p-6 lg:p-8 flex-1 overflow-y-auto min-w-0">
            {activeTab === "problem" && (
              <div id="problem-tab-panel" role="tabpanel" aria-labelledby="problem-tab" className="space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-800 break-words">{currentQData?.title}</h2>
                    <p className="text-xs text-slate-500 mt-1 font-medium">
                      Difficulty: <span className="text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md font-semibold">{currentQData?.difficulty}</span> • {currentQData?.marks} Marks
                    </p>
                  </div>
                  <button aria-label="Bookmark this problem" className="text-slate-400 hover:text-blue-600 transition p-1.5 rounded-lg border border-slate-100 shrink-0 focus:ring-2 focus:ring-blue-500 outline-none">
                    <Bookmark size={18} />
                  </button>
                </div>

                <p className="text-slate-700 text-sm leading-relaxed break-words">
                  {currentQData?.statement}
                </p>

                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 overflow-x-auto">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">Example Structure:</span>
                  <div className="text-sm font-mono text-slate-800 space-y-1">
                    <div><span className="text-slate-500">Input:</span> {currentQData?.sample_input}</div>
                    <div><span className="text-slate-500">Output:</span> {currentQData?.sample_output}</div>
                  </div>
                </div>

                <div className="pt-2">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Constraints:</h3>
                  <ul className="text-xs text-slate-700 font-mono space-y-2 bg-slate-50/50 p-4 rounded-xl border border-dashed border-slate-200">
                    {currentQData?.constraints?.map((constraint, index) => (
                      <li key={index} className="break-words">🔹 {constraint}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "constraints" && (
              <div id="constraints-tab-panel" role="tabpanel" aria-labelledby="constraints-tab" className="space-y-4">
                <h2 className="text-lg font-bold text-slate-800">System Constraints</h2>
                <p className="text-sm text-slate-600">Review technical thresholds set for this environment problem:</p>
                <div className="border border-slate-100 rounded-xl overflow-x-auto text-sm">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 font-semibold text-slate-700 border-b border-slate-100">
                        <th className="p-3">Metric</th>
                        <th className="p-3">Value Limit</th>
                      </tr>
                    </thead>
                    <tbody className="text-slate-700">
                      <tr className="border-b border-slate-100">
                        <td className="p-3">Time Complexity</td>
                        <td className="p-3 font-mono text-xs">O(n)</td>
                      </tr>
                      <tr>
                        <td className="p-3">Space Complexity</td>
                        <td className="p-3 font-mono text-xs">O(1) auxiliary</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === "examples" && (
              <div id="examples-tab-panel" role="tabpanel" aria-labelledby="examples-tab" className="space-y-4">
                <h2 className="text-lg font-bold text-slate-800">Edge Case Checklists</h2>
                <div className="p-4 bg-slate-900 rounded-2xl text-xs font-mono text-emerald-400 space-y-2 overflow-x-auto">
                  <p className="text-slate-400">// Case 2: Single Character Input</p>
                  <p className="text-white">Input: "a" → Output: "a"</p>
                  <p className="text-slate-400 mt-2">// Case 3: Palindromes</p>
                  <p className="text-white">Input: "racecar" → Output: "racecar"</p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Right Column: Code Editor Panel */}
        <section aria-label="Code Editor" className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-[500px] sm:h-[600px] lg:h-[700px] min-w-0">
          <div className="flex flex-wrap items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100 bg-slate-50/50 gap-3 shrink-0">
            <div className="flex items-center gap-2">
              <label htmlFor="lang-select" className="text-xs font-bold text-slate-500 uppercase tracking-wider">Language</label>
              <select
                id="lang-select"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 outline-none"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.value} value={lang.value}>{lang.label}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button 
                onClick={handleResetCode}
                className="flex items-center gap-1 text-xs text-slate-600 hover:text-slate-800 font-medium px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-sm transition whitespace-nowrap focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <RotateCcw size={13} aria-hidden="true" />
                Reset Code
              </button>
              <button 
                onClick={handleFullscreen}
                className="flex items-center gap-1 text-xs text-slate-600 hover:text-slate-800 font-medium px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-sm transition whitespace-nowrap focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <Maximize2 size={13} aria-hidden="true" />
                Fullscreen
              </button>
            </div>
          </div>

          {/* Monaco Editor Container */}
          <div className="flex-1 bg-[#1e1e1e] relative min-h-[250px]">
            <Editor
              height="100%"
              language={language}
              theme="vs-dark"
              value={answers[currentQuestion] || `// Write your code here`}
              onChange={handleCodeChange}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                padding: { top: 16 },
                scrollBeyondLastLine: false,
                automaticLayout: true,
              }}
            />
          </div>

          {/* Navigation Action Footers */}
          <div className="p-4 border-t border-slate-100 flex flex-col xs:flex-row items-stretch xs:items-center justify-between gap-3 bg-slate-50/30 shrink-0">
            <button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="flex items-center justify-center gap-1.5 border border-slate-200 text-slate-700 px-5 py-2.5 rounded-xl font-semibold bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition text-sm whitespace-nowrap focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <ChevronLeft size={16} aria-hidden="true" />
              Previous
            </button>

            <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-2 sm:gap-3">
              <button
                onClick={handleSkip}
                className="flex items-center justify-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-white px-5 py-2.5 rounded-xl font-semibold shadow-sm transition text-sm whitespace-nowrap focus:ring-2 focus:ring-amber-400 outline-none"
              >
                <SkipForward size={16} aria-hidden="true" />
                Skip Question
              </button>

              <button
                onClick={handleNext}
                className="flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-semibold shadow-sm transition text-sm whitespace-nowrap focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <Send size={15} aria-hidden="true" />
                {currentQuestion === totalQuestions - 1 ? "Finish Test" : "Submit & Next"}
              </button>
            </div>
          </div>

        </section>
      </div>

      {/* Accessible Confirmation Modal */}
      {showEndModal && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-all"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          aria-describedby="modal-description"
          ref={modalRef}
        >
          <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-xl border border-slate-100 transform scale-100 transition-transform">
            <div className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mb-4" aria-hidden="true">
              <HelpCircle size={24} />
            </div>
            <h2 id="modal-title" className="text-xl font-bold text-slate-900 mb-2">Submit & End Assessment?</h2>
            <p id="modal-description" className="text-slate-600 text-sm leading-relaxed mb-6">
              Are you sure you want to finalize your submission? You have completed <span className="font-semibold text-slate-800">{answeredCount}</span> questions. You will not be able to return to your code sections.
            </p>
            <div className="flex flex-col xs:flex-row items-stretch xs:items-center justify-end gap-3">
              <button
                onClick={() => setShowEndModal(false)}
                className="px-4 py-2 border border-slate-200 text-slate-600 font-semibold rounded-xl hover:bg-slate-50 transition text-sm whitespace-nowrap focus:ring-2 focus:ring-blue-500 outline-none order-2 xs:order-1"
              >
                Cancel, Keep Coding
              </button>
              <button
                onClick={submitToDatabase}
                className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl shadow-sm transition text-sm whitespace-nowrap focus:ring-2 focus:ring-red-500 outline-none order-1 xs:order-2"
              >
                Yes, Submit Test
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Assessment;