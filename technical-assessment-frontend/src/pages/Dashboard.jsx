import React, { useCallback } from "react";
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

// --- MEMOIZED ACCESSIBLE SUB-COMPONENTS ---

const OverviewCard = React.memo(({ icon: Icon, title, value, color }) => (
  <div className="border border-slate-200 rounded-2xl p-4 sm:p-5 hover:shadow-md transition-all duration-300 bg-white group focus-within:ring-2 focus-within:ring-blue-600">
    <div 
      className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl ${color} text-white flex items-center justify-center mb-3 sm:mb-4 transition-transform group-hover:scale-105`}
      aria-hidden="true"
    >
      <Icon size={20} className="shrink-0" />
    </div>
    <p className="text-slate-500 text-xs sm:text-sm font-medium tracking-wide">{title}</p>
    <p className="font-bold text-sm sm:text-base md:text-lg text-slate-900 mt-1 break-words leading-tight">
      {value}
    </p>
  </div>
));
OverviewCard.displayName = "OverviewCard";

const Feature = React.memo(({ icon: Icon, title, desc }) => (
  <div className="flex gap-3 sm:gap-4 items-start">
    <div 
      className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0"
      aria-hidden="true"
    >
      <Icon size={18} className="sm:w-5 sm:h-5" />
    </div>
    <div>
      <h4 className="font-bold text-slate-900 text-xs sm:text-sm md:text-base">
        {title}
      </h4>
      <p className="text-slate-500 text-[11px] sm:text-xs md:text-sm mt-0.5 leading-relaxed">
        {desc}
      </p>
    </div>
  </div>
));
Feature.displayName = "Feature";

const Instruction = React.memo(({ icon: Icon, text }) => (
  <div className="flex items-center gap-3 sm:gap-4 border-b border-slate-100 pb-3 sm:pb-4 last:border-none last:pb-0">
    <div 
      className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0"
      aria-hidden="true"
    >
      <Icon size={16} className="sm:w-[18px] sm:h-[18px]" />
    </div>
    <p className="text-slate-700 text-xs sm:text-sm md:text-base leading-relaxed">{text}</p>
  </div>
));
Instruction.displayName = "Instruction";

const Tag = React.memo(({ text }) => (
  <span className="border border-blue-400/40 bg-blue-950/60 rounded-xl px-2.5 py-1 text-[11px] sm:text-xs font-medium tracking-wide text-blue-100 whitespace-nowrap">
    {text}
  </span>
));
Tag.displayName = "Tag";

// --- MAIN ACCESSIBLE DASHBOARD COMPONENT ---

const Dashboard = () => {
  const navigate = useNavigate();

  const handleStartAssessment = useCallback(() => {
    navigate("/assessment");
  }, [navigate]);

  const handleGoToInstructions = useCallback(() => {
    navigate("/instructions");
  }, [navigate]);

  return (
    <div className="min-h-screen bg-[#F5F7FB] antialiased selection:bg-blue-500 selection:text-white">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4 sticky top-0 z-30 shadow-sm backdrop-blur-md bg-white/95">
        <h1 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 tracking-tight">
          Welcome back, Kajal <span role="img" aria-label="Waving hand">👋</span>
        </h1>

        <div className="flex items-center shrink-0">
          <div 
            className="flex items-center gap-2 sm:gap-3 rounded-xl p-1 pr-2 sm:pr-3 hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
            role="region"
            aria-label="User profile information"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#0B1E66] text-white flex items-center justify-center font-bold text-xs sm:text-sm shadow-sm shrink-0">
              K
            </div>
            <div className="hidden xs:block text-left">
              <p className="font-semibold text-slate-900 text-xs sm:text-sm leading-none">
                Kajal Kashyap
              </p>
              <p className="text-[10px] sm:text-xs text-slate-500 mt-1 font-medium">
                Candidate
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="p-3 sm:p-6 lg:p-8 max-w-[1600px] mx-auto space-y-4 sm:space-y-6">
        {/* Hero Section */}
        <section 
          className="bg-gradient-to-br from-[#EEF5FF] via-[#F5F9FF] to-[#EDF4FF] rounded-xl sm:rounded-2xl lg:rounded-[32px] p-4 sm:p-6 lg:p-10 border border-blue-100 shadow-sm overflow-hidden"
          aria-labelledby="hero-heading"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr_1fr] xl:grid-cols-[1.4fr_0.9fr_0.7fr] gap-6 lg:gap-8 items-center">
            {/* Left Column */}
            <div className="flex flex-col items-start text-left order-1">
              <span className="inline-flex bg-[#DDF8E7] text-green-800 px-2.5 py-1 rounded-lg text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-3 sm:mb-5">
                READY TO BEGIN
              </span>

              <h2 id="hero-heading" className="text-xl sm:text-3xl xl:text-4xl font-black text-[#102A7A] leading-tight tracking-tight">
                Showcase your skills.<br />
                Build your <span className="text-blue-600">future.</span>
              </h2>

              <p className="text-slate-600 text-xs sm:text-sm md:text-base mt-2 sm:mt-4 max-w-2xl leading-relaxed">
                You're all set to take the assessment. Read the instructions carefully before you begin.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mt-5 sm:mt-6 w-full sm:w-auto">
                <button 
                  onClick={handleStartAssessment}
                  className="bg-gradient-to-r from-[#0B1E66] to-[#2563EB] hover:shadow-md active:scale-98 transition-all duration-200 text-white px-5 sm:px-7 py-3 rounded-xl flex items-center justify-center gap-2 font-semibold text-xs sm:text-sm md:text-base focus:outline-none focus:ring-4 focus:ring-blue-600/30 whitespace-nowrap"
                  aria-label="Start your 90-minute assessment now"
                >
                  <Play size={14} className="sm:w-4 sm:h-4" fill="currentColor" aria-hidden="true" />
                  Start Assessment
                </button>

                <p className="text-slate-600 text-[11px] sm:text-xs font-semibold text-center sm:text-left tracking-wide px-1 whitespace-nowrap">
                  Takes ~90 Minutes
                </p>
              </div>
            </div>

            {/* Middle: Image Section */}
            <div className="flex justify-center order-3 lg:order-2 mt-2 lg:mt-0">
              <img
                src={dashboardHero}
                alt="Visual representation of coding and analytics dashboard overview"
                loading="eager"
                width="440"
                height="320"
                className="w-full max-w-[200px] sm:max-w-[260px] lg:max-w-[340px] xl:max-w-[420px] h-auto object-contain drop-shadow-sm"
              />
            </div>

            {/* Right: Security info block */}
            <div className="flex flex-col sm:grid sm:grid-cols-2 lg:flex lg:flex-col gap-3 order-2 lg:order-3 w-full">
              <div className="bg-white/80 backdrop-blur-sm border border-slate-200/80 rounded-xl p-3.5 sm:p-4 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0" aria-hidden="true">
                    <ShieldCheck size={18} className="sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-xs sm:text-sm">
                      Secure & Proctored
                    </h3>
                    <p className="text-slate-500 text-[11px] sm:text-xs mt-0.5 leading-normal">
                      Your assessment is monitored to ensure complete fairness.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-sm border border-slate-200/80 rounded-xl p-3.5 sm:p-4 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0" aria-hidden="true">
                    <ShieldCheck size={18} className="sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-xs sm:text-sm">
                      Fair & Transparent
                    </h3>
                    <p className="text-slate-500 text-[11px] sm:text-xs mt-0.5 leading-normal">
                      We ensure an accurate evaluation process for every developer.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Assessment Overview */}
        <section 
          className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-100"
          aria-labelledby="overview-heading"
        >
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 mb-4 border-b border-slate-50 pb-3">
            <h2 id="overview-heading" className="font-bold text-base sm:text-lg md:text-xl text-[#0B1E66] tracking-tight">
              Assessment Overview
            </h2>
            <p className="text-slate-400 text-[11px] sm:text-xs font-medium">
              Review all details thoroughly before you start
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            <OverviewCard
              icon={Building2}
              title="Company"
              value="Shnoor Technologies"
              color="bg-blue-600"
            />
            <OverviewCard
              icon={Briefcase}
              title="Role"
              value="Frontend Developer"
              color="bg-purple-600"
            />
            <OverviewCard
              icon={Clock3}
              title="Duration"
              value="90 Minutes"
              color="bg-orange-600"
            />
            <OverviewCard
              icon={FileText}
              title="Questions"
              value="20 Questions"
              color="bg-teal-600"
            />
            <OverviewCard
              icon={Trophy}
              title="Passing Score"
              value="70%"
              color="bg-green-600"
            />
          </div>
        </section>

        {/* Bottom Cards Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
          {/* Included */}
          <section 
            className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-100"
            aria-labelledby="included-heading"
          >
            <h3 id="included-heading" className="text-base sm:text-lg font-bold text-[#0B1E66] mb-4 tracking-tight border-b border-slate-50 pb-2">
              What's Included
            </h3>
            <div className="space-y-4">
              <Feature
                icon={Code2}
                title="Coding Challenges"
                desc="Solve real-world coding problems"
              />
              <Feature
                icon={Bug}
                title="Debugging Questions"
                desc="Identify and fix structural flaws in complex systems"
              />
              <Feature
                icon={BookOpen}
                title="MCQs & Technical Theory"
                desc="Test your runtime execution knowledge architecture"
              />
              <Feature
                icon={Brain}
                title="Problem Solving"
                desc="Assess critical algorithm engineering strategies"
              />
            </div>
          </section>

          {/* Instructions */}
          <section 
            className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-100"
            aria-labelledby="instructions-heading"
          >
            <h3 id="instructions-heading" className="text-base sm:text-lg font-bold text-[#0B1E66] mb-4 tracking-tight border-b border-slate-50 pb-2">
              Important Instructions
            </h3>
            <div className="space-y-3.5">
              <Instruction
                icon={Globe}
                text="Ensure an active, uninterrupted internet setup."
              />
              <Instruction
                icon={Camera}
                text="Keep hardware camera completely enabled at all times."
              />
              <Instruction
                icon={Mic}
                text="Microphone permissions are strictly mandatory."
              />
              <Instruction
                icon={ShieldCheck}
                text="Do not cycle web pages or native desktop panels."
              />
              <Instruction
                icon={Trophy}
                text="Anomalous processing results can prompt disqualification."
              />
            </div>
          </section>

          {/* Security */}
          <section 
            className="bg-[#081B65] rounded-xl sm:rounded-2xl p-4 sm:p-6 text-white overflow-hidden flex flex-col justify-between sm:col-span-2 xl:col-span-1"
            aria-labelledby="security-heading"
          >
            <div>
              <img
                src={securityImg}
                alt="End-to-end security token encryption workflow diagram"
                loading="lazy"
                width="280"
                height="140"
                className="w-full max-h-[130px] object-contain mb-4 rounded-xl mx-auto"
              />
              <h3 id="security-heading" className="text-lg sm:text-xl md:text-2xl font-extrabold text-center tracking-tight leading-tight">
                Your Security.<br />Our Priority.
              </h3>
              <p className="text-center text-blue-200/90 text-xs mt-2 max-w-md mx-auto leading-relaxed">
                A safe and highly secure ecosystem designed for fair evaluation parity.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-1.5 mt-5">
              <Tag text="Auto Proctoring" />
              <Tag text="Activity Monitoring" />
              <Tag text="Data Protection" />
            </div>
          </section>
        </div>

        {/* Footer CTA */}
        <footer className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm border border-slate-100">
          <div className="max-w-3xl">
            <h3 className="text-sm sm:text-base font-bold text-[#0B1E66] tracking-tight">
              Before you begin
            </h3>
            <p className="text-slate-500 text-xs mt-1 leading-relaxed">
              Please make sure you have fully certified each operational condition listed above to avert unexpected test terminations.
            </p>
          </div>

          <button 
            onClick={handleGoToInstructions}
            className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 transition-colors text-white px-5 py-3 rounded-xl flex items-center justify-center gap-2 font-semibold text-xs sm:text-sm w-full md:w-auto focus:outline-none focus:ring-4 focus:ring-blue-600/30 group whitespace-nowrap shadow-sm"
          >
            Go to Instructions
            <ArrowRight size={14} className="transform transition-transform group-hover:translate-x-0.5 sm:w-4 sm:h-4" aria-hidden="true" />
          </button>
        </footer>
      </main>
    </div>
  );
};

export default Dashboard;