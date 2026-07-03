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
  UserCircle2,
  Activity,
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
      name: "Assessment Monitoring",
      icon: Activity,
      path: "/admin/assessment-monitoring",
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
      {/* Logo Section */}
      <div>
        <div className="px-6 py-7 border-b border-blue-900/60 flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 flex items-center justify-center font-black text-lg shadow-md">
            S
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-wide">
              SHNOOR
            </h1>

            <p className="text-xs text-blue-300 mt-1">
              Assessment System
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="px-4 py-6">
          <div className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg"
                        : "text-blue-100/75 hover:text-white hover:bg-white/5"
                    }`
                  }
                >
                  <Icon size={18} />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </div>
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="px-4 pb-4">
        <div className="bg-[#0B225C] border border-blue-800/40 rounded-2xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-blue-500/10 flex items-center justify-center">
              <UserCircle2
                size={30}
                className="text-blue-300"
              />
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white">
                Admin
              </h4>

              <p className="text-xs text-blue-300">
                Administrator
              </p>
            </div>
          </div>

          <ChevronDown
            size={16}
            className="text-blue-300"
          />
        </div>

        <button className="w-full mt-4 flex items-center justify-center gap-2 py-3 rounded-xl bg-red-500/10 text-red-300 hover:bg-red-500/20 transition-all duration-200 font-medium text-sm">
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;