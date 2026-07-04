import React, { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Mail,
  Briefcase,
  Award,
  CheckCircle,
  Code2,
  FileQuestion,
} from "lucide-react";

// Performance Optimization: Move static datasets out of the component lifecycle 
// to prevent memory thrashing and layout calculations on subsequent state changes.
const STATIC_CANDIDATE = {
  name: "Priya Sharma",
  email: "priya@gmail.com",
  role: "Frontend Developer",
  assessment: "Frontend Developer Test",
  score: 85,
  status: "Passed",
};

const STATIC_ANSWERS = [
  {
    id: 1,
    type: "text",
    question: "What is React?",
    answer: "React is a JavaScript library used to build user interfaces using reusable components.",
    marks: "8/10",
  },
  {
    id: 2,
    type: "text",
    question: "Explain useState Hook.",
    answer: "useState is a React Hook that allows functional components to manage state.",
    marks: "9/10",
  },
  {
    id: 3,
    type: "code",
    question: "Write a function to reverse a string.",
    answer: `function reverseString(str) {
  return str.split("").reverse().join("");
}`,
    marks: "10/10",
  },
  {
    id: 4,
    type: "text",
    question: "What is Virtual DOM?",
    answer: "Virtual DOM is a lightweight copy of the actual DOM used by React to improve rendering performance.",
    marks: "8/10",
  },
];

const CandidateAnswers = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  // Memoizing objects guarantees identity stability if passed downstream
  const candidate = useMemo(() => STATIC_CANDIDATE, []);
  const answers = useMemo(() => STATIC_ANSWERS, []);

  return (
    <main className="p-3 sm:p-4 md:p-6 bg-[#F8FAFC] min-h-screen space-y-4 max-w-7xl mx-auto w-full text-slate-800">
      {/* Header View */}
      <header className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
          aria-label="Go back to previous page"
        >
          <ArrowLeft size={18} aria-hidden="true" />
        </button>

        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            Candidate Answers
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm">
            Review submitted assessment answers for ID: {id || "N/A"}
          </p>
        </div>
      </header>

      {/* Candidate Overview Card */}
      <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm" aria-label="Candidate Overview">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2 bg-blue-50 rounded-lg shrink-0">
              <User size={18} className="text-blue-600" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Candidate</p>
              <p className="font-semibold text-slate-900 truncate">{candidate.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2 bg-blue-50 rounded-lg shrink-0">
              <Mail size={18} className="text-blue-600" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Email</p>
              <p className="font-semibold text-slate-900 truncate">
                <a href={`mailto:${candidate.email}`} className="hover:underline focus:outline-none focus:text-blue-600">
                  {candidate.email}
                </a>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2 bg-blue-50 rounded-lg shrink-0">
              <Briefcase size={18} className="text-blue-600" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Role</p>
              <p className="font-semibold text-slate-900 truncate">{candidate.role}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2 bg-blue-50 rounded-lg shrink-0">
              <Award size={18} className="text-blue-600" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Score</p>
              <p className="font-semibold text-slate-900">{candidate.score}%</p>
            </div>
          </div>

          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2 bg-emerald-50 rounded-lg shrink-0">
              <CheckCircle size={18} className="text-emerald-600" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Status</p>
              <p className="font-semibold text-emerald-600">{candidate.status}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Answers Feed */}
      <section className="space-y-4" aria-label="Assessment Questions and Answers">
        {answers.map((item) => (
          <article
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm"
          >
            <div className="flex items-center justify-between gap-4 mb-4 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2 min-w-0">
                {item.type === "code" ? (
                  <Code2 size={18} className="text-purple-600 shrink-0" aria-hidden="true" />
                ) : (
                  <FileQuestion size={18} className="text-blue-600 shrink-0" aria-hidden="true" />
                )}
                <h2 className="font-bold text-slate-900 text-sm sm:text-base truncate">
                  Question {item.id}
                </h2>
              </div>
              <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold shrink-0">
                Marks: {item.marks}
              </span>
            </div>

            {/* Question Card */}
            <div className="mb-4">
              <h3 className="text-xs uppercase font-bold text-slate-400 mb-1.5 tracking-wider">
                Question Profile
              </h3>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 sm:p-4 text-sm text-slate-800 leading-relaxed">
                {item.question}
              </div>
            </div>

            {/* Answer Card */}
            <div>
              <h3 className="text-xs uppercase font-bold text-slate-400 mb-1.5 tracking-wider">
                Candidate Answer
              </h3>
              {item.type === "code" ? (
                <div className="relative rounded-xl overflow-hidden">
                  <pre className="bg-slate-900 text-emerald-400 p-3 sm:p-4 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed focus-within:ring-2 focus-within:ring-blue-500">
                    <code>{item.answer}</code>
                  </pre>
                </div>
              ) : (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 sm:p-4 text-sm text-slate-700 leading-relaxed">
                  {item.answer}
                </div>
              )}
            </div>
          </article>
        ))}
      </section>

      {/* Footer Summary Card */}
      <footer className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="font-bold text-slate-900 text-base sm:text-lg">
              Assessment Summary
            </h3>
            <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
              Candidate completed all questions successfully.
            </p>
          </div>

          <div className="flex sm:flex-col justify-between items-center sm:items-end border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
            <span className="text-xs sm:text-sm text-slate-400 font-medium uppercase tracking-wider">
              Final Score
            </span>
            <span className="text-3xl sm:text-4xl font-black text-blue-600 tracking-tight">
              85%
            </span>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default CandidateAnswers;