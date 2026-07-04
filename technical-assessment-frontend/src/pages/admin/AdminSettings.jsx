import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  Building2,
  Shield,
  Bell,
  User,
  Save,
  Camera,
  Mic,
  MonitorSmartphone,
  Eye,
  EyeOff,
} from "lucide-react";

// Optimized & Accessible Custom Toggle Component
const Toggle = React.memo(({ value, onChange, ariaLabel, id }) => {
  const handleKeyDown = (e) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      onChange(!value);
    }
  };

  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={value}
      aria-label={ariaLabel}
      onClick={() => onChange(!value)}
      onKeyDown={handleKeyDown}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 ${
        value ? "bg-blue-600" : "bg-slate-300"
      }`}
    >
      <span
        pointerEvents="none"
        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
          value ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
});

Toggle.displayName = "Toggle";

// Extracted Configurable Section Wrapper to reduce structural repetition and aid engine performance
const SettingsSection = React.memo(({ icon: Icon, title, children }) => (
  <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm focus-within:ring-1 focus-within:ring-blue-500 transition-shadow">
    <div className="flex items-center gap-2.5 mb-5 border-b border-slate-100 pb-3">
      {Icon && <Icon className="text-blue-600 shrink-0" size={20} aria-hidden="true" />}
      <h2 className="text-base sm:text-lg font-semibold text-slate-900">{title}</h2>
    </div>
    {children}
  </section>
));

SettingsSection.displayName = "SettingsSection";

const AdminSettings = () => {
  const [settings, setSettings] = useState({
    companyName: "Shnoor Technologies",
    companyEmail: "admin@shnoor.com",
    companyPhone: "+91 9429694298",
    companyWebsite: "www.shnoor.com",
    passingScore: 70,
    defaultDuration: 90,
    maxAttempts: 1,
    randomQuestions: true,
    autoSubmit: true,
    showScore: true,
    resumeUpload: true,
    cameraDetection: true,
    microphoneDetection: true,
    tabSwitchDetection: true,
    phoneDetection: true,
    faceDetection: true,
    candidateEmails: true,
    resultEmails: true,
    adminAlerts: true,
    adminName: "Admin",
    adminEmail: "admin@shnoor.com",
  });

  const [saveStatus, setSaveStatus] = useState({ show: false, message: "" });

  useEffect(() => {
    try {
      const savedSettings = localStorage.getItem("adminSettings");
      if (savedSettings) {
        setSettings(JSON.parse(savedSettings));
      }
    } catch (e) {
      console.error("Failed to parse saved settings", e);
    }
  }, []);

  const handleChange = useCallback((field, value) => {
    setSettings((prev) => {
      if (prev[field] === value) return prev; // Avoid redundant state mutations
      return {
        ...prev,
        [field]: value,
      };
    });
  }, []);

  const handleSaveSettings = useCallback(() => {
    try {
      localStorage.setItem("adminSettings", JSON.stringify(settings));
      setSaveStatus({ show: true, message: "Settings saved successfully!" });
      setTimeout(() => setSaveStatus({ show: false, message: "" }), 4000);
    } catch (e) {
      setSaveStatus({ show: true, message: "Failed to save settings. Please try again." });
    }
  }, [settings]);

  // Security elements map memoized to bypass unnecessary loop construction drops
  const securityItems = useMemo(() => [
    { icon: Camera, label: "Camera Detection", key: "cameraDetection" },
    { icon: Mic, label: "Microphone Detection", key: "microphoneDetection" },
    { icon: MonitorSmartphone, label: "Tab Switch Detection", key: "tabSwitchDetection" },
    { icon: Eye, label: "Phone Detection", key: "phoneDetection" },
    { icon: EyeOff, label: "Multiple Face Detection", key: "faceDetection" },
  ], []);

  const notificationItems = useMemo(() => [
    { label: "Send Candidate Emails", key: "candidateEmails" },
    { label: "Send Result Emails", key: "resultEmails" },
    { label: "Send Admin Alerts", key: "adminAlerts" },
  ], []);

  return (
    <div className="p-4 sm:p-6 bg-slate-50 min-h-screen font-sans antialiased selection:bg-blue-500 selection:text-white">
      {/* Toast Alert Feedback Banner */}
      {saveStatus.show && (
        <div 
          role="alert" 
          className="fixed bottom-5 right-5 z-50 flex items-center p-4 mb-4 text-sm text-blue-800 rounded-xl bg-blue-5.0 border border-blue-200 shadow-xl max-w-sm animate-fade-in"
        >
          <span className="font-medium">{saveStatus.message}</span>
        </div>
      )}

      {/* Header Panel */}
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Settings</h1>
          <p className="text-sm sm:text-base text-slate-500 mt-0.5">
            Manage system configuration and preferences
          </p>
        </div>

        <button
          type="button"
          onClick={handleSaveSettings}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 bg-blue-600 text-white font-medium text-sm rounded-xl hover:bg-blue-700 active:scale-[0.98] transition-all focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 shadow-sm w-full sm:w-auto"
        >
          <Save size={18} aria-hidden="true" />
          <span>Save Settings</span>
        </button>
      </header>

      <div className="space-y-6">
        {/* Company Settings */}
        <SettingsSection icon={Building2} title="Company Settings">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="companyName" className="text-xs sm:text-sm font-medium text-slate-700">Company Name</label>
              <input
                id="companyName"
                type="text"
                value={settings.companyName}
                onChange={(e) => handleChange("companyName", e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="companyEmail" className="text-xs sm:text-sm font-medium text-slate-700">Company Email</label>
              <input
                id="companyEmail"
                type="email"
                value={settings.companyEmail}
                onChange={(e) => handleChange("companyEmail", e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="companyPhone" className="text-xs sm:text-sm font-medium text-slate-700">Company Phone</label>
              <input
                id="companyPhone"
                type="tel"
                value={settings.companyPhone}
                onChange={(e) => handleChange("companyPhone", e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="companyWebsite" className="text-xs sm:text-sm font-medium text-slate-700">Website</label>
              <input
                id="companyWebsite"
                type="url"
                value={settings.companyWebsite}
                onChange={(e) => handleChange("companyWebsite", e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
              />
            </div>
          </div>
        </SettingsSection>

        {/* Assessment Settings */}
        <SettingsSection title="Assessment Settings">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="passingScore" className="text-xs sm:text-sm font-medium text-slate-700">Passing Score (%)</label>
              <input
                id="passingScore"
                type="number"
                min="0"
                max="100"
                value={settings.passingScore}
                onChange={(e) => handleChange("passingScore", parseInt(e.target.value, 10) || 0)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="defaultDuration" className="text-xs sm:text-sm font-medium text-slate-700">Duration (Minutes)</label>
              <input
                id="defaultDuration"
                type="number"
                min="1"
                value={settings.defaultDuration}
                onChange={(e) => handleChange("defaultDuration", parseInt(e.target.value, 10) || 0)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
              />
            </div>

            <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-1">
              <label htmlFor="maxAttempts" className="text-xs sm:text-sm font-medium text-slate-700">Maximum Attempts</label>
              <input
                id="maxAttempts"
                type="number"
                min="1"
                value={settings.maxAttempts}
                onChange={(e) => handleChange("maxAttempts", parseInt(e.target.value, 10) || 0)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            <div className="flex justify-between items-center border border-slate-150 rounded-xl p-4 hover:bg-slate-50 transition-colors">
              <span id="lbl-randomQuestions" className="text-sm font-medium text-slate-800">Random Questions</span>
              <Toggle
                id="toggle-randomQuestions"
                ariaLabel="Toggle random questions rule"
                value={settings.randomQuestions}
                onChange={(v) => handleChange("randomQuestions", v)}
              />
            </div>

            <div className="flex justify-between items-center border border-slate-150 rounded-xl p-4 hover:bg-slate-50 transition-colors">
              <span id="lbl-autoSubmit" className="text-sm font-medium text-slate-800">Auto Submit</span>
              <Toggle
                id="toggle-autoSubmit"
                ariaLabel="Toggle automatic assessment submission"
                value={settings.autoSubmit}
                onChange={(v) => handleChange("autoSubmit", v)}
              />
            </div>

            <div className="flex justify-between items-center border border-slate-150 rounded-xl p-4 hover:bg-slate-50 transition-colors">
              <span id="lbl-showScore" className="text-sm font-medium text-slate-800">Show Score After Completion</span>
              <Toggle
                id="toggle-showScore"
                ariaLabel="Toggle showing score metrics to candidates upon completion"
                value={settings.showScore}
                onChange={(v) => handleChange("showScore", v)}
              />
            </div>

            <div className="flex justify-between items-center border border-slate-150 rounded-xl p-4 hover:bg-slate-50 transition-colors">
              <span id="lbl-resumeUpload" className="text-sm font-medium text-slate-800">Allow Resume Upload</span>
              <Toggle
                id="toggle-resumeUpload"
                ariaLabel="Toggle structural candidate resume document uploading"
                value={settings.resumeUpload}
                onChange={(v) => handleChange("resumeUpload", v)}
              />
            </div>
          </div>
        </SettingsSection>

        {/* Security Settings */}
        <SettingsSection icon={Shield} title="Proctoring & Security">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {securityItems.map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between border border-slate-150 rounded-xl p-4 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-3 text-slate-800">
                  <item.icon size={18} className="text-slate-500 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>

                <Toggle
                  id={`toggle-${item.key}`}
                  ariaLabel={`Toggle automated ${item.label} monitor protection`}
                  value={settings[item.key]}
                  onChange={(v) => handleChange(item.key, v)}
                />
              </div>
            ))}
          </div>
        </SettingsSection>

        {/* Notifications */}
        <SettingsSection icon={Bell} title="Notification Settings">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {notificationItems.map((item) => (
              <div
                key={item.key}
                className="flex justify-between items-center border border-slate-150 rounded-xl p-4 hover:bg-slate-50 transition-colors"
              >
                <span className="text-sm font-medium text-slate-800">{item.label}</span>

                <Toggle
                  id={`toggle-${item.key}`}
                  ariaLabel={`Toggle dispatching ${item.label}`}
                  value={settings[item.key]}
                  onChange={(v) => handleChange(item.key, v)}
                />
              </div>
            ))}
          </div>
        </SettingsSection>

        {/* Admin Profile */}
        <SettingsSection icon={User} title="Admin Profile">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="adminName" className="text-xs sm:text-sm font-medium text-slate-700">Admin Name</label>
              <input
                id="adminName"
                type="text"
                value={settings.adminName}
                onChange={(e) => handleChange("adminName", e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="adminEmail" className="text-xs sm:text-sm font-medium text-slate-700">Admin Email</label>
              <input
                id="adminEmail"
                type="email"
                value={settings.adminEmail}
                onChange={(e) => handleChange("adminEmail", e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
              />
            </div>
          </div>
        </SettingsSection>

        {/* System Info */}
        <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm">
          <h2 className="text-base sm:text-lg font-semibold text-slate-900 mb-5 border-b border-slate-100 pb-3">System Information</h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="border border-slate-150 rounded-xl p-4 bg-slate-50/50">
              <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">Version</p>
              <h3 className="font-bold text-lg sm:text-xl text-slate-900 mt-1">v1.0.0</h3>
            </div>

            <div className="border border-slate-150 rounded-xl p-4 bg-slate-50/50">
              <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">Candidates</p>
              <h3 className="font-bold text-lg sm:text-xl text-slate-900 mt-1">125</h3>
            </div>

            <div className="border border-slate-150 rounded-xl p-4 bg-slate-50/50">
              <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">Assessments</p>
              <h3 className="font-bold text-lg sm:text-xl text-slate-900 mt-1">18</h3>
            </div>

            <div className="border border-slate-150 rounded-xl p-4 bg-slate-50/50">
              <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">Questions</p>
              <h3 className="font-bold text-lg sm:text-xl text-slate-900 mt-1">450</h3>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminSettings;