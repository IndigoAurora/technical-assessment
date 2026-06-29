import { useState } from "react";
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

  return (
    <main className="bg-slate-50 min-h-screen p-4 lg:p-6">
      <div className="w-full max-w-[1600px] mx-auto">

        {/* Top Bar */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">

            <div>
              <h1 className="text-3xl font-bold text-[#0F1F5C]">
                Question 1 of 20
              </h1>

              <p className="text-slate-500 mt-1">
                Technical Assessment
              </p>
            </div>

            <div className="flex items-center gap-6">

              <div className="flex items-center gap-2 text-orange-600 font-semibold text-lg">
                <Clock3 size={22} />
                89:59
              </div>

              <button className="px-5 py-2 rounded-xl border border-red-300 text-red-600 hover:bg-red-50 transition">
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
              0
            </h2>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 text-center">
            <p className="text-slate-500 text-sm">Skipped</p>

            <h2 className="text-3xl font-bold text-yellow-500 mt-2">
              0
            </h2>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 text-center">
            <p className="text-slate-500 text-sm">Remaining</p>

            <h2 className="text-3xl font-bold text-blue-600 mt-2">
              20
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

            <button className="w-12 h-12 rounded-xl bg-green-100 border border-green-300 text-green-700 font-semibold">
              1
            </button>

            <button className="w-12 h-12 rounded-xl bg-blue-600 text-white font-semibold">
              2
            </button>

            {[3,4,5,6,7,8,9,10].map((num) => (
              <button
                key={num}
                className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-300 text-slate-600 font-semibold"
              >
                {num}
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

            <SquareTerminal
              size={32}
              className="text-blue-600"
            />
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

          {/* Language */}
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

          {/* Editor */}
          <div className="mt-8">

            <div className="border border-slate-300 rounded-2xl overflow-hidden">

              <Editor
                height="550px"
                language={language}
                theme="vs-dark"
                defaultValue="// Start coding here..."
                options={{
                  minimap: {
                    enabled: false,
                  },
                  fontSize: 14,
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                }}
              />

            </div>

          </div>

          {/* Buttons */}
          <div className="flex flex-wrap justify-between gap-4 mt-8">

            <button className="flex items-center gap-2 border border-slate-300 px-6 py-3 rounded-xl hover:bg-slate-100 transition">
              <ChevronLeft size={18} />
              Previous Question
            </button>

            <div className="flex gap-4">

              <button className="flex items-center gap-2 bg-yellow-500 text-white px-6 py-3 rounded-xl hover:bg-yellow-600 transition">
                <SkipForward size={18} />
                Skip Question
              </button>

              <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition">
                <PlayCircle size={18} />
                Submit Answer
              </button>

            </div>

          </div>

        </div>

      </div>
    </main>
  );
};

export default Assessment; 