"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Bell, Lock, Mail, Activity, Check, AlertCircle, Eye } from 'lucide-react';
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";

type Tab = "profile" | "notifications" | "security" | "integrations";

function SettingsCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      variants={scaleIn}
      className={"rounded-2xl border border-slate-200/80 bg-white/70 backdrop-blur-sm shadow-sm p-6 " + className}
    >
      {children}
    </motion.div>
  );
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <label className="block text-sm font-medium text-slate-700 mb-1.5">{children}</label>;
}

function TextInput({
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
    />
  );
}

function Toggle({ enabled, onChange }: { enabled: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!enabled)}
      className={"relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-300 " + (enabled ? "bg-indigo-600" : "bg-slate-200")}
    >
      <span className={"inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200 " + (enabled ? "translate-x-6" : "translate-x-1")} />
    </button>
  );
}

function SaveButton({ onClick, saved }: { onClick: () => void; saved: boolean }) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={"flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold shadow-md transition-all duration-200 " + (saved ? "bg-emerald-500 text-white shadow-emerald-200" : "bg-indigo-600 text-white shadow-indigo-200 hover:bg-indigo-700")}
    >
      {saved ? (<><Check className="h-4 w-4" />Saved!</>) : "Save Changes"}
    </motion.button>
  );
}

// ─── Profile Tab ──────────────────────────────────────────────────────────────
function ProfileTab() {
  const [firstName, setFirstName] = useState("Jordan");
  const [lastName, setLastName] = useState("Rivera");
  const [email, setEmail] = useState("jordan.rivera@pulseapp.io");
  const [role, setRole] = useState("Growth Lead");
  const [company, setCompany] = useState("Pulse Analytics");
  const [timezone, setTimezone] = useState("America/New_York");
  const [saved, setSaved] = useState(false);

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2500); };

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
      <SettingsCard>
        <motion.div variants={fadeInUp} className="flex items-center gap-5">
          <div className="relative">
            <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-200 text-white text-2xl font-bold select-none">
              JR
            </div>
            <span className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-emerald-400 border-2 border-white" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 text-base">Jordan Rivera</h3>
            <p className="text-sm text-slate-500">Growth Lead · Pulse Analytics</p>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm hover:bg-slate-50 transition"
            >
              Change Avatar
            </motion.button>
          </div>
        </motion.div>
      </SettingsCard>

      <SettingsCard>
        <motion.div variants={fadeInUp} className="mb-5">
          <h3 className="font-semibold text-slate-800">Personal Information</h3>
          <p className="text-xs text-slate-400 mt-0.5">Update your name, email, and role details.</p>
        </motion.div>
        <motion.div variants={staggerContainer} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <motion.div variants={fadeInUp}>
            <FieldLabel>First Name</FieldLabel>
            <TextInput value={firstName} onChange={setFirstName} placeholder="First name" />
          </motion.div>
          <motion.div variants={fadeInUp}>
            <FieldLabel>Last Name</FieldLabel>
            <TextInput value={lastName} onChange={setLastName} placeholder="Last name" />
          </motion.div>
          <motion.div variants={fadeInUp} className="sm:col-span-2">
            <FieldLabel>Email Address</FieldLabel>
            <TextInput value={email} onChange={setEmail} placeholder="you@company.com" type="email" />
          </motion.div>
          <motion.div variants={fadeInUp}>
            <FieldLabel>Job Title</FieldLabel>
            <TextInput value={role} onChange={setRole} placeholder="e.g. Growth Lead" />
          </motion.div>
          <motion.div variants={fadeInUp}>
            <FieldLabel>Company</FieldLabel>
            <TextInput value={company} onChange={setCompany} placeholder="Company name" />
          </motion.div>
          <motion.div variants={fadeInUp} className="sm:col-span-2">
            <FieldLabel>Timezone</FieldLabel>
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
            >
              <option value="America/New_York">Eastern Time (ET)</option>
              <option value="America/Chicago">Central Time (CT)</option>
              <option value="America/Denver">Mountain Time (MT)</option>
              <option value="America/Los_Angeles">Pacific Time (PT)</option>
              <option value="Europe/London">London (GMT)</option>
              <option value="Europe/Berlin">Berlin (CET)</option>
              <option value="Asia/Tokyo">Tokyo (JST)</option>
            </select>
          </motion.div>
        </motion.div>
        <motion.div variants={fadeInUp} className="mt-6 flex justify-end">
          <SaveButton onClick={handleSave} saved={saved} />
        </motion.div>
      </SettingsCard>
    </motion.div>
  );
}

