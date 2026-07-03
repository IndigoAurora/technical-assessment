import React, { useState, useEffect } from "react";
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

  // Load saved settings automatically on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem("adminSettings");
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  const handleChange = (field, value) => {
    setSettings((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Save current settings to localStorage
  const handleSaveSettings = () => {
    localStorage.setItem("adminSettings", JSON.stringify(settings));
    alert("Settings saved successfully!");
  };

  const Toggle = ({ value, onChange }) => (
    <button
      onClick={() => onChange(!value)}
      className={`relative w-12 h-6 rounded-full transition ${
        value ? "bg-blue-600" : "bg-slate-300"
      }`}
    >
      <span
        className={`absolute top-1 w-4 h-4 bg-white rounded-full transition ${
          value ? "left-7" : "left-1"
        }`}
      />
    </button>
  );

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
          <p className="text-slate-500 mt-1">
            Manage system configuration and preferences
          </p>
        </div>

        <button
          onClick={handleSaveSettings}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition shadow"
        >
          <Save size={18} />
          Save Settings
        </button>
      </div>

      <div className="space-y-6">
        {/* Company Settings */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <Building2 className="text-blue-600" size={20} />
            <h2 className="text-lg font-bold">Company Settings</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="text-sm text-slate-600">Company Name</label>
              <input
                type="text"
                value={settings.companyName}
                onChange={(e) => handleChange("companyName", e.target.value)}
                className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3"
              />
            </div>

            <div>
              <label className="text-sm text-slate-600">Company Email</label>
              <input
                type="email"
                value={settings.companyEmail}
                onChange={(e) => handleChange("companyEmail", e.target.value)}
                className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3"
              />
            </div>

            <div>
              <label className="text-sm text-slate-600">Company Phone</label>
              <input
                type="text"
                value={settings.companyPhone}
                onChange={(e) => handleChange("companyPhone", e.target.value)}
                className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3"
              />
            </div>

            <div>
              <label className="text-sm text-slate-600">Website</label>
              <input
                type="text"
                value={settings.companyWebsite}
                onChange={(e) => handleChange("companyWebsite", e.target.value)}
                className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3"
              />
            </div>
          </div>
        </div>

        {/* Assessment Settings */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-bold mb-5">Assessment Settings</h2>

          <div className="grid md:grid-cols-3 gap-5">
            <div>
              <label className="text-sm text-slate-600">Passing Score (%)</label>
              <input
                type="number"
                value={settings.passingScore}
                onChange={(e) => handleChange("passingScore", e.target.value)}
                className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3"
              />
            </div>

            <div>
              <label className="text-sm text-slate-600">
                Duration (Minutes)
              </label>
              <input
                type="number"
                value={settings.defaultDuration}
                onChange={(e) =>
                  handleChange("defaultDuration", e.target.value)
                }
                className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3"
              />
            </div>

            <div>
              <label className="text-sm text-slate-600">Maximum Attempts</label>
              <input
                type="number"
                value={settings.maxAttempts}
                onChange={(e) => handleChange("maxAttempts", e.target.value)}
                className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5 mt-6">
            <div className="flex justify-between items-center border rounded-xl p-4">
              <span>Random Questions</span>
              <Toggle
                value={settings.randomQuestions}
                onChange={(v) => handleChange("randomQuestions", v)}
              />
            </div>

            <div className="flex justify-between items-center border rounded-xl p-4">
              <span>Auto Submit</span>
              <Toggle
                value={settings.autoSubmit}
                onChange={(v) => handleChange("autoSubmit", v)}
              />
            </div>

            <div className="flex justify-between items-center border rounded-xl p-4">
              <span>Show Score After Completion</span>
              <Toggle
                value={settings.showScore}
                onChange={(v) => handleChange("showScore", v)}
              />
            </div>

            <div className="flex justify-between items-center border rounded-xl p-4">
              <span>Allow Resume Upload</span>
              <Toggle
                value={settings.resumeUpload}
                onChange={(v) => handleChange("resumeUpload", v)}
              />
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <Shield className="text-red-500" size={20} />
            <h2 className="text-lg font-bold">Proctoring & Security</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                icon: Camera,
                label: "Camera Detection",
                key: "cameraDetection",
              },
              {
                icon: Mic,
                label: "Microphone Detection",
                key: "microphoneDetection",
              },
              {
                icon: MonitorSmartphone,
                label: "Tab Switch Detection",
                key: "tabSwitchDetection",
              },
              {
                icon: Eye,
                label: "Phone Detection",
                key: "phoneDetection",
              },
              {
                icon: EyeOff,
                label: "Multiple Face Detection",
                key: "faceDetection",
              },
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between border rounded-xl p-4"
              >
                <div className="flex items-center gap-3">
                  <item.icon size={18} />
                  <span>{item.label}</span>
                </div>

                <Toggle
                  value={settings[item.key]}
                  onChange={(v) => handleChange(item.key, v)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <Bell className="text-yellow-500" size={20} />
            <h2 className="text-lg font-bold">Notification Settings</h2>
          </div>

          <div className="space-y-4">
            {[
              {
                label: "Send Candidate Emails",
                key: "candidateEmails",
              },
              {
                label: "Send Result Emails",
                key: "resultEmails",
              },
              {
                label: "Send Admin Alerts",
                key: "adminAlerts",
              },
            ].map((item) => (
              <div
                key={item.key}
                className="flex justify-between items-center border rounded-xl p-4"
              >
                <span>{item.label}</span>

                <Toggle
                  value={settings[item.key]}
                  onChange={(v) => handleChange(item.key, v)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Admin Profile */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <User className="text-green-600" size={20} />
            <h2 className="text-lg font-bold">Admin Profile</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="text-sm text-slate-600">Admin Name</label>
              <input
                type="text"
                value={settings.adminName}
                onChange={(e) => handleChange("adminName", e.target.value)}
                className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3"
              />
            </div>

            <div>
              <label className="text-sm text-slate-600">Admin Email</label>
              <input
                type="email"
                value={settings.adminEmail}
                onChange={(e) => handleChange("adminEmail", e.target.value)}
                className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3"
              />
            </div>
          </div>
        </div>

        {/* System Info */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-bold mb-5">System Information</h2>

          <div className="grid md:grid-cols-4 gap-4">
            <div className="border rounded-xl p-4">
              <p className="text-slate-500 text-sm">Version</p>
              <h3 className="font-bold text-xl">v1.0.0</h3>
            </div>

            <div className="border rounded-xl p-4">
              <p className="text-slate-500 text-sm">Candidates</p>
              <h3 className="font-bold text-xl">125</h3>
            </div>

            <div className="border rounded-xl p-4">
              <p className="text-slate-500 text-sm">Assessments</p>
              <h3 className="font-bold text-xl">18</h3>
            </div>

            <div className="border rounded-xl p-4">
              <p className="text-slate-500 text-sm">Questions</p>
              <h3 className="font-bold text-xl">450</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;