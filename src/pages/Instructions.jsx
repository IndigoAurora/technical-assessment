import {
  Monitor,
  Camera,
  Mic,
  ShieldCheck,
  Clock3,
  FileText,
  CheckCircle2,
} from "lucide-react";

const Instructions = () => {
  return (
    <main className="bg-slate-50 min-h-screen p-6">

      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 mb-6">

          <h1 className="text-3xl font-bold text-[#0F1F5C]">
            Assessment Instructions
          </h1>

          <p className="text-slate-500 mt-2">
            Please read all instructions carefully before starting.
          </p>

        </div>

        {/* Instructions */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 mb-6">

          <h2 className="text-xl font-semibold mb-6">
            Important Guidelines
          </h2>

          <div className="space-y-5">

            <div className="flex items-center gap-4">
              <Monitor className="text-blue-600" />
              <p>Use a stable internet connection throughout the assessment.</p>
            </div>

            <div className="flex items-center gap-4">
              <Camera className="text-blue-600" />
              <p>Camera must remain enabled during the assessment.</p>
            </div>

            <div className="flex items-center gap-4">
              <Mic className="text-blue-600" />
              <p>Microphone access is required.</p>
            </div>

            <div className="flex items-center gap-4">
              <ShieldCheck className="text-red-500" />
              <p>Tab switching, minimizing, or leaving the page is prohibited.</p>
            </div>

            <div className="flex items-center gap-4">
              <FileText className="text-orange-500" />
              <p>Copy-paste and external assistance are not allowed.</p>
            </div>

            <div className="flex items-center gap-4">
              <Clock3 className="text-purple-500" />
              <p>The assessment timer cannot be paused.</p>
            </div>

            <div className="flex items-center gap-4">
              <CheckCircle2 className="text-green-600" />
              <p>Your assessment will be automatically submitted when time expires.</p>
            </div>

          </div>

        </div>

        {/* Assessment Summary */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 mb-6">

          <h2 className="text-xl font-semibold mb-6">
            Assessment Summary
          </h2>

          <div className="grid md:grid-cols-4 gap-4">

            <div className="bg-slate-50 rounded-xl p-4">
              <p className="text-slate-500 text-sm">Role</p>
              <h3 className="font-semibold mt-1">
                Full Stack Developer
              </h3>
            </div>

            <div className="bg-slate-50 rounded-xl p-4">
              <p className="text-slate-500 text-sm">Duration</p>
              <h3 className="font-semibold mt-1">
                90 Minutes
              </h3>
            </div>

            <div className="bg-slate-50 rounded-xl p-4">
              <p className="text-slate-500 text-sm">Questions</p>
              <h3 className="font-semibold mt-1">
                20
              </h3>
            </div>

            <div className="bg-slate-50 rounded-xl p-4">
              <p className="text-slate-500 text-sm">Passing Score</p>
              <h3 className="font-semibold mt-1 text-green-600">
                70%
              </h3>
            </div>

          </div>

        </div>

        {/* Buttons */}
        <div className="flex justify-between">

          <button className="px-6 py-3 border border-slate-300 rounded-xl hover:bg-slate-100">
            Back
          </button>

          <button className="px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
            I Understand, Continue
          </button>

        </div>

      </div>

    </main>
  );
};

export default Instructions;