// ─── Notifications Tab ────────────────────────────────────────────────────────
function NotificationsTab() {
  const [prefs, setPrefs] = useState({
    weeklyDigest: true,
    mrrAlerts: true,
    churnAlerts: true,
    newSignups: false,
    productUpdates: true,
    securityAlerts: true,
    teamActivity: false,
    exportReady: true,
  });
  const [saved, setSaved] = useState(false);

  const toggle = (key: keyof typeof prefs) => setPrefs((p) => ({ ...p, [key]: !p[key] }));
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2500); };

  const groups = [
    {
      title: "Performance Alerts",
      description: "Get notified when key metrics cross important thresholds.",
      items: [
        { key: "mrrAlerts" as const, label: "MRR Milestone Alerts", sub: "Notify me when MRR crosses a new $10k milestone." },
        { key: "churnAlerts" as const, label: "Churn Rate Warnings", sub: "Alert when weekly churn exceeds 3% of active users." },
        { key: "newSignups" as const, label: "New Signup Bursts", sub: "Notify when signups spike more than 50% above average." },
      ],
    },
    {
      title: "Reports & Digests",
      description: "Scheduled summaries delivered to your inbox.",
      items: [
        { key: "weeklyDigest" as const, label: "Weekly Performance Digest", sub: "A summary of your top metrics every Monday morning." },
        { key: "exportReady" as const, label: "Export Ready Notifications", sub: "Email me when a data export or report is ready to download." },
      ],
    },
    {
      title: "Platform & Team",
      description: "Updates about Pulse features and your team activity.",
      items: [
        { key: "productUpdates" as const, label: "Product Updates", sub: "Learn about new Pulse features, improvements, and releases." },
        { key: "teamActivity" as const, label: "Team Activity Feed", sub: "Notify when teammates add comments or update shared dashboards." },
        { key: "securityAlerts" as const, label: "Security Alerts", sub: "Immediate alerts for new logins or suspicious account activity." },
      ],
    },
  ];

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
      {groups.map((group) => (
        <SettingsCard key={group.title}>
          <motion.div variants={fadeInUp} className="mb-5">
            <h3 className="font-semibold text-slate-800">{group.title}</h3>
            <p className="text-xs text-slate-400 mt-0.5">{group.description}</p>
          </motion.div>
          <div className="divide-y divide-slate-100">
            {group.items.map((item) => (
              <motion.div key={item.key} variants={fadeInUp} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                <div className="pr-4">
                  <p className="text-sm font-medium text-slate-700">{item.label}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{item.sub}</p>
                </div>
                <Toggle enabled={prefs[item.key]} onChange={() => toggle(item.key)} />
              </motion.div>
            ))}
          </div>
        </SettingsCard>
      ))}
      <motion.div variants={fadeInUp} className="flex justify-end">
        <SaveButton onClick={handleSave} saved={saved} />
      </motion.div>
    </motion.div>
  );
}

