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

  const handleStartAssessment = () => {
    sessionStorage.setItem("assessmentStarted", "true");
    navigate("/assessment-test");
  };

  return (
    <main className="bg-[#F4F6FA] min-h-screen flex items-center justify-center p-6 flex-1">
      <div className="bg-white w-full max-w-4xl rounded-[32px] border border-slate-100 shadow-sm p-12 relative overflow-hidden">
        
        {/* Title Header Section */}
        <div className="text-center">
          <h1 className="text-3xl font-extrabold text-[#0B1E66] tracking-tight">
            SHNOOR Technical Assessment
          </h1>
          <p className="text-slate-400 mt-2 text-sm font-medium">
            Please review the assessment details before starting.
          </p>
          <div className="w-8 h-[3px] bg-blue-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Assessment Details Metrics Grid */}
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          
          {/* Duration Card */}
          <div className="bg-[#EDF3FF] rounded-2xl p-5 flex items-center gap-4 border border-blue-50/50">
            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-blue-600 shadow-sm shrink-0">
              <Clock3 size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-lg leading-tight">90 Minutes</h3>
              <p className="text-slate-400 text-xs font-medium mt-0.5">
                Assessment Duration
              </p>
            </div>
          </div>

          {/* Total Questions Card */}
          <div className="bg-[#F4EFFF] rounded-2xl p-5 flex items-center gap-4 border border-purple-50/50">
            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-purple-600 shadow-sm shrink-0">
              <FileText size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-lg leading-tight">20 Questions</h3>
              <p className="text-slate-400 text-xs font-medium mt-0.5">
                Total Questions
              </p>
            </div>
          </div>

          {/* Passing Score Card */}
          <div className="bg-[#EBFCEF] rounded-2xl p-5 flex items-center gap-4 border border-green-50/50">
            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-green-600 shadow-sm shrink-0">
              <Trophy size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-lg leading-tight">70%</h3>
              <p className="text-slate-400 text-xs font-medium mt-0.5">
                Passing Score
              </p>
            </div>
          </div>

        </div>

        {/* Assessment Rules Section */}
        <div className="mt-12">
          <h2 className="text-lg font-bold text-slate-800 mb-6">
            Assessment Rules
          </h2>

          <div className="divide-y divide-slate-100/80 border-t border-b border-slate-100/80">
            
            {/* Rule 1 */}
            <div className="flex gap-4 items-center py-4">
              <div className="w-9 h-9 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Camera size={16} />
              </div>
              <p className="text-slate-600 text-sm font-medium">
                Camera must remain enabled during assessment.
              </p>
            </div>

            {/* Rule 2 */}
            <div className="flex gap-4 items-center py-4">
              <div className="w-9 h-9 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                <Mic size={16} />
              </div>
              <p className="text-slate-600 text-sm font-medium">
                Microphone permission is required.
              </p>
            </div>

            {/* Rule 3 */}
            <div className="flex gap-4 items-center py-4">
              <div className="w-9 h-9 rounded-full bg-red-50 text-red-500 flex items-center justify-center shrink-0">
                <ShieldCheck size={16} />
              </div>
              <p className="text-slate-600 text-sm font-medium">
                Tab switching and leaving the page are monitored.
              </p>
            </div>

            {/* Rule 4 */}
            <div className="flex gap-4 items-center py-4">
              <div className="w-9 h-9 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                <Clock3 size={16} />
              </div>
              <p className="text-slate-600 text-sm font-medium">
                The timer starts immediately after clicking Start Assessment.
              </p>
            </div>

          </div>
        </div>

        {/* Action Call-to-action Button */}
        <div className="mt-10">
          <button
            onClick={handleStartAssessment}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2 shadow-lg shadow-blue-600/10 hover:shadow-blue-600/20 transition-all duration-200"
          >
            <Play size={16} fill="white" className="ml-1" />
            Start Assessment
          </button>
        </div>

      </div>
    </main>
  );
};

export default AssessmentStart;