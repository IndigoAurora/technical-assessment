import {
  LayoutDashboard,
  ClipboardCheck,
  FileText,
  User,
  Headphones,
  LogOut,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const menuItems = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/",
  },
  {
    name: "Assessment",
    icon: ClipboardCheck,
    path: "/assessment",
  },
  {
    name: "Instructions",
    icon: FileText,
    path: "/instructions",
  },
  {
    name: "Profile",
    icon: User,
    path: "/profile",
  },
  {
    name: "Support",
    icon: Headphones,
    path: "/support",
  },
];

const Sidebar = () => {
  return (
    <aside className="hidden lg:flex flex-col w-72 bg-[#081B4B] text-white h-screen sticky top-0">
      {/* Logo */}
      <div className="px-8 py-8 border-b border-blue-900">
        <h1 className="text-3xl font-bold">SHNOOR</h1>
        <p className="text-slate-300 text-sm">Assessment</p>
      </div>

      {/* Menu */}
      <nav className="flex-1 mt-8 px-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-slate-300 hover:bg-blue-900 hover:text-white"
                }`
              }
            >
              <Icon size={22} />
              <span className="font-medium">{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-5 border-t border-blue-900">
        <button className="flex items-center gap-4 w-full px-5 py-4 rounded-2xl text-slate-300 hover:bg-red-500 hover:text-white transition">
          <LogOut size={22} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;