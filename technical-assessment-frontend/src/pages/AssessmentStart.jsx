import {
  PlayCircle,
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

  const handleStartAssessment = () => {
    sessionStorage.setItem("assessmentStarted", "true");
    navigate("/assessment-test");
  };

  return (
    <main className="bg-slate-50 min-h-screen flex items-center justify-center p-6">

      <div className="bg-white w-full max-w-4xl rounded-3xl border border-slate-200 shadow-sm p-10">

        <div className="text-center">

          <h1 className="text-4xl font-bold text-[#0F1F5C]">
            SHNOOR Technical Assessment
          </h1>

          <p className="text-slate-500 mt-3 text-lg">
            Please review the assessment details before starting.
          </p>

        </div>

        {/* Assessment Details */}
        <div className="grid md:grid-cols-3 gap-5 mt-10">

          <div className="bg-slate-50 rounded-2xl p-6 text-center">
            <Clock3 className="mx-auto text-blue-600 mb-3" size={30} />
            <h3 className="font-semibold text-lg">90 Minutes</h3>
            <p className="text-slate-500 text-sm mt-1">
              Assessment Duration
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6 text-center">
            <FileText className="mx-auto text-blue-600 mb-3" size={30} />
            <h3 className="font-semibold text-lg">20 Questions</h3>
            <p className="text-slate-500 text-sm mt-1">
              Total Questions
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6 text-center">
            <Trophy className="mx-auto text-green-600 mb-3" size={30} />
            <h3 className="font-semibold text-lg">70%</h3>
            <p className="text-slate-500 text-sm mt-1">
              Passing Score
            </p>
          </div>

        </div>

        {/* Rules */}
        <div className="mt-10">

          <h2 className="text-xl font-semibold mb-5">
            Assessment Rules
          </h2>

          <div className="space-y-4">

            <div className="flex gap-3 items-center">
              <Camera className="text-blue-600" />
              <p>Camera must remain enabled during assessment.</p>
            </div>

            <div className="flex gap-3 items-center">
              <Mic className="text-blue-600" />
              <p>Microphone permission is required.</p>
            </div>

            <div className="flex gap-3 items-center">
              <ShieldCheck className="text-red-500" />
              <p>Tab switching and leaving the page are monitored.</p>
            </div>

            <div className="flex gap-3 items-center">
              <Clock3 className="text-orange-500" />
              <p>The timer starts immediately after clicking Start Assessment.</p>
            </div>

          </div>

        </div>

        {/* Start Button */}
        <div className="mt-10">

          <button
            onClick={handleStartAssessment}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-semibold text-lg flex items-center justify-center gap-3 transition"
          >
            <PlayCircle size={22} />
            Start Assessment
          </button>

        </div>

      </div>

    </main>
  );
};

export default AssessmentStart;