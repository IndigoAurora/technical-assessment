import React, { memo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Monitor,
  Camera,
  Mic,
  ShieldCheck,
  Clock3,
  FileText,
  CheckCircle2,
} from "lucide-react";

const GUIDELINES = [
  {
    id: "g1",
    icon: Monitor,
    text: "Use a stable internet connection throughout the assessment.",
    iconColor: "text-blue-700 bg-blue-50",
  },
  {
    id: "g2",
    icon: Camera,
    text: "Camera must remain enabled during the assessment.",
    iconColor: "text-blue-700 bg-blue-50",
  },
  {
    id: "g3",
    icon: Mic,
    text: "Microphone access is required.",
    iconColor: "text-blue-700 bg-blue-50",
  },
  {
    id: "g4",
    icon: ShieldCheck,
    text: "Tab switching, minimizing, or leaving the page is prohibited.",
    iconColor: "text-red-700 bg-red-50",
  },
  {
    id: "g5",
    icon: FileText,
    text: "Copy-paste and external assistance are not allowed.",
    iconColor: "text-amber-700 bg-amber-50",
  },
  {
    id: "g6",
    icon: Clock3,
    text: "The assessment timer cannot be paused.",
    iconColor: "text-purple-700 bg-purple-50",
  },
  {
    id: "g7",
    icon: CheckCircle2,
    text: "Your assessment will be automatically submitted when time expires.",
    iconColor: "text-emerald-700 bg-emerald-50",
  },
];

const SUMMARY_ITEMS = [
  {
    id: "s1",
    label: "Role",
    value: "Full Stack Developer",
    highlight: false,
  },
  {
    id: "s2",
    label: "Duration",
    value: "90 Minutes",
    highlight: false,
  },
  {
    id: "s3",
    label: "Questions",
    value: "20",
    highlight: false,
  },
  {
    id: "s4",
    label: "Passing Score",
    value: "70%",
    highlight: true,
  },
];

const Instructions = memo(() => {
  const navigate = useNavigate();

  return (
    <main
      className="bg-slate-50 min-h-screen px-4 py-6 sm:p-6 md:p-8"
      aria-labelledby="page-title"
    >
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <header className="bg-white rounded-xl md:rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm">
          <h1
            id="page-title"
            className="text-2xl sm:text-3xl font-bold text-[#0F1F5C] tracking-tight"
          >
            Assessment Instructions
          </h1>

          <p className="text-slate-600 text-sm sm:text-base mt-2 font-medium">
            Please read all instructions carefully before
            starting.
          </p>
        </header>

        {/* Guidelines */}
        <section
          className="bg-white rounded-xl md:rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
          aria-labelledby="guidelines-heading"
        >
          <h2
            id="guidelines-heading"
            className="text-lg sm:text-xl font-bold text-slate-900 mb-6"
          >
            Important Guidelines
          </h2>

          <ul className="space-y-4">
            {GUIDELINES.map(
              ({
                id,
                icon: Icon,
                text,
                iconColor,
              }) => (
                <li
                  key={id}
                  className="flex items-start sm:items-center gap-3 sm:gap-4 p-2 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div
                    className={`p-2 rounded-lg shrink-0 ${iconColor}`}
                  >
                    <Icon
                      className="w-5 h-5"
                      strokeWidth={2.25}
                    />
                  </div>

                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-medium">
                    {text}
                  </p>
                </li>
              )
            )}
          </ul>
        </section>

        {/* Assessment Summary */}
        <section
          className="bg-white rounded-xl md:rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
          aria-labelledby="summary-heading"
        >
          <h2
            id="summary-heading"
            className="text-lg sm:text-xl font-bold text-slate-900 mb-6"
          >
            Assessment Summary
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SUMMARY_ITEMS.map(
              ({
                id,
                label,
                value,
                highlight,
              }) => (
                <div
                  key={id}
                  className="bg-slate-50 border border-slate-100 rounded-xl p-4 hover:border-slate-200 transition-all"
                >
                  <span className="text-slate-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">
                    {label}
                  </span>

                  <div
                    className={`text-base sm:text-lg font-bold mt-2 ${
                      highlight
                        ? "text-emerald-700"
                        : "text-slate-800"
                    }`}
                  >
                    {value}
                  </div>
                </div>
              )
            )}
          </div>
        </section>

        {/* Footer Buttons */}
        <footer className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate("/assessment")}
            className="w-full sm:w-auto px-8 py-3.5 border border-slate-300 rounded-xl font-semibold text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100 transition-all text-sm sm:text-base shadow-sm"
          >
            Back
          </button>

          <button
            type="button"
            onClick={() => navigate("/assessment")}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all text-sm sm:text-base shadow-sm"
          >
            Start Assessment
          </button>
        </footer>
      </div>
    </main>
  );
});

Instructions.displayName = "Instructions";

export default Instructions;