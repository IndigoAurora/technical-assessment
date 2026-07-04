import {
  LayoutDashboard,
  ClipboardCheck,
  FileText,
  User,
  Headphones,
  LogOut,
  X,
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

const Sidebar = ({
  sidebarOpen,
  setSidebarOpen,
}) => {
  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`
          fixed lg:sticky
          top-0 left-0
          z-50
          h-screen
          w-72
          bg-[#081B4B]
          text-white
          flex
          flex-col
          transition-transform
          duration-300
          ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
      >
        {/* Mobile Close Button */}
        <div className="lg:hidden flex justify-end p-4">
          <button
            onClick={() => setSidebarOpen(false)}
            aria-label="Close Menu"
          >
            <X size={22} />
          </button>
        </div>

        {/* Logo */}
        <div className="px-8 py-6 border-b border-blue-900">
          <h1 className="text-3xl font-bold">
            SHNOOR
          </h1>

          <p className="text-slate-300 text-sm">
            Assessment
          </p>
        </div>

        {/* Menu */}
        <nav className="flex-1 mt-6 px-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() =>
                  setSidebarOpen(false)
                }
                className={({ isActive }) =>
                  `flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 ${
                    isActive
                      ? "bg-blue-600 text-white shadow-lg"
                      : "text-slate-300 hover:bg-blue-900 hover:text-white"
                  }`
                }
              >
                <Icon size={22} />

                <span className="font-medium">
                  {item.name}
                </span>
              </NavLink>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-5 border-t border-blue-900">
          <button
            className="
              flex
              items-center
              gap-4
              w-full
              px-5
              py-4
              rounded-2xl
              text-slate-300
              hover:bg-red-500
              hover:text-white
              transition
            "
          >
            <LogOut size={22} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;