// ─── Security Tab ─────────────────────────────────────────────────────────────
function SecurityTab() {
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [mfaEnabled, setMfaEnabled] = useState(true);
  const [sessionTimeout, setSessionTimeout] = useState("8h");
  const [saved, setSaved] = useState(false);

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2500); };

  const strength =
    newPw.length === 0 ? 0
    : newPw.length < 8 ? 1
    : newPw.length < 12 ? 2
    : /[A-Z]/.test(newPw) && /[0-9]/.test(newPw) && /[^A-Za-z0-9]/.test(newPw) ? 4
    : 3;

  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = ["", "bg-rose-400", "bg-amber-400", "bg-yellow-400", "bg-emerald-500"][strength];

  const sessions = [
    { device: "MacBook Pro 16\"", location: "New York, NY", time: "Active now", current: true },
    { device: "iPhone 15 Pro", location: "New York, NY", time: "2 hours ago", current: false },
    { device: "Chrome on Windows", location: "Austin, TX", time: "3 days ago", current: false },
  ];

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
      <SettingsCard>
        <motion.div variants={fadeInUp} className="mb-5">
          <h3 className="font-semibold text-slate-800">Change Password</h3>
          <p className="text-xs text-slate-400 mt-0.5">Use a strong, unique password you do not use elsewhere.</p>
        </motion.div>
        <div className="space-y-4">
          <motion.div variants={fadeInUp}>
            <FieldLabel>Current Password</FieldLabel>
            <TextInput value={currentPw} onChange={setCurrentPw} placeholder="Enter current password" type="password" />
          </motion.div>
          <motion.div variants={fadeInUp}>
            <FieldLabel>New Password</FieldLabel>
            <TextInput value={newPw} onChange={setNewPw} placeholder="At least 12 characters" type="password" />
            {newPw.length > 0 && (
              <div className="mt-2 space-y-1">
                <div className="flex gap-1">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className={"h-1.5 flex-1 rounded-full transition-colors duration-300 " + (i <= strength ? strengthColor : "bg-slate-200")} />
                  ))}
                </div>
                <p className="text-xs text-slate-500">Password strength: <span className="font-medium text-slate-700">{strengthLabel}</span></p>
              </div>
            )}
          </motion.div>
          <motion.div variants={fadeInUp}>
            <FieldLabel>Confirm New Password</FieldLabel>
            <TextInput value={confirmPw} onChange={setConfirmPw} placeholder="Re-enter new password" type="password" />
            {confirmPw.length > 0 && newPw !== confirmPw && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500">
                <AlertCircle className="h-3.5 w-3.5" />
                Passwords do not match.
              </p>
            )}
          </motion.div>
        </div>
        <motion.div variants={fadeInUp} className="mt-6 flex justify-end">
          <SaveButton onClick={handleSave} saved={saved} />
        </motion.div>
      </SettingsCard>

      <SettingsCard>
        <motion.div variants={fadeInUp} className="mb-5">
          <h3 className="font-semibold text-slate-800">Two-Factor Authentication</h3>
          <p className="text-xs text-slate-400 mt-0.5">Add an extra layer of security to your Pulse account.</p>
        </motion.div>
        <motion.div variants={fadeInUp} className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-4">
          <div>
            <p className="text-sm font-medium text-slate-700">Authenticator App (TOTP)</p>
            <p className="text-xs text-slate-400 mt-0.5">Use Google Authenticator or Authy to generate login codes.</p>
          </div>
          <Toggle enabled={mfaEnabled} onChange={setMfaEnabled} />
        </motion.div>
        <motion.div variants={fadeInUp} className="mt-4">
          <FieldLabel>Auto Session Timeout</FieldLabel>
          <select
            value={sessionTimeout}
            onChange={(e) => setSessionTimeout(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
          >
            <option value="1h">1 hour</option>
            <option value="4h">4 hours</option>
            <option value="8h">8 hours (recommended)</option>
            <option value="24h">24 hours</option>
            <option value="never">Never</option>
          </select>
        </motion.div>
      </SettingsCard>

      <SettingsCard>
        <motion.div variants={fadeInUp} className="mb-5">
          <h3 className="font-semibold text-slate-800">Active Sessions</h3>
          <p className="text-xs text-slate-400 mt-0.5">Devices currently signed in to your account.</p>
        </motion.div>
        <div className="divide-y divide-slate-100">
          {sessions.map((s) => (
            <motion.div key={s.device} variants={fadeInUp} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100">
                  <Activity className="h-4 w-4 text-slate-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-700">
                    {s.device}
                    {s.current && (
                      <span className="ml-2 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-600">This device</span>
                    )}
                  </p>
                  <p className="text-xs text-slate-400">{s.location} · {s.time}</p>
                </div>
              </div>
              {!s.current && (
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-100 transition"
                >
                  Revoke
                </motion.button>
              )}
            </motion.div>
          ))}
        </div>
      </SettingsCard>
    </motion.div>
  );
}

