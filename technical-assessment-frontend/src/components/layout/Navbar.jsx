import { Menu } from "lucide-react";

const Navbar = ({ setSidebarOpen }) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
      <div className="h-16 md:h-20 px-4 md:px-6 lg:px-8 flex items-center justify-between">
        {/* Left */}
        <div className="flex items-center gap-3">
          {/* Mobile Menu */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-xl border border-slate-200 hover:bg-slate-50"
            aria-label="Open Menu"
          >
            <Menu size={20} />
          </button>

          {/* Title */}
          <div>
            <h1 className="text-lg md:text-2xl lg:text-3xl font-bold tracking-wide text-[#0F1F5C] uppercase">
              SHNOOR Assessment
            </h1>

            <p className="hidden md:block text-xs text-slate-500 mt-1">
              Technical Assessment Platform
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;