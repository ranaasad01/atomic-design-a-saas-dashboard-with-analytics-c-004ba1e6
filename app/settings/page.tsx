"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Bell, Lock, Settings, Shield, CreditCard, Globe, Moon, Sun, Check, AlertCircle, Eye, EyeOff, Save, Trash2, ChevronRight } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";

// ─── Types ─────────────────────────────────────────────────────────────────────

interface SettingsSection {
  id: string;
  label: string;
  icon: React.ElementType;
  description: string;
}

// ─── Sidebar Sections ───────────────────────────────────────────────────────────

const sections: SettingsSection[] = [
  { id: "profile", label: "Profile", icon: User, description: "Personal info & avatar" },
  { id: "notifications", label: "Notifications", icon: Bell, description: "Alerts & digests" },
  { id: "security", label: "Security", icon: Lock, description: "Password & 2FA" },
  { id: "billing", label: "Billing", icon: CreditCard, description: "Plan & invoices" },
  { id: "preferences", label: "Preferences", icon: Globe, description: "Language & theme" },
  { id: "danger", label: "Danger Zone", icon: Shield, description: "Delete account" },
];

// ─── Toggle Component ───────────────────────────────────────────────────────────

function Toggle({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) {
  return (
    <motion.button
      onClick={onToggle}
      whileTap={{ scale: 0.93 }}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
        enabled ? "bg-indigo-600" : "bg-slate-200"
      }`}
      aria-pressed={enabled}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 35 }}
        className={`inline-block h-4 w-4 rounded-full bg-white shadow-md ${
          enabled ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </motion.button>
  );
}

// ─── Section Card ───────────────────────────────────────────────────────────────

function SectionCard({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <motion.div
      variants={fadeInUp}
      className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
    >
      <div className="border-b border-slate-100 px-6 py-5">
        <h2 className="text-base font-semibold text-slate-900">{title}</h2>
        <p className="mt-0.5 text-sm text-slate-500">{description}</p>
      </div>
      <div className="px-6 py-6 space-y-5">{children}</div>
    </motion.div>
  );
}

// ─── Field Row ──────────────────────────────────────────────────────────────────

function FieldRow({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-6 items-start">
      <div className="sm:pt-2">
        <label className="block text-sm font-medium text-slate-700">{label}</label>
        {hint && <p className="mt-0.5 text-xs text-slate-400">{hint}</p>}
      </div>
      <div className="sm:col-span-2">{children}</div>
    </div>
  );
}

// ─── Input ──────────────────────────────────────────────────────────────────────

function Input({
  type = "text",
  defaultValue,
  placeholder,
  className = "",
}: {
  type?: string;
  defaultValue?: string;
  placeholder?: string;
  className?: string;
}) {
  return (
    <input
      type={type}
      defaultValue={defaultValue}
      placeholder={placeholder}
      className={`w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-all duration-200 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100 ${className}`}
    />
  );
}

// ─── Notification Row ───────────────────────────────────────────────────────────

function NotifRow({
  label,
  description,
  enabled,
  onToggle,
}: {
  label: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-slate-100 last:border-0">
      <div>
        <p className="text-sm font-medium text-slate-800">{label}</p>
        <p className="text-xs text-slate-400 mt-0.5">{description}</p>
      </div>
      <Toggle enabled={enabled} onToggle={onToggle} />
    </div>
  );
}

// ─── Plan Badge ─────────────────────────────────────────────────────────────────

function PlanBadge({ plan }: { plan: string }) {
  const colors: Record<string, string> = {
    Starter: "bg-slate-100 text-slate-600",
    Pro: "bg-indigo-100 text-indigo-700",
    Enterprise: "bg-violet-100 text-violet-700",
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${colors[plan] ?? "bg-slate-100 text-slate-600"}`}>
      {plan}
    </span>
  );
}

// ─── Main Page ──────────────────────────────────────────────────────────────────

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("profile");
  const [showPassword, setShowPassword] = useState(false);
  const [saved, setSaved] = useState(false);

  // Notification toggles
  const [notifs, setNotifs] = useState({
    emailDigest: true,
    newSignup: true,
    churnAlert: true,
    revenueGoal: false,
    productUpdates: true,
    securityAlerts: true,
    weeklyReport: false,
    mrrMilestone: true,
  });

  // Preferences
  const [theme, setTheme] = useState<"light" | "dark" | "system">("light");
  const [language, setLanguage] = useState("en");
  const [timezone, setTimezone] = useState("UTC");

  // 2FA
  const [twoFAEnabled, setTwoFAEnabled] = useState(false);

  const toggleNotif = (key: keyof typeof notifs) => {
    setNotifs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const billingPlans = [
    { name: "Starter", price: "$29", users: "Up to 500 users", features: ["Core analytics", "Email reports", "5 team seats"], current: false },
    { name: "Pro", price: "$79", users: "Up to 5,000 users", features: ["Advanced analytics", "Custom dashboards", "20 team seats", "API access"], current: true },
    { name: "Enterprise", price: "$249", users: "Unlimited users", features: ["Everything in Pro", "SSO & SAML", "Dedicated support", "SLA guarantee"], current: false },
  ];

  const invoices = [
    { id: "INV-2024-012", date: "Dec 1, 2024", amount: "$79.00", status: "Paid" },
    { id: "INV-2024-011", date: "Nov 1, 2024", amount: "$79.00", status: "Paid" },
    { id: "INV-2024-010", date: "Oct 1, 2024", amount: "$79.00", status: "Paid" },
    { id: "INV-2024-009", date: "Sep 1, 2024", amount: "$79.00", status: "Paid" },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page Header */}
      <motion.div
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8 py-8"
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="flex items-center gap-3 mb-1">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600">
              <Settings className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
          </div>
          <p className="text-sm text-slate-500 ml-12">Manage your account, notifications, and preferences.</p>
        </div>
      </motion.div>

      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Sidebar */}
          <motion.aside
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="w-full lg:w-64 shrink-0"
          >
            <nav className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
              {sections.map((sec) => {
                const Icon = sec.icon;
                const active = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    onClick={() => setActiveSection(sec.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3.5 text-left transition-colors duration-150 border-b border-slate-100 last:border-0 ${
                      active
                        ? "bg-indigo-50 text-indigo-700"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                      active ? "bg-indigo-100" : "bg-slate-100"
                    }`}>
                      <Icon className={`h-4 w-4 ${active ? "text-indigo-600" : "text-slate-500"}`} />
                    </div>
                    <div className="min-w-0">
                      <p className={`text-sm font-medium truncate ${active ? "text-indigo-700" : "text-slate-700"}`}>{sec.label}</p>
                      <p className="text-xs text-slate-400 truncate">{sec.description}</p>
                    </div>
                    {active && <ChevronRight className="h-4 w-4 text-indigo-400 ml-auto shrink-0" />}
                  </button>
                );
              })}
            </nav>
          </motion.aside>

          {/* Main Content */}
          <motion.main
            key={activeSection}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex-1 min-w-0 space-y-6"
          >

            {/* ── PROFILE ── */}
            {activeSection === "profile" && (
              <>
                <SectionCard title="Profile Information" description="Update your personal details and public profile.">
                  {/* Avatar */}
                  <FieldRow label="Avatar" hint="JPG, PNG up to 4MB">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div className="h-16 w-16 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-xl font-bold shadow-md">
                          JD
                        </div>
                        <button className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-sm hover:bg-slate-50 transition-colors">
                          <Settings className="h-3 w-3 text-slate-500" />
                        </button>
                      </div>
                      <div className="flex gap-2">
                        <button className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors shadow-sm">
                          Upload
                        </button>
                        <button className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-400 hover:bg-slate-50 transition-colors shadow-sm">
                          Remove
                        </button>
                      </div>
                    </div>
                  </FieldRow>

                  <div className="border-t border-slate-100 pt-5 space-y-5">
                    <FieldRow label="Full Name">
                      <div className="grid grid-cols-2 gap-3">
                        <Input defaultValue="Jane" placeholder="First name" />
                        <Input defaultValue="Doe" placeholder="Last name" />
                      </div>
                    </FieldRow>

                    <FieldRow label="Email Address" hint="Used for login & receipts">
                      <Input type="email" defaultValue="jane@acme.com" />
                    </FieldRow>

                    <FieldRow label="Job Title">
                      <Input defaultValue="Head of Growth" />
                    </FieldRow>

                    <FieldRow label="Company">
                      <Input defaultValue="Acme Corp" />
                    </FieldRow>

                    <FieldRow label="Bio" hint="Max 200 characters">
                      <textarea
                        defaultValue="Building data-driven products that scale."
                        rows={3}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-all duration-200 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100 resize-none"
                      />
                    </FieldRow>
                  </div>
                </SectionCard>

                {/* Save Button */}
                <div className="flex justify-end">
                  <motion.button
                    onClick={handleSave}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors ${
                      saved ? "bg-emerald-500" : "bg-indigo-600 hover:bg-indigo-700"
                    }`}
                  >
                    {saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
                    {saved ? "Saved!" : "Save Changes"}
                  </motion.button>
                </div>
              </>
            )}

            {/* ── NOTIFICATIONS ── */}
            {activeSection === "notifications" && (
              <SectionCard title="Notification Preferences" description="Choose which alerts you want to receive and how.">
                <NotifRow label="Weekly Email Digest" description="Summary of your key metrics every Monday" enabled={notifs.emailDigest} onToggle={() => toggleNotif("emailDigest")} />
                <NotifRow label="New User Sign-up" description="Instant alert when a new user registers" enabled={notifs.newSignup} onToggle={() => toggleNotif("newSignup")} />
                <NotifRow label="Churn Alert" description="Notify when a user cancels their subscription" enabled={notifs.churnAlert} onToggle={() => toggleNotif("churnAlert")} />
                <NotifRow label="Revenue Goal Reached" description="Celebrate when you hit a revenue milestone" enabled={notifs.revenueGoal} onToggle={() => toggleNotif("revenueGoal")} />
                <NotifRow label="Product Updates" description="New features and changelog announcements" enabled={notifs.productUpdates} onToggle={() => toggleNotif("productUpdates")} />
                <NotifRow label="Security Alerts" description="Suspicious login attempts and policy changes" enabled={notifs.securityAlerts} onToggle={() => toggleNotif("securityAlerts")} />
                <NotifRow label="Weekly Report" description="Auto-generated PDF report every Sunday" enabled={notifs.weeklyReport} onToggle={() => toggleNotif("weeklyReport")} />
                <NotifRow label="MRR Milestone" description="Alert when monthly recurring revenue increases 10%" enabled={notifs.mrrMilestone} onToggle={() => toggleNotif("mrrMilestone")} />
              </SectionCard>
            )}

            {/* ── SECURITY ── */}
            {activeSection === "security" && (
              <>
                <SectionCard title="Change Password" description="Use a strong password you don't use elsewhere.">
                  <FieldRow label="Current Password">
                    <div className="relative">
                      <Input type={showPassword ? "text" : "password"} placeholder="Enter current password" />
                      <button
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </FieldRow>
                  <FieldRow label="New Password" hint="At least 12 characters">
                    <Input type="password" placeholder="Enter new password" />
                  </FieldRow>
                  <FieldRow label="Confirm Password">
                    <Input type="password" placeholder="Confirm new password" />
                  </FieldRow>
                  <div className="flex justify-end pt-2">
                    <button className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors">
                      <Lock className="h-4 w-4" />
                      Update Password
                    </button>
                  </div>
                </SectionCard>

                <SectionCard title="Two-Factor Authentication" description="Add an extra layer of security to your account.">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-800">Authenticator App</p>
                      <p className="text-xs text-slate-400 mt-0.5">Use Google Authenticator or similar</p>
                    </div>
                    <Toggle enabled={twoFAEnabled} onToggle={() => setTwoFAEnabled(!twoFAEnabled)} />
                  </div>
                  {twoFAEnabled && (
                    <motion.div
                      variants={fadeInUp}
                      initial="hidden"
                      animate="visible"
                      className="mt-4 rounded-xl bg-indigo-50 border border-indigo-100 p-4"
                    >
                      <div className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-indigo-800">2FA is enabled</p>
                          <p className="text-xs text-indigo-600 mt-0.5">Your account is protected with two-factor authentication.</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </SectionCard>

                <SectionCard title="Active Sessions" description="Devices currently logged into your account.">
                  <div className="pt-2 border-t border-slate-100">
                    <p className="text-sm font-medium text-slate-800 mb-3">Active Sessions</p>
                    {[
                      { device: "MacBook Pro 16", location: "San Francisco, CA", time: "Now", current: true },
                      { device: "iPhone 15 Pro", location: "San Francisco, CA", time: "2 hours ago", current: false },
                      { device: "Chrome on Windows", location: "New York, NY", time: "Yesterday", current: false },
                    ].map((session, i) => (
                      <div key={i} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-lg bg-slate-100 flex items-center justify-center">
                            <Globe className="h-4 w-4 text-slate-500" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-800">{session.device}</p>
                            <p className="text-xs text-slate-400">{session.location} &middot; {session.time}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {session.current && (
                            <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                              Current
                            </span>
                          )}
                          {!session.current && (
                            <button className="text-xs text-red-500 hover:text-red-700 font-medium transition-colors">
                              Revoke
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </SectionCard>
              </>
            )}

            {/* ── BILLING ── */}
            {activeSection === "billing" && (
              <>
                <SectionCard title="Current Plan" description="Manage your subscription and billing details.">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-indigo-50 border border-indigo-100">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center">
                        <CreditCard className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold text-slate-900">Pro Plan</p>
                          <PlanBadge plan="Pro" />
                        </div>
                        <p className="text-xs text-slate-500">$79/month &middot; Renews Dec 1, 2025</p>
                      </div>
                    </div>
                    <button className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors shadow-sm">
                      Manage
                    </button>
                  </div>
                </SectionCard>

                <SectionCard title="Available Plans" description="Choose the plan that fits your team.">
                  <div className="grid gap-4 sm:grid-cols-3">
                    {billingPlans.map((plan) => (
                      <div
                        key={plan.name}
                        className={`rounded-xl border p-4 transition-all ${
                          plan.current
                            ? "border-indigo-300 bg-indigo-50 ring-2 ring-indigo-200"
                            : "border-slate-200 bg-white hover:border-indigo-200"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <p className="text-sm font-semibold text-slate-900">{plan.name}</p>
                          {plan.current && <PlanBadge plan={plan.name} />}
                        </div>
                        <p className="text-2xl font-bold text-slate-900 mb-0.5">{plan.price}<span className="text-sm font-normal text-slate-400">/mo</span></p>
                        <p className="text-xs text-slate-400 mb-3">{plan.users}</p>
                        <ul className="space-y-1.5 mb-4">
                          {plan.features.map((f) => (
                            <li key={f} className="flex items-center gap-1.5 text-xs text-slate-600">
                              <Check className="h-3 w-3 text-emerald-500 shrink-0" />
                              {f}
                            </li>
                          ))}
                        </ul>
                        <button
                          className={`w-full rounded-lg py-1.5 text-xs font-semibold transition-colors ${
                            plan.current
                              ? "bg-indigo-600 text-white cursor-default"
                              : "bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-700"
                          }`}
                          disabled={plan.current}
                        >
                          {plan.current ? "Current Plan" : `Switch to ${plan.name}`}
                        </button>
                      </div>
                    ))}
                  </div>
                </SectionCard>

                <SectionCard title="Billing History" description="Download past invoices for your records.">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-slate-100">
                          <th className="text-left py-2 pr-4 text-xs font-medium text-slate-500">Invoice</th>
                          <th className="text-left py-2 pr-4 text-xs font-medium text-slate-500">Date</th>
                          <th className="text-left py-2 pr-4 text-xs font-medium text-slate-500">Amount</th>
                          <th className="text-left py-2 text-xs font-medium text-slate-500">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {invoices.map((inv) => (
                          <tr key={inv.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                            <td className="py-3 pr-4 text-xs font-medium text-indigo-600">{inv.id}</td>
                            <td className="py-3 pr-4 text-xs text-slate-500">{inv.date}</td>
                            <td className="py-3 pr-4 text-xs text-slate-700 font-medium">{inv.amount}</td>
                            <td className="py-3">
                              <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                                {inv.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </SectionCard>
              </>
            )}

            {/* ── PREFERENCES ── */}
            {activeSection === "preferences" && (
              <>
                <SectionCard title="Appearance" description="Customize how the dashboard looks.">
                  <FieldRow label="Theme">
                    <div className="flex gap-3">
                      {(["light", "dark", "system"] as const).map((t) => (
                        <button
                          key={t}
                          onClick={() => setTheme(t)}
                          className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                            theme === t
                              ? "border-indigo-300 bg-indigo-50 text-indigo-700"
                              : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          {t === "light" && <Sun className="h-3.5 w-3.5" />}
                          {t === "dark" && <Moon className="h-3.5 w-3.5" />}
                          {t === "system" && <Settings className="h-3.5 w-3.5" />}
                          {t.charAt(0).toUpperCase() + t.slice(1)}
                        </button>
                      ))}
                    </div>
                  </FieldRow>
                </SectionCard>

                <SectionCard title="Localization" description="Language, timezone, and regional settings.">
                  <FieldRow label="Language">
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                    >
                      <option value="en">English</option>
                      <option value="fr">French</option>
                      <option value="de">German</option>
                      <option value="es">Spanish</option>
                      <option value="ja">Japanese</option>
                    </select>
                  </FieldRow>
                  <FieldRow label="Timezone">
                    <select
                      value={timezone}
                      onChange={(e) => setTimezone(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                    >
                      <option value="UTC">UTC</option>
                      <option value="America/New_York">Eastern Time (ET)</option>
                      <option value="America/Chicago">Central Time (CT)</option>
                      <option value="America/Denver">Mountain Time (MT)</option>
                      <option value="America/Los_Angeles">Pacific Time (PT)</option>
                      <option value="Europe/London">London (GMT)</option>
                      <option value="Europe/Paris">Paris (CET)</option>
                      <option value="Asia/Tokyo">Tokyo (JST)</option>
                    </select>
                  </FieldRow>
                </SectionCard>
              </>
            )}

            {/* ── DANGER ZONE ── */}
            {activeSection === "danger" && (
              <SectionCard title="Danger Zone" description="Irreversible actions that affect your account.">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-red-800">Delete Account</p>
                      <p className="text-xs text-red-600 mt-1">Once you delete your account, there is no going back. All your data, settings, and billing information will be permanently removed.</p>
                      <div className="mt-4">
                        <Input placeholder="Type DELETE to confirm" className="border-red-200 bg-white focus:border-red-400 focus:ring-red-100" />
                      </div>
                      <button className="mt-3 inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 transition-colors">
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete My Account
                      </button>
                    </div>
                  </div>
                </div>
              </SectionCard>
            )}

          </motion.main>
        </div>
      </div>
    </div>
  );
}
