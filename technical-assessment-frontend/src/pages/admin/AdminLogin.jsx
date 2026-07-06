import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Shield,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Users,
  Monitor,
  BarChart3,
  ShieldCheck,
} from "lucide-react";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = useCallback((e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    setIsLoading(true);

    // Added debug log before verification check
    console.log("Login Attempt:", email, password);

    // Temporary frontend login verification
    if (email === "admin@gmail.com" && password === "admin123") {
      // Added success debug log
      console.log("Admin Logged In");

      localStorage.setItem("adminToken", "admin-authenticated");
      localStorage.setItem("adminEmail", email);
      localStorage.setItem("adminName", "Admin");
      localStorage.setItem("adminRole", "Administrator");

      // Updated with replace option to clear navigation history stack
      navigate("/admin/dashboard", { replace: true });
    } else {
      setError("Invalid email or password. Please try again.");
      setIsLoading(false);
    }
  }, [email, password, navigate]);

  const togglePasswordVisibility = useCallback(() => {
    setShowPassword((prev) => !prev);
  }, []);

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-4 sm:p-6 md:p-8 selection:bg-blue-500 selection:text-white">
      <div className="w-full max-w-sm sm:max-w-md lg:max-w-6xl bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-slate-200 grid grid-cols-1 lg:grid-cols-2 transition-all duration-300">
        
        {/* Left Side (Hidden on Mobile/Tablet viewports, visible only on large screens to conserve spatial density) */}
        <section className="hidden lg:block bg-slate-50 p-10 lg:p-14 border-r border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center" aria-hidden="true">
              <Shield className="text-blue-600" size={24} />
            </div>
            <div>
              <p className="text-xl font-bold text-slate-900">Shnoor Assessment System</p>
              <p className="text-sm text-slate-500">Smart Assessments. Better Hiring.</p>
            </div>
          </div>

          <div className="mt-16">
            <p className="uppercase tracking-[4px] text-xs font-semibold text-blue-600">
              ADMIN ACCESS
            </p>
            <h1 className="mt-4 text-3xl lg:text-4xl font-bold text-slate-900 leading-tight">
              Shnoor Assessment Management
            </h1>
            <p className="mt-4 text-slate-600 text-base lg:text-lg leading-relaxed">
              Monitor candidates, review assessments, track violations, and manage
              recruitment workflows from one secure dashboard.
            </p>

            <div className="mt-12 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center" aria-hidden="true">
                  <Users size={20} className="text-blue-600" />
                </div>
                <span className="font-medium text-slate-700">
                  Manage Candidates & Assessments
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center" aria-hidden="true">
                  <Monitor size={20} className="text-purple-600" />
                </div>
                <span className="font-medium text-slate-700">
                  Live Monitoring & Proctoring
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center" aria-hidden="true">
                  <BarChart3 size={20} className="text-emerald-600" />
                </div>
                <span className="font-medium text-slate-700">
                  Reports & Analytics
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center" aria-hidden="true">
                  <ShieldCheck size={20} className="text-amber-600" />
                </div>
                <span className="font-medium text-slate-700">
                  Secure Access & Data Protection
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Right Side (Interactive Login Form) */}
        <section className="p-6 sm:p-10 lg:p-14 flex items-center w-full justify-center">
          <div className="w-full max-w-md">
            {/* Contextual top badge for mobile layout visibility */}
            <div className="flex items-center gap-3 lg:hidden mb-6">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center" aria-hidden="true">
                <Shield className="text-blue-600" size={20} />
              </div>
              <div>
                <p className="text-lg font-bold text-slate-900">Shnoor System</p>
              </div>
            </div>

            <p className="uppercase tracking-[4px] text-[10px] sm:text-xs font-semibold text-blue-600">
              SECURE ACCESS
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">Admin Login</h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Sign in to manage assessment operations.
            </p>

            <form onSubmit={handleLogin} className="mt-8 space-y-5" noValidate>
              {error && (
                <div 
                  id="login-error"
                  role="alert" 
                  className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-600 font-medium animate-in fade-in duration-200"
                >
                  {error}
                </div>
              )}

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@gmail.com"
                    aria-required="true"
                    aria-invalid={error ? "true" : "false"}
                    aria-describedby={error ? "login-error" : undefined}
                    className="w-full pl-12 pr-4 py-3.5 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-base"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    aria-required="true"
                    aria-invalid={error ? "true" : "false"}
                    aria-describedby={error ? "login-error" : undefined}
                    className="w-full pl-12 pr-12 py-3.5 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-base"
                  />
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none focus:text-blue-600 rounded p-1 transition"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 px-4 rounded-xl bg-blue-600 text-white font-semibold text-base hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-400 disabled:cursor-not-allowed outline-none focus:ring-4 focus:ring-blue-500/30 transition-all shadow-sm shadow-blue-500/10 mt-2"
              >
                {isLoading ? "Signing in..." : "Login as Admin"}
              </button>

              <p className="text-center text-slate-400 text-xs mt-4">
                Authorized administrators only.
              </p>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
};

export default AdminLogin;