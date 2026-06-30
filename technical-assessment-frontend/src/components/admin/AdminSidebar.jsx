import {
  LayoutDashboard,
  Users,
  FileText,
  Trophy,
  Settings,
  LogOut,
} from "lucide-react";
import { NavLink } from "react-router-dom";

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
      name: "Results",
      icon: Trophy,
      path: "/admin/results",
    },
    {
      name: "Settings",
      icon: Settings,
      path: "/admin/settings",
    },
  ];

  return (
    <aside className="w-72 min-h-screen bg-[#081B4B] text-white flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-blue-900">
        <h1 className="text-2xl font-bold tracking-wide">
          SHNOOR
        </h1>

        <p className="text-blue-200 text-sm mt-1">
          Assessment Admin Panel
        </p>
      </div>

      {/* Menu */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-blue-100 hover:bg-blue-900"
                  }`
                }
              >
                <Icon size={20} />
                <span className="font-medium">
                  {item.name}
                </span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-blue-900">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-200 hover:bg-red-500/20 transition">
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;