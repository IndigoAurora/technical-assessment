import React, { useCallback, useMemo } from "react";
import {
  Play,
  Clock3,
  FileText,
  Trophy,
  Camera,
  Mic,
  ShieldCheck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const AssessmentStart = () => {
  const navigate = useNavigate();

  // Performance Optimization: Memoize navigation callback to prevent re-instantiation on renders
  const handleStartAssessment = useCallback(() => {
    try {
      sessionStorage.setItem("assessmentStarted", "true");
    } catch (error) {
      console.warn("Storage write failure, moving forward with routing:", error);
    }
    navigate("/assessment-test");
  }, [navigate]);

  // Accessibility & Best Practices: Externalized fixed structural data array for scalable, clean DOM mapping
  const metricsData = useMemo(() => [
    {
      id: "metric-duration",
      value: "90 Minutes",
      label: "Assessment Duration",
      bgColor: "bg-[#EDF3FF]",
      borderColor: "border-blue-100",
      iconColor: "text-blue-700",
      icon: Clock3,
    },
    {
      id: "metric-questions",
      value: "20 Questions",
      label: "Total Questions",
      bgColor: "bg-[#F4EFFF]",
      borderColor: "border-purple-100",
      iconColor: "text-purple-700",
      icon: FileText,
    },
    {
      id: "metric-score",
      value: "70%",
      label: "Passing Score",
      bgColor: "bg-[#EBFCEF]",
      borderColor: "border-green-100",
      iconColor: "text-green-700",
      icon: Trophy,
    },
  ], []);

  const rulesData = useMemo(() => [
    { icon: Camera, colorClass: "bg-blue-50 text-blue-700", text: "Camera must remain enabled during assessment." },
    { icon: Mic, colorClass: "bg-purple-50 text-purple-700", text: "Microphone permission is required." },
    { icon: ShieldCheck, colorClass: "bg-red-50 text-red-700", text: "Tab switching and leaving the page are monitored." },
    { icon: Clock3, colorClass: "bg-amber-50 text-amber-700", text: "The timer starts immediately after clicking Start Assessment." },
  ], []);

  return (
    <main className="bg-[#F8FAFC] min-h-screen flex items-center justify-center p-4 sm:p-6 md:p-8 flex-1">
      <div 
        className="bg-white w-full max-w-4xl rounded-2xl sm:rounded-[32px] border border-slate-200 shadow-sm p-6 sm:p-10 md:p-12 relative overflow-hidden"
        aria-labelledby="assessment-title"
        aria-describedby="assessment-description"
      >
        
        {/* Title Header Section */}
        <header className="text-center">
          <h1 
            id="assessment-title" 
            className="text-2xl sm:text-3xl font-extrabold text-[#0B1E66] tracking-tight"
          >
            SHNOOR Technical Assessment
          </h1>
          <p 
            id="assessment-description" 
            className="text-slate-500 mt-2 text-xs sm:text-sm font-medium max-w-md mx-auto"
          >
            Please review the assessment details and validation criteria before starting your session.
          </p>
          <div className="w-8 h-1 bg-blue-700 mx-auto mt-4 rounded-full" aria-hidden="true" />
        </header>

        {/* Assessment Details Metrics Grid */}
        <section 
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-10"
          aria-label="Assessment Parameters"
        >
          {metricsData.map(({ id, value, label, bgColor, borderColor, iconColor, icon: Icon }) => (
            <div 
              key={id} 
              className={`${bgColor} ${borderColor} rounded-2xl p-4 sm:p-5 flex items-center gap-4 border`}
            >
              <div 
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0"
                aria-hidden="true"
              >
                <Icon size={24} className={iconColor} />
              </div>
              <div>
                <span className="block font-bold text-slate-900 text-base sm:text-lg leading-tight">
                  {value}
                </span>
                <span className="block text-slate-500 text-xs font-medium mt-0.5">
                  {label}
                </span>
              </div>
            </div>
          ))}
        </section>

        {/* Assessment Rules Section */}
        <section className="mt-10 sm:mt-12" aria-label="Rules and Compliance">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 mb-4 sm:mb-6">
            Assessment Rules
          </h2>

          <ul className="divide-y divide-slate-100 border-t border-b border-slate-100 list-none pl-0 my-0">
            {rulesData.map((rule, idx) => {
              const RuleIcon = rule.icon;
              return (
                <li key={idx} className="flex gap-4 items-center py-3 sm:py-4">
                  <div 
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${rule.colorClass}`}
                    aria-hidden="true"
                  >
                    <RuleIcon size={16} />
                  </div>
                  <p className="text-slate-700 text-xs sm:text-sm font-medium leading-normal">
                    {rule.text}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Action Call-to-action Button */}
        <div className="mt-8 sm:mt-10">
          <button
            onClick={handleStartAssessment}
            className="w-full bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-200 text-white py-3.5 sm:py-4 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all duration-200"
            aria-label="Start the technical assessment now"
          >
            <Play size={16} fill="currentColor" className="ml-1" aria-hidden="true" />
            Start Assessment
          </button>
        </div>

      </div>
    </main>
  );
};

export default React.memo(AssessmentStart);