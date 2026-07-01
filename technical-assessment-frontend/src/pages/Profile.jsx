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
    <main className="min-h-screen bg-[#F5F7FB] p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">

        {/* Profile Hero */}
        <div className="bg-gradient-to-r from-sky-50 to-blue-50 border border-sky-100 rounded-3xl p-8 shadow-sm mb-6">
          <div className="flex flex-col md:flex-row items-center gap-6">

            <div className="w-24 h-24 rounded-full bg-white shadow-sm flex items-center justify-center">
              <span className="text-4xl font-bold text-[#0F1F5C]">
                K
              </span>
            </div>

            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-[#0F1F5C]">
                Kajal Kashayp
              </h1>

              <p className="text-slate-500 mt-1">
                Candidate
              </p>

              <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-4">

                <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-xl text-sm font-medium">
                  Full Stack Developer
                </span>

                <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-xl text-sm font-medium">
                  Shnoor Technologies
                </span>

                <span className="bg-green-100 text-green-700 px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2">
                  <CheckCircle size={14} />
                  Ready For Assessment
                </span>

              </div>
            </div>
          </div>
        </div>

        {/* Information Grid */}
        <div className="grid lg:grid-cols-3 gap-6">

          {/* Personal Information */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-xl font-bold text-[#0F1F5C] mb-6">
              Personal Information
            </h2>

            <div className="space-y-5">

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 hover:bg-blue-50 transition">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <User className="text-blue-600" size={20} />
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Full Name
                  </p>

                  <h3 className="font-semibold text-slate-900">
                    Kajal Kashayp
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 hover:bg-blue-50 transition">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <Mail className="text-blue-600" size={20} />
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Email Address
                  </p>

                  <h3 className="font-semibold text-slate-900">
                    kajal@example.com
                  </h3>
                </div>
              </div>

            </div>
          </div>

          {/* Application Information */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-xl font-bold text-[#0F1F5C] mb-6">
              Application Information
            </h2>

            <div className="space-y-5">

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 hover:bg-blue-50 transition">
                <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center">
                  <Building2
                    className="text-indigo-600"
                    size={20}
                  />
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Company
                  </p>

                  <h3 className="font-semibold text-slate-900">
                    Shnoor Technologies
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 hover:bg-blue-50 transition">
                <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                  <Briefcase
                    className="text-purple-600"
                    size={20}
                  />
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Applied Role
                  </p>

                  <h3 className="font-semibold text-slate-900">
                    Full Stack Developer
                  </h3>
                </div>
              </div>

            </div>
          </div>

          {/* Resume */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-xl font-bold text-[#0F1F5C] mb-6">
              Resume
            </h2>

            <div className="bg-slate-50 rounded-2xl p-5">

              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center">
                  <FileText
                    className="text-blue-600"
                    size={24}
                  />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    Kajal_Kashayp_Resume.pdf
                  </h3>

                  <p className="text-sm text-slate-500">
                    Uploaded via Job Portal
                  </p>
                </div>
              </div>

              <button className="w-full flex items-center justify-center gap-2 bg-[#0B1E66] hover:bg-[#08154A] text-white py-3 rounded-xl font-semibold transition">
                <Download size={18} />
                Download Resume
              </button>

            </div>
          </div>

        </div>

      </div>
    </main>
  );
};

export default Profile;