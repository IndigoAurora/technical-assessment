import {
  CalendarDays,
  UserCircle2,
  Menu,
} from "lucide-react";

const AdminNavbar = ({ setSidebarOpen }) => {
  const currentDate = new Date().toLocaleDateString(
    "en-US",
    {
      month: "long",
      day: "numeric",
      year: "numeric",
    }
  );

  return (
    <header className="bg-white border-b border-slate-100 px-4 md:px-6 lg:px-8 py-4 sticky top-0 z-30">
      <div className="flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          {/* Mobile Menu */}
          <button
            onClick={() => setSidebarOpen(true)}
            aria-label="Open Sidebar"
            className="lg:hidden p-2 rounded-xl border border-slate-200 hover:bg-slate-50 transition"
          >
            <Menu size={20} />
          </button>

          <div>
            <h2 className="text-xl md:text-2xl font-bold text-[#081B4B]">
              Admin Dashboard
            </h2>

            <p className="text-slate-500 text-xs md:text-sm mt-1 hidden sm:block">
              Manage assessments, candidates and results
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          {/* Current Date */}
          <div className="hidden md:flex items-center gap-2 px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium text-slate-700">
            <CalendarDays size={18} />
            <span>{currentDate}</span>
          </div>

          {/* Profile */}
          <button
            aria-label="Admin Profile"
            className="flex items-center gap-3 px-2 py-2 rounded-2xl hover:bg-slate-50 transition"
          >
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
              <UserCircle2
                size={28}
                className="text-[#081B4B]"
              />
            </div>

            <div className="hidden sm:block text-left">
              <p className="font-semibold text-slate-800 text-sm">
                Admin
              </p>

              <p className="text-xs text-slate-500">
                Administrator
              </p>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;