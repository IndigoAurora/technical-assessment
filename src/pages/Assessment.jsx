import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Editor from "@monaco-editor/react";
import {
  Clock3,
  PlayCircle,
  SkipForward,
  ChevronLeft,
  SquareTerminal,
} from "lucide-react";

const Assessment = () => {
  const [language, setLanguage] = useState("javascript");
  const [timeLeft, setTimeLeft] = useState(90 * 60);

  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showEndModal, setShowEndModal] = useState(false);
  const [answers, setAnswers] = useState({});
  const [skippedQuestions, setSkippedQuestions] = useState([]);

  const languages = [
    { label: "JavaScript", value: "javascript" },
    { label: "Python", value: "python" },
    { label: "Java", value: "java" },
    { label: "C", value: "c" },
    { label: "C++", value: "cpp" },
    { label: "C#", value: "csharp" },
    { label: "Go", value: "go" },
    { label: "PHP", value: "php" },
    { label: "TypeScript", value: "typescript" },
  ];

  const totalQuestions = 20;

  // Optimized Timer Effect (Single interval setup)
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate("/submitted");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  // Helper Functions
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  // Dynamic code update with auto-remove from skipped state
  const handleCodeChange = (value) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion]: value,
    }));

    if (value?.trim()) {
      setSkippedQuestions((prev) =>
        prev.filter((q) => q !== currentQuestion)
      );
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      navigate("/submitted");
    }
  };

  // Skip handler with guard rule for active answers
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

  const handleSubmitAssessment = () => {
    navigate("/submitted");
  };

  // Dynamic Counters
  const answeredCount = Object.keys(answers).filter(
    (key) => answers[key]?.trim()
  ).length;

  const skippedCount = skippedQuestions.length;

  const remainingCount = Math.max(
    totalQuestions - answeredCount - skippedCount,
    0
  );

  return (
    <main className="bg-slate-50 min-h-screen p-4 lg:p-6">
      <div className="w-full max-w-[1600px] mx-auto">

        {/* Top Bar */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-[#0F1F5C]">
                Question {currentQuestion + 1} of {totalQuestions}
              </h1>
              <p className="text-slate-500 mt-1">
                Technical Assessment
              </p>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-orange-600 font-semibold text-lg">
                <Clock3 size={22} />
                {formatTime(timeLeft)}
              </div>

              <button 
                onClick={() => setShowEndModal(true)}
                className="px-5 py-2 rounded-xl border border-red-300 text-red-600 hover:bg-red-50 transition"
              >
                End Assessment
              </button>
            </div>
          </div>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 text-center">
            <p className="text-slate-500 text-sm">Answered</p>
            <h2 className="text-3xl font-bold text-green-600 mt-2">
              {answeredCount}
            </h2>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 text-center">
            <p className="text-slate-500 text-sm">Skipped</p>
            <h2 className="text-3xl font-bold text-yellow-500 mt-2">
              {skippedCount}
            </h2>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 text-center">
            <p className="text-slate-500 text-sm">Remaining</p>
            <h2 className="text-3xl font-bold text-blue-600 mt-2">
              {remainingCount}
            </h2>
          </div>
        </div>

        {/* Question Navigator */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-5">
            <h2 className="text-lg font-semibold text-slate-800">
              Question Navigator
            </h2>
            <p className="text-sm text-slate-500">
              Revisit answered or skipped questions
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {Array.from({ length: totalQuestions }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentQuestion(i)}
                className={`w-12 h-12 rounded-xl font-semibold transition ${
                  currentQuestion === i
                    ? "bg-blue-600 text-white"
                    : answers[i]?.trim()
                    ? "bg-green-100 border border-green-300 text-green-700"
                    : skippedQuestions.includes(i)
                    ? "bg-yellow-100 border border-yellow-300 text-yellow-700"
                    : "bg-slate-100 border border-slate-300 text-slate-600"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-6 mt-5 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-green-500"></div>
              <span>Answered</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-yellow-500"></div>
              <span>Skipped</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-blue-600"></div>
              <span>Current</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-slate-300"></div>
              <span>Unvisited</span>
            </div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">
                Reverse a String
              </h2>
              <p className="text-slate-500 mt-2">
                Difficulty: Medium • 10 Marks
              </p>
            </div>
            <SquareTerminal size={32} className="text-blue-600" />
          </div>

          <hr className="my-6" />

          <div>
            <h3 className="font-semibold text-slate-800 mb-3 text-lg">
              Problem Statement
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Write a function that takes a string as input and returns the reversed string.
              <br />
              <br />
              Example:
              <br />
              Input: hello
              <br />
              Output: olleh
            </p>
          </div>

          {/* Constraints */}
          <div className="mt-8">
            <h3 className="font-semibold text-slate-800 mb-3 text-lg">
              Constraints
            </h3>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <ul className="list-disc pl-5 text-slate-600 space-y-2">
                <li>1 ≤ String Length ≤ 1000</li>
                <li>Only alphabetical characters allowed</li>
                <li>Expected Time Complexity: O(n)</li>
                <li>Expected Space Complexity: O(1)</li>
              </ul>
            </div>
          </div>

          {/* Examples */}
          <div className="mt-8">
            <h3 className="font-semibold text-slate-800 mb-4 text-lg">
              Examples
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-900 text-white rounded-xl p-4">
                <h4 className="font-semibold mb-2">Sample Input</h4>
                <pre className="text-sm">hello</pre>
              </div>
              <div className="bg-slate-900 text-white rounded-xl p-4">
                <h4 className="font-semibold mb-2">Sample Output</h4>
                <pre className="text-sm">olleh</pre>
              </div>
            </div>
          </div>

          {/* Language Selection */}
          <div className="mt-8">
            <label className="block mb-2 font-medium text-slate-700">
              Programming Language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-72 border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {languages.map((lang) => (
                <option key={lang.value} value={lang.value}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>

          {/* Editor Container */}
          <div className="mt-8">
            <div className="border border-slate-300 rounded-2xl overflow-hidden">
              <Editor
                height="550px"
                language={language}
                theme="vs-dark"
                value={answers[currentQuestion] || ""}
                onChange={handleCodeChange}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                }}
              />
            </div>
          </div>

          {/* Navigation Action Buttons */}
          <div className="flex flex-wrap justify-between gap-4 mt-8">
            <button 
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="flex items-center gap-2 border border-slate-300 px-6 py-3 rounded-xl hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              <ChevronLeft size={18} />
              Previous Question
            </button>

            <div className="flex gap-4">
              <button 
                onClick={handleSkip}
                className="flex items-center gap-2 bg-yellow-500 text-white px-6 py-3 rounded-xl hover:bg-yellow-600 transition"
              >
                <SkipForward size={18} />
                Skip Question
              </button>

              <button 
                onClick={handleNext}
                className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"
              >
                <PlayCircle size={18} />
                Submit Answer
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Confirmation End Modal */}
      {showEndModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-[400px]">
            <h2 className="text-xl font-bold mb-3">
              End Assessment
            </h2>
            <p className="text-slate-600 mb-5">
              Are you sure you want to submit the assessment?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowEndModal(false)}
                className="px-4 py-2 border rounded-lg hover:bg-slate-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitAssessment}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Assessment;