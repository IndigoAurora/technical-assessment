import { useNavigate } from "react-router-dom";
import {
  Building2,
  Briefcase,
  Clock3,
  FileText,
  Trophy,
  PlayCircle,
  CheckCircle2,
  Monitor,
  Camera,
  Mic,
  ShieldCheck,
  Code2,
  Bug,
  BookOpen,
  Headphones,
} from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <main className="bg-slate-50 min-h-screen p-4 sm:p-6 lg:p-8">

      {/* Welcome */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm mb-8">
        <div className="p-8">
          <p className="text-gray-500 text-lg">
            Welcome back,
          </p>

          <h1 className="text-4xl font-bold text-[#0F1F5C] mt-2">
            Kajal 👋
          </h1>

          <p className="text-gray-500 mt-4 text-lg">
            Ready to take the next step in your journey.
          </p>
        </div>
      </section>

      {/* Assessment Overview */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-8">
        <h2 className="text-xl font-semibold text-slate-800">
          Assessment Overview
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-6 mt-6">

          <div className="bg-slate-50 rounded-2xl p-6 text-center">
            <Building2 className="mx-auto text-blue-600 mb-3" size={28} />
            <p className="text-gray-500 text-sm">Company</p>
            <h3 className="font-semibold mt-1">Shnoor Technologies</h3>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6 text-center">
            <Briefcase className="mx-auto text-blue-600 mb-3" size={28} />
            <p className="text-gray-500 text-sm">Role</p>
            <h3 className="font-semibold mt-1">Full Stack Developer</h3>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6 text-center">
            <Clock3 className="mx-auto text-blue-600 mb-3" size={28} />
            <p className="text-gray-500 text-sm">Duration</p>
            <h3 className="font-semibold mt-1">90 Minutes</h3>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6 text-center">
            <FileText className="mx-auto text-blue-600 mb-3" size={28} />
            <p className="text-gray-500 text-sm">Questions</p>
            <h3 className="font-semibold mt-1">20 Questions</h3>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6 text-center">
            <Trophy className="mx-auto text-green-600 mb-3" size={28} />
            <p className="text-gray-500 text-sm">Passing Score</p>
            <h3 className="font-semibold text-green-600 mt-1">70%</h3>
          </div>

        </div>
      </section>

      {/* Status */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">

          <div>
            <h2 className="text-xl font-semibold mb-3">
              Assessment Status
            </h2>

            <span className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full font-medium">
              <CheckCircle2 size={18} />
              Ready to Start
            </span>

            <p className="text-gray-600 mt-4">
              Your assessment has been approved and is ready.
            </p>
          </div>

          <button
              onClick={() => navigate("/assessment-start")}
            className="bg-gradient-to-r from-blue-700 to-blue-500 text-white px-8 py-3 rounded-xl font-semibold flex items-center gap-2 hover:scale-105 transition"
          >
            <PlayCircle size={20} />
            Start Assessment
          </button>

        </div>
      </section>

      {/* Instructions + Included */}
      <div className="grid lg:grid-cols-2 gap-8 mb-8">

        <section className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-xl font-semibold mb-5">
            Important Instructions
          </h2>

          <div className="space-y-4">

            <div className="flex gap-3">
              <Monitor className="text-blue-600" />
              <p>Stable internet connection required.</p>
            </div>

            <div className="flex gap-3">
              <Camera className="text-blue-600" />
              <p>Keep camera enabled throughout assessment.</p>
            </div>

            <div className="flex gap-3">
              <Mic className="text-blue-600" />
              <p>Microphone access is required.</p>
            </div>

            <div className="flex gap-3">
              <ShieldCheck className="text-blue-600" />
              <p>Tab switching is monitored.</p>
            </div>

          </div>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-xl font-semibold mb-5">
            What's Included
          </h2>

          <div className="space-y-4">

            <div className="flex gap-3 items-center">
              <Code2 className="text-indigo-600" />
              <p>Coding Challenges</p>
            </div>

            <div className="flex gap-3 items-center">
              <Bug className="text-red-500" />
              <p>Debugging Questions</p>
            </div>

            <div className="flex gap-3 items-center">
              <BookOpen className="text-green-600" />
              <p>MCQs & Technical Theory</p>
            </div>

          </div>
        </section>

      </div>

      {/* Support */}
      <section className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">

        <div className="flex items-center gap-4">
          <Headphones className="text-blue-600" size={40} />

          <div>
            <h2 className="text-xl font-semibold">
              Need Help?
            </h2>

            <p className="text-gray-600 text-sm mt-1">
              Contact support if you face any issues.
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate("/support")}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"
        >
          Contact Support
        </button>

      </section>

    </main>
  );
};

export default Dashboard;