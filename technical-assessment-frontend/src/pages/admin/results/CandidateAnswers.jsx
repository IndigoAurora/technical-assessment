import React from "react";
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

const CandidateAnswers = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const candidate = {
    name: "Priya Sharma",
    email: "priya@gmail.com",
    role: "Frontend Developer",
    assessment: "Frontend Developer Test",
    score: 85,
    status: "Passed",
  };

  const answers = [
    {
      id: 1,
      type: "text",
      question: "What is React?",
      answer:
        "React is a JavaScript library used to build user interfaces using reusable components.",
      marks: "8/10",
    },
    {
      id: 2,
      type: "text",
      question: "Explain useState Hook.",
      answer:
        "useState is a React Hook that allows functional components to manage state.",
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
      answer:
        "Virtual DOM is a lightweight copy of the actual DOM used by React to improve rendering performance.",
      marks: "8/10",
    },
  ];

  return (
    <div className="p-4 bg-[#F8FAFC] min-h-screen space-y-4">
      {/* Header */}

      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50"
        >
          <ArrowLeft size={18} />
        </button>

        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Candidate Answers
          </h1>

          <p className="text-slate-500 text-sm">
            Review submitted assessment answers
          </p>
        </div>
      </div>

      {/* Candidate Overview */}

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="grid md:grid-cols-5 gap-4">
          <div className="flex items-center gap-3">
            <User
              size={18}
              className="text-blue-600"
            />
            <div>
              <p className="text-xs text-slate-400">
                Candidate
              </p>
              <p className="font-semibold">
                {candidate.name}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Mail
              size={18}
              className="text-blue-600"
            />
            <div>
              <p className="text-xs text-slate-400">
                Email
              </p>
              <p className="font-semibold">
                {candidate.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Briefcase
              size={18}
              className="text-blue-600"
            />
            <div>
              <p className="text-xs text-slate-400">
                Role
              </p>
              <p className="font-semibold">
                {candidate.role}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Award
              size={18}
              className="text-blue-600"
            />
            <div>
              <p className="text-xs text-slate-400">
                Score
              </p>
              <p className="font-semibold">
                {candidate.score}%
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <CheckCircle
              size={18}
              className="text-emerald-600"
            />
            <div>
              <p className="text-xs text-slate-400">
                Status
              </p>
              <p className="font-semibold text-emerald-600">
                {candidate.status}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Answers */}

      <div className="space-y-4">
        {answers.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                {item.type === "code" ? (
                  <Code2
                    size={18}
                    className="text-purple-600"
                  />
                ) : (
                  <FileQuestion
                    size={18}
                    className="text-blue-600"
                  />
                )}

                <h2 className="font-bold text-slate-900">
                  Question {item.id}
                </h2>
              </div>

              <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold">
                Marks: {item.marks}
              </span>
            </div>

            {/* Question */}

            <div className="mb-4">
              <p className="text-xs uppercase font-semibold text-slate-400 mb-2">
                Question
              </p>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                {item.question}
              </div>
            </div>

            {/* Answer */}

            <div>
              <p className="text-xs uppercase font-semibold text-slate-400 mb-2">
                Candidate Answer
              </p>

              {item.type === "code" ? (
                <pre className="bg-slate-900 text-green-400 p-4 rounded-xl overflow-x-auto text-sm">
                  <code>{item.answer}</code>
                </pre>
              ) : (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-700">
                  {item.answer}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Summary */}

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900">
              Assessment Summary
            </h3>

            <p className="text-slate-500 text-sm mt-1">
              Candidate completed all questions successfully.
            </p>
          </div>

          <div className="text-right">
            <p className="text-sm text-slate-400">
              Final Score
            </p>

            <h2 className="text-4xl font-bold text-blue-600">
              85%
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateAnswers;