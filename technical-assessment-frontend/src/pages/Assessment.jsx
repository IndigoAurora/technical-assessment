import { useState, useEffect } from "react";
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

  //-----START OF NEW CODE BY AKSHAY ON 1 JULY 18:22--------
  const [questions, setQuestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // HOOK 1 : FECTH DATA FROM BACKEND
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/assessment/user123")
      .then((res) => res.json())
      .then((data) => {
        setQuestions(data.questions);
        setIsLoading(false);
      })
      .catch((err) => console.error("Failed to fetch:", err));
  }, []);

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
  }, [navigate]);

  // 1. Show a quick loading screen while the database is queried
  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen text-xl font-bold text-slate-500">Loading Assessment...</div>;
  }

  // 2. Pro-Tip safety check: What if your database is empty?
  if (questions.length === 0) {
    return <div className="flex items-center justify-center min-h-screen text-xl font-bold text-red-500">Error: No questions found in the database.</div>;
  }

  const totalQuestions = questions.length; 
  //------------2 JULY 14:15 BY AKSHAY-----------------
  const submitToDatabase = async () => {
    // 1. Format the answers to match your Python Pydantic model
    const formattedAnswers = Object.keys(answers).map((qIndex) => {
      return {
        question_id: questions[qIndex].id, // Grabs the real ID (e.g., "q4")
        code: answers[qIndex],             // Grabs the code they typed
      };
    });

    const payload = {
      user_id: "user123", // We can make this dynamic later!
      answers: formattedAnswers,
    };

    try {
      // 2. Send the POST request to your FastAPI server
      const response = await fetch("http://127.0.0.1:8000/api/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        console.log("Successfully saved to database!");
        navigate("/submitted"); // Move to the success page only AFTER saving
      } else {
        console.error("Failed to submit to backend");
      }
    } catch (error) {
      console.error("Network error:", error);
    }
  };
  //------------END OF CODE -----------------------------
  const currentQData = questions[currentQuestion];

  //----- END OF NEW CODE BY AKSHAY ON 1 JULY 18:26-----

  // (I AM COMMENTING THIS KAJAL) const totalQuestions = 20;

  const languages = [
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

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const handleCodeChange = (value) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion]: value }));
    if (value?.trim()) {
      setSkippedQuestions((prev) => prev.filter((q) => q !== currentQuestion));
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) setCurrentQuestion((prev) => prev - 1);
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      submitToDatabase();
    }
  };

  const handleSkip = () => {
    if (answers[currentQuestion]?.trim()) {
      handleNext();
      return;
    }
    if (!skippedQuestions.includes(currentQuestion)) {
      setSkippedQuestions((prev) => [...prev, currentQuestion]);
    }
    handleNext();
  };

  const handleResetCode = () => {
    handleCodeChange("// Write your code here");
  };

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  // Metric Calculation
  const answeredCount = Object.keys(answers).filter((k) => answers[k]?.trim()).length;
  const skippedCount = skippedQuestions.length;
  const remainingCount = totalQuestions - answeredCount - skippedCount;
  

  return (
    <div className="flex-1 bg-[#F8FAFC] min-h-screen p-6 w-full overflow-x-hidden">
      
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-slate-100 mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Question {currentQuestion + 1} of {totalQuestions}
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">Technical Assessment</p>
        </div>

        <div className="flex items-center gap-4 self-stretch sm:self-auto justify-between sm:justify-start">
          <div className="flex items-center gap-2 text-blue-600 font-semibold text-lg bg-blue-50/60 border border-blue-100 px-4 py-2 rounded-xl whitespace-nowrap">
            <Clock3 size={18} className="text-blue-500" />
            <span>{formatTime(timeLeft)}</span>
            <span className="text-xs text-slate-400 font-normal ml-1 hidden xs:inline">Time Remaining</span>
          </div>

          <button
            onClick={() => setShowEndModal(true)}
            className="px-4 py-2 rounded-xl border border-red-200 text-red-500 font-medium bg-white hover:bg-red-50 transition text-sm flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            End Assessment
          </button>
        </div>
      </div>

      {/* Metrics & Navigator Row */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_auto] gap-6 mb-6">
        
        {/* Left Side Status Counters */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-slate-100 p-4 flex items-center gap-4 shadow-sm min-w-0">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <CheckCircle2 size={20} />
            </div>
            <div className="min-w-0 truncate">
              <p className="text-slate-400 text-xs font-medium truncate">Answered</p>
              <h3 className="text-xl font-bold text-slate-800">{answeredCount}</h3>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 p-4 flex items-center gap-4 shadow-sm min-w-0">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <SkipForward size={20} />
            </div>
            <div className="min-w-0 truncate">
              <p className="text-slate-400 text-xs font-medium truncate">Skipped</p>
              <h3 className="text-xl font-bold text-slate-800">{skippedCount}</h3>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 p-4 flex items-center gap-4 shadow-sm min-w-0">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <FileText size={20} />
            </div>
            <div className="min-w-0 truncate">
              <p className="text-slate-400 text-xs font-medium truncate">Remaining</p>
              <h3 className="text-xl font-bold text-slate-800">{remainingCount}</h3>
            </div>
          </div>
        </div>

        {/* Right Side Question Navigator */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm flex flex-col md:flex-row items-start md:items-center gap-6 overflow-hidden max-w-full">
          <div className="shrink-0">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-700">Question Navigator</span>
            </div>
            {/* Guide Labels */}
            <div className="flex flex-wrap gap-3 mt-1.5 text-[11px] text-slate-400 font-medium">
              <div className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded bg-emerald-500" /> Answered
              </div>
              <div className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded bg-amber-500" /> Skipped
              </div>
              <div className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded bg-blue-600" /> Current
              </div>
              <div className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded bg-slate-200" /> Unvisited
              </div>
            </div>
          </div>

          {/* Clean 2-Row Grid for 20 Items */}
          <div className="overflow-x-auto max-w-full py-1 shrink-0">
            <div className="grid grid-cols-10 grid-rows-2 gap-1.5 min-w-[340px]">
              {Array.from({ length: totalQuestions }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentQuestion(i)}
                  className={`w-8 h-8 rounded-lg text-xs font-semibold shrink-0 transition-all ${
                    currentQuestion === i
                      ? "bg-blue-600 text-white shadow-md shadow-blue-100"
                      : answers[i]?.trim()
                      ? "bg-emerald-500 text-white"
                      : skippedQuestions.includes(i)
                      ? "bg-amber-500 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Main Split Coding Arena Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch w-full">
        
        {/* Left Column: Problem Panel */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-[700px] min-w-0">
          {/* Custom Navigation Tab Headers */}
          <div className="flex items-center border-b border-slate-100 bg-slate-50/50 px-6 pt-3 gap-6 overflow-x-auto scrollbar-none shrink-0">
            <button
              onClick={() => setActiveTab("problem")}
              className={`pb-3 text-sm font-semibold transition-all relative whitespace-nowrap ${
                activeTab === "problem" ? "text-blue-600" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              Problem Statement
              {activeTab === "problem" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />}
            </button>
            <button
              onClick={() => setActiveTab("constraints")}
              className={`pb-3 text-sm font-semibold transition-all relative whitespace-nowrap ${
                activeTab === "constraints" ? "text-blue-600" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              Constraints
              {activeTab === "constraints" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />}
            </button>
            <button
              onClick={() => setActiveTab("examples")}
              className={`pb-3 text-sm font-semibold transition-all relative whitespace-nowrap ${
                activeTab === "examples" ? "text-blue-600" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              Examples
              {activeTab === "examples" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />}
            </button>
          </div>

          {/* Dynamic Tab Body Content */}
          <div className="p-8 flex-1 overflow-y-auto min-w-0">

            {/* THIS WAS YOUR CODE COMMENTED OUT BY AKSHAY ON JULY 1 18:31  */}
            {/* {activeTab === "problem" && (
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="text-2xl font-bold text-slate-800 break-words">Reverse a String</h2>
                    <p className="text-xs text-slate-400 mt-1 font-medium">
                      Difficulty: <span className="text-purple-600 bg-purple-50 px-2 py-0.5 rounded-md font-semibold">Medium</span> • 10 Marks
                    </p>
                  </div>
                  <button className="text-slate-400 hover:text-blue-600 transition p-1.5 rounded-lg border border-slate-100 shrink-0">
                    <Bookmark size={18} />
                  </button>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed break-words">
                  Write a function that takes a string as input and returns the reversed string.
                </p>

                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 overflow-x-auto">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">Example Structure:</span>
                  <div className="text-sm font-mono text-slate-700 space-y-1 whitespace-nowrap">
                    <div><span className="text-slate-400">Input:</span> hello</div>
                    <div><span className="text-slate-400">Output:</span> olleh</div>
                  </div>
                </div>

                <div className="pt-2">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Constraints:</h4>
                  <ul className="text-xs text-slate-500 font-mono space-y-2 bg-slate-50/50 p-4 rounded-xl border border-dashed border-slate-200 overflow-x-auto">
                    <li className="whitespace-nowrap">🔹 1 &lt;= s.length &lt;= 10^5</li>
                    <li className="whitespace-nowrap">🔹 s consists of printable ASCII characters.</li>
                  </ul>
                </div>
              </div>
            )} */}
            {/* -----END OF COMMENTED CODE--- */}

            {activeTab === "problem" && (
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    {/* DYNAMIC TITLE */}
                    <h2 className="text-2xl font-bold text-slate-800 break-words">{currentQData.title}</h2>
                    <p className="text-xs text-slate-400 mt-1 font-medium">
                      {/* DYNAMIC DIFFICULTY & MARKS */}
                      Difficulty: <span className="text-purple-600 bg-purple-50 px-2 py-0.5 rounded-md font-semibold">{currentQData.difficulty}</span> • {currentQData.marks} Marks
                    </p>
                  </div>
                  <button className="text-slate-400 hover:text-blue-600 transition p-1.5 rounded-lg border border-slate-100 shrink-0">
                    <Bookmark size={18} />
                  </button>
                </div>

                {/* DYNAMIC STATEMENT */}
                <p className="text-slate-600 text-sm leading-relaxed break-words">
                  {currentQData.statement}
                </p>

                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 overflow-x-auto">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">Example Structure:</span>
                  <div className="text-sm font-mono text-slate-700 space-y-1 whitespace-nowrap">
                    {/* DYNAMIC INPUT/OUTPUT */}
                    <div><span className="text-slate-400">Input:</span> {currentQData.sample_input}</div>
                    <div><span className="text-slate-400">Output:</span> {currentQData.sample_output}</div>
                  </div>
                </div>

                <div className="pt-2">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Constraints:</h4>
                  <ul className="text-xs text-slate-500 font-mono space-y-2 bg-slate-50/50 p-4 rounded-xl border border-dashed border-slate-200 overflow-x-auto">
                    {/* DYNAMIC CONSTRAINTS (Maps through your JSON array) */}
                    {currentQData.constraints.map((constraint, index) => (
                      <li key={index} className="whitespace-nowrap">🔹 {constraint}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "constraints" && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-800">System Constraints</h3>
                <p className="text-sm text-slate-500">Review technical thresholds set for this environment problem:</p>
                <div className="border border-slate-100 rounded-xl overflow-x-auto text-sm">
                  <div className="min-w-[300px]">
                    <div className="grid grid-cols-2 bg-slate-50 p-3 font-semibold text-slate-600 border-b border-slate-100">
                      <div>Metric</div>
                      <div>Value Limit</div>
                    </div>
                    <div className="grid grid-cols-2 p-3 text-slate-600 border-b border-slate-100">
                      <div>Time Complexity</div>
                      <div className="font-mono text-xs">O(n)</div>
                    </div>
                    <div className="grid grid-cols-2 p-3 text-slate-600">
                      <div>Space Complexity</div>
                      <div className="font-mono text-xs">O(1) auxiliary</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "examples" && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-800">Edge Case Checklists</h3>
                <div className="p-4 bg-slate-900 rounded-2xl text-xs font-mono text-emerald-400 space-y-2 overflow-x-auto">
                  <p>// Case 2: Single Character Input</p>
                  <p className="text-white">Input: "a" → Output: "a"</p>
                  <p className="text-slate-500 mt-2">// Case 3: Palindromes</p>
                  <p className="text-white">Input: "racecar" → Output: "racecar"</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Code Editor Panel */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-[700px] min-w-0">
          {/* Editor Header Controller */}
          <div className="flex flex-wrap items-center justify-between px-6 py-3 border-b border-slate-100 bg-slate-50/50 gap-3 shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Language</span>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {languages.map((lang) => (
                  <option key={lang.value} value={lang.value}>{lang.label}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button 
                onClick={handleResetCode}
                className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 font-medium px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-sm transition whitespace-nowrap"
              >
                <RotateCcw size={13} />
                Reset Code
              </button>
              <button 
                onClick={handleFullscreen}
                className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 font-medium px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-sm transition whitespace-nowrap"
              >
                <Maximize2 size={13} />
                Fullscreen
              </button>
            </div>
          </div>

          {/* Monaco Editor Container */}
          <div className="flex-1 bg-[#1e1e1e] relative min-h-[400px]">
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

          {/* Split Panel Navigation Action Footers */}
          <div className="p-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-slate-50/30 shrink-0">
            <button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="flex items-center gap-1.5 border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl font-semibold bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition text-sm whitespace-nowrap"
            >
              <ChevronLeft size={16} />
              Previous Question
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={handleSkip}
                className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-white px-5 py-2.5 rounded-xl font-semibold shadow-sm shadow-amber-100 transition text-sm whitespace-nowrap"
              >
                <SkipForward size={16} />
                Skip Question
              </button>

              <button
                onClick={handleNext}
                className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-semibold shadow-sm shadow-blue-100 transition text-sm whitespace-nowrap"
              >
                <Send size={15} />
                Submit Answer
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Interactive Modal Confirm Termination */}
      {showEndModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-all animate-fade-in">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-xl border border-slate-100 animate-scale-up">
            <div className="w-12 h-12 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mb-4">
              <HelpCircle size={24} />
            </div>
            <h2 className="text-xl font-bold text-slate-800 mb-2">Submit & End Assessment?</h2>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              Are you sure you want to finalize your submission? You have completed <span className="font-semibold text-slate-700">{answeredCount}</span> questions. You will not be able to return to your code sections.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setShowEndModal(false)}
                className="px-4 py-2 border border-slate-200 text-slate-500 font-semibold rounded-xl hover:bg-slate-50 transition text-sm whitespace-nowrap"
              >
                Cancel, Keep Coding
              </button>
              <button
                onClick={submitToDatabase}
                className="px-5 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl shadow-sm transition text-sm whitespace-nowrap"
              >
                Yes, Submit Test
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Assessment;