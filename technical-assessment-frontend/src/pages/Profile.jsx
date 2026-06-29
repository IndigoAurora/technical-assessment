import {
  User,
  Mail,
  Building2,
  Briefcase,
  FileText,
  Download,
} from "lucide-react";

const Profile = () => {
  return (
    <main className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm mb-6">
          <h1 className="text-3xl font-bold text-[#0F1F5C]">
            Candidate Profile
          </h1>

          <p className="text-slate-500 mt-2">
            Review your application details and resume.
          </p>
        </div>

        {/* Candidate Details */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm mb-6">

          <h2 className="text-xl font-semibold text-slate-900 mb-6">
            Candidate Details
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
              <User className="text-blue-600" size={24} />

              <div>
                <p className="text-sm text-slate-500">
                  Full Name
                </p>

                <h3 className="font-semibold">
                  Kajal Sharma
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
              <Mail className="text-blue-600" size={24} />

              <div>
                <p className="text-sm text-slate-500">
                  Email Address
                </p>

                <h3 className="font-semibold">
                  kajal@example.com
                </h3>
              </div>
            </div>

          </div>

        </div>

        {/* Job Details */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm mb-6">

          <h2 className="text-xl font-semibold text-slate-900 mb-6">
            Job Details
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
              <Building2 className="text-blue-600" size={24} />

              <div>
                <p className="text-sm text-slate-500">
                  Company
                </p>

                <h3 className="font-semibold">
                  Shnoor Technologies
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
              <Briefcase className="text-blue-600" size={24} />

              <div>
                <p className="text-sm text-slate-500">
                  Applied Role
                </p>

                <h3 className="font-semibold">
                  Full Stack Developer
                </h3>
              </div>
            </div>

          </div>

        </div>

        {/* Resume */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">

          <h2 className="text-xl font-semibold text-slate-900 mb-6">
            Resume
          </h2>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-5 bg-slate-50 rounded-xl">

            <div className="flex items-center gap-4">
              <FileText
                size={28}
                className="text-blue-600"
              />

              <div>
                <h3 className="font-semibold">
                  Kajal_Sharma_Resume.pdf
                </h3>

                <p className="text-sm text-slate-500">
                  Uploaded via Job Portal
                </p>
              </div>
            </div>

            <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition">
              <Download size={18} />
              Download Resume
            </button>

          </div>

        </div>

      </div>
    </main>
  );
};

export default Profile;