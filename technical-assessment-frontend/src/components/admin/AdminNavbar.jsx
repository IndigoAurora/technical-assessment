import {
  Search,
  CalendarDays,
  ChevronDown,
  UserCircle2,
} from "lucide-react";

const AdminNavbar = () => {
  return (
    <header className="bg-white border-b border-slate-100 px-8 h-20 flex items-center justify-between">
      {/* Left */}
      <div>
        <h2 className="text-2xl font-bold text-[#081B4B]">
          Admin Dashboard
        </h2>

        <p className="text-slate-500 text-sm mt-1">
          Manage assessments, candidates and results
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search anything..."
            className="w-80 pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        {/* Date */}
        <button className="flex items-center gap-2 px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium text-slate-700 hover:bg-slate-100 transition">
          <CalendarDays size={18} />
          June 24, 2026
          <ChevronDown size={15} />
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 pl-2">
          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
            <UserCircle2
              size={28}
              className="text-[#081B4B]"
            />
          </div>

          <div>
            <p className="font-semibold text-slate-800">
              Admin
            </p>

            <p className="text-xs text-slate-500">
              Administrator
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;