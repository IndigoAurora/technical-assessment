import React from "react";
import {
  User,
  Mail,
  Building2,
  Briefcase,
  FileText,
  Download,
  CheckCircle,
} from "lucide-react";

const Profile = () => {
  return (
    <main className="min-h-screen bg-[#F5F7FB] px-4 py-6 sm:p-6 lg:p-8" aria-label="Candidate Profile Management">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Profile Hero Section */}
        <section 
          className="bg-gradient-to-r from-sky-50 to-blue-50 border border-sky-100 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-sm"
          aria-labelledby="hero-candidate-name"
        >
          <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-6">
            {/* Avatar block with hidden descriptive label for screen readers */}
            <div 
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0"
              aria-hidden="true"
            >
              <span className="text-3xl sm:text-4xl font-bold text-[#0F1F5C]">
                K
              </span>
            </div>

            <div className="flex-1 text-center sm:text-left min-w-0 w-full">
              <h1 id="hero-candidate-name" className="text-2xl sm:text-3xl font-bold text-[#0F1F5C] tracking-tight truncate">
                Kajal Kashayp
              </h1>

              <p className="text-slate-600 font-medium mt-0.5 text-sm sm:text-base">
                Candidate
              </p>

              <div className="flex flex-wrap justify-center sm:justify-start gap-2 sm:gap-3 mt-4">
                <span className="bg-blue-100 text-blue-800 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold">
                  Full Stack Developer
                </span>

                <span className="bg-indigo-100 text-indigo-800 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold">
                  Shnoor Technologies
                </span>

                <span className="bg-emerald-100 text-emerald-800 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5">
                  <CheckCircle size={14} className="flex-shrink-0" aria-hidden="true" />
                  Ready For Assessment
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Information Grid layout changing structurally per device boundary */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Personal Information */}
          <section 
            className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm flex flex-col justify-between"
            aria-labelledby="personal-info-heading"
          >
            <div>
              <h2 id="personal-info-heading" className="text-lg sm:text-xl font-bold text-[#0F1F5C] mb-5 sm:mb-6">
                Personal Information
              </h2>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 hover:bg-blue-50/60 transition-colors duration-200">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0" aria-hidden="true">
                    <User className="text-blue-700" size={20} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-sm text-slate-500 font-medium">Full Name</p>
                    <h3 className="font-semibold text-slate-900 text-sm sm:text-base truncate">Kajal Kashayp</h3>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 hover:bg-blue-50/60 transition-colors duration-200">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0" aria-hidden="true">
                    <Mail className="text-blue-700" size={20} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-sm text-slate-500 font-medium">Email Address</p>
                    <h3 className="font-semibold text-slate-900 text-sm sm:text-base truncate">
                      <a href="mailto:kajal@example.com" className="hover:underline focus:outline-none focus:ring-2 focus:ring-blue-600 rounded">
                        kajal@example.com
                      </a>
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Application Information */}
          <section 
            className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm flex flex-col justify-between"
            aria-labelledby="application-info-heading"
          >
            <div>
              <h2 id="application-info-heading" className="text-lg sm:text-xl font-bold text-[#0F1F5C] mb-5 sm:mb-6">
                Application Information
              </h2>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 hover:bg-blue-50/60 transition-colors duration-200">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-indigo-100 flex items-center justify-center flex-shrink-0" aria-hidden="true">
                    <Building2 className="text-indigo-700" size={20} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-sm text-slate-500 font-medium">Company</p>
                    <h3 className="font-semibold text-slate-900 text-sm sm:text-base truncate">Shnoor Technologies</h3>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 hover:bg-blue-50/60 transition-colors duration-200">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-purple-100 flex items-center justify-center flex-shrink-0" aria-hidden="true">
                    <Briefcase className="text-purple-700" size={20} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-sm text-slate-500 font-medium">Applied Role</p>
                    <h3 className="font-semibold text-slate-900 text-sm sm:text-base truncate">Full Stack Developer</h3>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Resume Block */}
          <section 
            className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm flex flex-col justify-between md:col-span-2 lg:col-span-1"
            aria-labelledby="resume-info-heading"
          >
            <div>
              <h2 id="resume-info-heading" className="text-lg sm:text-xl font-bold text-[#0F1F5C] mb-5 sm:mb-6">
                Resume
              </h2>

              <div className="bg-slate-50 rounded-xl sm:rounded-2xl p-4 sm:p-5">
                <div className="flex items-center gap-4 mb-5 min-w-0">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0" aria-hidden="true">
                    <FileText className="text-blue-700" size={24} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-slate-900 text-sm sm:text-base truncate">
                      Kajal_Kashayp_Resume.pdf
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 truncate">
                      Uploaded via Job Portal
                    </p>
                  </div>
                </div>

                <button 
                  type="button"
                  aria-label="Download Kajal Kashayp's Resume"
                  className="w-full flex items-center justify-center gap-2 bg-[#0B1E66] hover:bg-[#08154A] text-white py-3 px-4 rounded-xl font-semibold transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-blue-300"
                >
                  <Download size={18} aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              </div>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
};

export default React.memo(Profile);