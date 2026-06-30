import { useNavigate } from "react-router-dom";
import {
  Play,
  Building2,
  Briefcase,
  Clock3,
  FileText,
  Trophy,
  Code2,
  Bug,
  BookOpen,
  Brain,
  Globe,
  Camera,
  Mic,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

import dashboardHero from "../assets/dashboard-hero.png";
import securityImg from "../assets/security.png";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F5F7FB]">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-10 py-5 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-slate-900">
          Welcome back, Kajal 👋
        </h2>

        <div className="flex items-center">
          

          <div className="flex items-center gap-3 cursor-pointer">
            <div className="w-11 h-11 rounded-full bg-[#0B1E66] text-white flex items-center justify-center font-bold">
              K
            </div>

            <div>
              <h4 className="font-semibold text-slate-900">
                Kajal Kashyap
              </h4>
              <p className="text-sm text-slate-500">
                Candidate
              </p>
            </div>

          
          </div>
        </div>
      </div>

      <div className="p-7 space-y-6">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-[#EEF5FF] via-[#F5F9FF] to-[#EDF4FF] rounded-[32px] p-10 border border-blue-100">
          <div className="grid lg:grid-cols-[1.4fr_0.9fr_0.7fr] gap-8 items-center">
            {/* Left */}
            <div>
              <span className="bg-[#DDF8E7] text-green-700 px-4 py-2 rounded-xl text-sm font-semibold">
                READY TO BEGIN
              </span>

              <h1 className="text-5xl font-bold text-[#102A7A] mt-6 leading-tight">
                Showcase your skills.
                <br />
                Build your{" "}
                <span className="text-blue-500">
                  future.
                </span>
              </h1>

              <p className="text-slate-600 text-lg mt-5 max-w-2xl">
                You're all set to take the assessment.
                Read the instructions carefully before
                you begin.
              </p>

              <div className="flex items-center gap-5 mt-8">
                <button 
                  onClick={() => navigate("/assessment")}
                  className="bg-gradient-to-r from-[#0B1E66] to-[#2563EB] hover:scale-105 transition-all duration-300 text-white px-8 py-4 rounded-xl flex items-center gap-3 font-semibold"
                >
                  <Play size={18} fill="white" />
                  Start Assessment
                </button>

                <p className="text-slate-600">
                  Takes ~90 Minutes
                </p>
              </div>
            </div>

            {/* Middle: Image Section */}
            <div className="flex justify-center xl:justify-center -ml-6">
              <img
                src={dashboardHero}
                alt="Hero"
                className="w-[460px] xl:w-[580px] object-contain"
              />
            </div>

            {/* Right: Security info block */}
            <div className="hidden lg:flex flex-col gap-5">
              <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                    <ShieldCheck
                      size={24}
                      className="text-blue-600"
                    />
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-900 text-lg">
                      Secure & Proctored
                    </h3>
                    <p className="text-slate-500 mt-1">
                      Your assessment is monitored
                      to ensure fairness.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                    <ShieldCheck
                      size={24}
                      className="text-blue-600"
                    />
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-900 text-lg">
                      Fair & Transparent
                    </h3>
                    <p className="text-slate-500 mt-1">
                      We ensure a fair evaluation
                      process for every candidate.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Assessment Overview */}
        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-bold text-2xl text-[#0B1E66]">
              Assessment Overview
            </h2>

            <p className="text-slate-500">
              Review all details before you start
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-5 gap-5">
            <OverviewCard
              icon={<Building2 />}
              title="Company"
              value="Shnoor Technologies"
              color="bg-blue-500"
            />

            <OverviewCard
              icon={<Briefcase />}
              title="Role"
              value="Frontend Developer"
              color="bg-purple-500"
            />

            <OverviewCard
              icon={<Clock3 />}
              title="Duration"
              value="90 Minutes"
              color="bg-orange-500"
            />

            <OverviewCard
              icon={<FileText />}
              title="Questions"
              value="20 Questions"
              color="bg-teal-500"
            />

            <OverviewCard
              icon={<Trophy />}
              title="Passing Score"
              value="70%"
              color="bg-green-500"
            />
          </div>
        </div>

        {/* Bottom Cards */}
        <div className="grid xl:grid-cols-3 gap-6">
          {/* Included */}
          <div className="bg-white rounded-3xl p-6 shadow-sm">
            <h3 className="text-2xl font-bold text-[#0B1E66] mb-6">
              What's Included
            </h3>

            <div className="space-y-6">
              <Feature
                icon={<Code2 />}
                title="Coding Challenges"
                desc="Solve real-world coding problems"
              />

              <Feature
                icon={<Bug />}
                title="Debugging Questions"
                desc="Identify and fix issues in code"
              />

              <Feature
                icon={<BookOpen />}
                title="MCQs & Technical Theory"
                desc="Test your technical knowledge"
              />

              <Feature
                icon={<Brain />}
                title="Problem Solving"
                desc="Assess your logical thinking"
              />
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-white rounded-3xl p-6 shadow-sm">
            <h3 className="text-2xl font-bold text-[#0B1E66] mb-6">
              Important Instructions
            </h3>

            <div className="space-y-5">
              <Instruction
                icon={<Globe />}
                text="Ensure a stable internet connection."
              />

              <Instruction
                icon={<Camera />}
                text="Keep your camera enabled at all times."
              />

              <Instruction
                icon={<Mic />}
                text="Microphone access is required."
              />

              <Instruction
                icon={<ShieldCheck />}
                text="Do not switch tabs or open applications."
              />

              <Instruction
                icon={<Trophy />}
                text="Suspicious activity may lead to disqualification."
              />
            </div>
          </div>

          {/* Security */}
          <div className="bg-[#081B65] rounded-3xl p-6 text-white overflow-hidden hover:shadow-2xl transition-all duration-300">
            <img
              src={securityImg}
              alt="Security"
              className="w-full mb-6"
            />

            <h3 className="text-3xl font-bold text-center">
              Your Security.
              <br />
              Our Priority.
            </h3>

            <p className="text-center text-blue-100 mt-4">
              A safe and secure assessment
              environment for a fair evaluation.
            </p>

            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <Tag text="Auto Proctoring" />
              <Tag text="Activity Monitoring" />
              <Tag text="Data Protection" />
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="bg-white rounded-3xl p-6 flex flex-col md:flex-row justify-between items-center gap-5 shadow-sm">
          <div>
            <h3 className="text-xl font-bold text-[#0B1E66]">
              Before you begin
            </h3>

            <p className="text-slate-600 mt-1">
              Please make sure you have read the
              instructions carefully to avoid any
              issues during the assessment.
            </p>
          </div>

          <button 
            onClick={() => navigate("/instructions")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-xl flex items-center gap-2 font-semibold"
          >
            Go to Instructions
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

const OverviewCard = ({ icon, title, value, color }) => (
  <div className="border border-slate-200 rounded-2xl p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
    <div className={`w-14 h-14 rounded-full ${color} text-white flex items-center justify-center mb-4`}>
      {icon}
    </div>
    <p className="text-slate-500 text-sm">{title}</p>
    <h4 className="font-bold text-lg text-slate-900 mt-1">
      {value}
    </h4>
  </div>
);

const Feature = ({ icon, title, desc }) => (
  <div className="flex gap-4">
    <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
      {icon}
    </div>
    <div>
      <h4 className="font-semibold text-slate-900">
        {title}
      </h4>
      <p className="text-slate-500 text-sm">
        {desc}
      </p>
    </div>
  </div>
);

const Instruction = ({ icon, text }) => (
  <div className="flex items-center gap-4 border-b pb-4 last:border-none">
    <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
      {icon}
    </div>
    <p className="text-slate-700">{text}</p>
  </div>
);

const Tag = ({ text }) => (
  <div className="border border-blue-400 rounded-xl px-4 py-2 text-sm">
    {text}
  </div>
);

export default Dashboard;