// ─── Integrations Tab ─────────────────────────────────────────────────────────
function IntegrationsTab() {
  const [connected, setConnected] = useState<Record<string, boolean>>({
    stripe: true,
    slack: true,
    hubspot: false,
    zapier: false,
    googleSheets: true,
    intercom: false,
  });

  const toggle = (key: string) => setConnected((p) => ({ ...p, [key]: !p[key] }));

  const integrations = [
    { key: "stripe", name: "Stripe", description: "Sync payment events, MRR, and subscription data in real time.", category: "Payments", color: "from-violet-500 to-indigo-600", initials: "St" },
    { key: "slack", name: "Slack", description: "Receive metric alerts and weekly digests directly in your Slack channels.", category: "Communication", color: "from-pink-500 to-rose-500", initials: "Sl" },
    { key: "hubspot", name: "HubSpot", description: "Push customer lifecycle data to HubSpot CRM for sales alignment.", category: "CRM", color: "from-orange-400 to-amber-500", initials: "Hs" },
    { key: "zapier", name: "Zapier", description: "Automate workflows by connecting Pulse to 5,000+ apps via Zapier.", category: "Automation", color: "from-orange-500 to-red-500", initials: "Zp" },
    { key: "googleSheets", name: "Google Sheets", description: "Export live dashboard data to Google Sheets for custom reporting.", category: "Productivity", color: "from-emerald-500 to-teal-600", initials: "GS" },
    { key: "intercom", name: "Intercom", description: "Trigger in-app messages based on churn risk scores and usage signals.", category: "Support", color: "from-blue-500 to-cyan-500", initials: "In" },
  ];

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
      <SettingsCard>
        <motion.div variants={fadeInUp} className="mb-6">
          <h3 className="font-semibold text-slate-800">Connected Integrations</h3>
          <p className="text-xs text-slate-400 mt-0.5">Manage the tools and services connected to your Pulse workspace.</p>
        </motion.div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {integrations.map((intg) => (
            <motion.div
              key={intg.key}
              variants={scaleIn}
              whileHover={{ y: -2 }}
              className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className={"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br " + intg.color + " text-white text-sm font-bold shadow-md"}>
                {intg.initials}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{intg.name}</p>
                    <span className="text-xs text-slate-400">{intg.category}</span>
                  </div>
                  <Toggle enabled={connected[intg.key] ?? false} onChange={() => toggle(intg.key)} />
                </div>
                <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">{intg.description}</p>
                {connected[intg.key] && (
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Connected
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </SettingsCard>

      <SettingsCard>
        <motion.div variants={fadeInUp} className="mb-5">
          <h3 className="font-semibold text-slate-800">API Access</h3>
          <p className="text-xs text-slate-400 mt-0.5">Use your API key to pull Pulse data into custom dashboards or scripts.</p>
        </motion.div>
        <motion.div variants={fadeInUp}>
          <FieldLabel>Your API Key</FieldLabel>
          <div className="flex gap-2">
            <input
              readOnly
              value="pk_live_••••••••••••••••••••••••••••••••"
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 font-mono text-sm text-slate-500 shadow-sm outline-none"
            />
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 shadow-sm hover:bg-slate-50 transition"
            >
              Reveal
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 hover:bg-indigo-700 transition"
            >
              Regenerate
            </motion.button>
          </div>
          <p className="mt-2 text-xs text-slate-400">Keep your API key secret. Regenerating it will immediately invalidate the old key.</p>
        </motion.div>
      </SettingsCard>
    </motion.div>
  );
}

// ─── Main Settings Page ───────────────────────────────────────────────────────
const tabs: { key: Tab; label: string; icon: React.ElementType }[] = [
  { key: "profile", label: "Profile", icon: User },
  { key: "notifications", label: "Notifications", icon: Bell },
  { key: "security", label: "Security", icon: Lock },
  { key: "integrations", label: "Integrations", icon: Activity },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("profile");

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">

        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="mb-8">
          <motion.div variants={fadeInUp}>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Account Settings</h1>
            <p className="mt-1.5 text-slate-500 text-sm">Manage your profile, notifications, security, and integrations.</p>
          </motion.div>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="mb-8 flex gap-1 rounded-2xl border border-slate-200/80 bg-white/70 backdrop-blur-sm shadow-sm p-1.5"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <motion.button
                key={tab.key}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveTab(tab.key)}
                className={"flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 " + (isActive ? "bg-indigo-600 text-white shadow-md shadow-indigo-200" : "text-slate-500 hover:bg-slate-100 hover:text-slate-700")}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="hidden sm:inline">{tab.label}</span>
              </motion.button>
            );
          })}
        </motion.div>

        <div>
          {activeTab === "profile" && <ProfileTab />}
          {activeTab === "notifications" && <NotificationsTab />}
          {activeTab === "security" && <SecurityTab />}
          {activeTab === "integrations" && <IntegrationsTab />}
        </div>

        {activeTab === "profile" && (
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="mt-8 rounded-2xl border border-rose-200 bg-rose-50/60 p-6"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-rose-500 mt-0.5 shrink-0" />
              <div className="flex-1">
                <h3 className="font-semibold text-rose-700">Danger Zone</h3>
                <p className="text-sm text-rose-600 mt-1">
                  Deleting your account is permanent and will remove all your dashboards, data, and integrations. This action cannot be undone.
                </p>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="mt-4 rounded-xl border border-rose-300 bg-white px-4 py-2 text-sm font-semibold text-rose-600 shadow-sm hover:bg-rose-50 transition"
                >
                  Delete My Account
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

      </div>
    </main>
  );
}
