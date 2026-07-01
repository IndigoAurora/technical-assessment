import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  FileText,
  Trophy,
  Settings,
  LogOut,
  Monitor,
  ShieldAlert,
  BarChart3,
  BookOpen,
  ChevronDown,
} from "lucide-react";

const AdminSidebar = () => {
  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/admin/dashboard",
    },
    {
      name: "Candidates",
      icon: Users,
      path: "/admin/candidates",
    },
    {
      name: "Assessments",
      icon: FileText,
      path: "/admin/assessments",
    },
    {
      name: "Questions",
      icon: BookOpen,
      path: "/admin/questions",
    },
    {
      name: "Live Monitoring",
      icon: Monitor,
      path: "/admin/live-monitoring",
    },
    {
      name: "Violations",
      icon: ShieldAlert,
      path: "/admin/violations",
    },
    {
      name: "Results",
      icon: Trophy,
      path: "/admin/results",
    },
    {
      name: "Reports",
      icon: BarChart3,
      path: "/admin/reports",
    },
    {
      name: "Settings",
      icon: Settings,
      path: "/admin/settings",
    },
  ];

  return (
    <aside className="w-[270px] min-h-screen bg-[#081B4B] text-white flex flex-col justify-between shrink-0 font-sans shadow-xl">
      <div>
        {/* Logo Header Brand */}
        <div className="px-6 py-7 border-b border-blue-900/60 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 flex items-center justify-center font-black tracking-tighter text-base shadow-sm">
            S
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-wider leading-none">
              SHNOOR
            </h1>
            <p className="text-xs text-blue-300 font-medium mt-1">
              Assessment System
            </p>
          </div>
        </div>

        {/* Main Navigation Menu */}
        <nav className="flex-1 px-4 py-6">
          <div className="space-y-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md shadow-blue-900/30"
                        : "text-blue-100/70 hover:text-white hover:bg-white/5"
                    }`
                  }
                >
                  <Icon size={18} className="shrink-0" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </div>
        </nav>
      </div>

      {/* Admin Profile & Action Footer Block */}
      <div className="px-4 py-4 border-t border-blue-900/60 bg-[#06153b]">
        <div className="flex items-center justify-between bg-[#0B225C]/60 border border-blue-800/30 rounded-xl p-3">
          <div className="flex items-center gap-3">
            <img
              src="https://i.pravatar.cc/100?img=12"
              alt="Admin Profile"
              className="w-10 h-10 rounded-full object-cover border border-blue-400/20"
            />
            <div>
              <h4 className="font-semibold text-sm text-white leading-none">
                Admin
              </h4>
              <p className="text-[11px] text-blue-300/80 font-medium mt-1">
                Super Admin
              </p>
            </div>
          </div>
          <ChevronDown size={16} className="text-blue-300/60 cursor-pointer" />
        </div>

        <button className="w-full mt-3 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-red-500/10 text-red-300 hover:bg-red-500/20 transition-all duration-150">
          <LogOut size={15} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;