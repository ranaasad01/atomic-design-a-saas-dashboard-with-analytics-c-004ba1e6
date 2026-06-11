"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Activity, Users, TrendingUp, TrendingDown, ArrowUp, ArrowDown, Eye, Clock, Globe, Sparkles } from 'lucide-react';
import {
  revenueData,
  signupData,
  trafficSources,
  activeUsersData,
  kpiCards,
} from "@/lib/data";
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";

// ─── Helpers ───────────────────────────────────────────────────────────────────

function fmt(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n ?? 0);
}

const TABS = ["7 Days", "30 Days", "90 Days", "12 Months"] as const;
type Tab = (typeof TABS)[number];

// ─── Custom Tooltip ────────────────────────────────────────────────────────────

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-slate-200 bg-white/95 backdrop-blur-sm p-3 shadow-xl text-xs">
      <p className="font-semibold text-slate-700 mb-2">{label}</p>
      {payload.map((entry: any) => (
        <div key={entry.name} className="flex items-center gap-2 mb-1">
          <span className="h-2 w-2 rounded-full" style={{ background: entry.color }} />
          <span className="text-slate-500 capitalize">{entry.name}:</span>
          <span className="font-semibold text-slate-800">
            {typeof entry.value === "number"
              ? entry.value >= 1000
                ? `${(entry.value / 1000).toFixed(1)}K`
                : entry.value
              : entry.value}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Stat Badge ────────────────────────────────────────────────────────────────

function StatBadge({ change }: { change: number }) {
  const up = change >= 0;
  return (
    <span
      className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-semibold ${
        up ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"
      }`}
    >
      {up ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
      {Math.abs(change)}%
    </span>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("12 Months");

  // Slice data based on tab
  const revenueSlice =
    activeTab === "7 Days"
      ? revenueData.slice(-1)
      : activeTab === "30 Days"
      ? revenueData.slice(-2)
      : activeTab === "90 Days"
      ? revenueData.slice(-3)
      : revenueData;

  const signupSlice =
    activeTab === "7 Days"
      ? signupData.slice(0, 4)
      : activeTab === "30 Days"
      ? signupData.slice(0, 8)
      : activeTab === "90 Days"
      ? signupData.slice(0, 12)
      : signupData;

  const activeSlice =
    activeTab === "7 Days"
      ? (activeUsersData ?? []).slice(0, 7)
      : activeTab === "30 Days"
      ? (activeUsersData ?? []).slice(0, 14)
      : activeTab === "90 Days"
      ? (activeUsersData ?? []).slice(0, 21)
      : activeUsersData ?? [];

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-screen-xl">

        {/* ── Header ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mb-8"
        >
          <motion.div variants={fadeInUp} className="flex items-center gap-2 mb-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 shadow-md shadow-indigo-200">
              <Activity className="h-4 w-4 text-white" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-widest text-indigo-500">
              Analytics
            </span>
          </motion.div>
          <motion.h1
            variants={fadeInUp}
            className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Performance Analytics
          </motion.h1>
          <motion.p variants={fadeInUp} className="mt-2 text-slate-500 max-w-xl">
            Deep-dive into your growth metrics, user behaviour, and revenue trends — all in one place.
          </motion.p>

          {/* Tab Switcher */}
          <motion.div variants={fadeInUp} className="mt-5 flex items-center gap-1 rounded-xl bg-slate-100 p-1 w-fit">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === tab
                    ? "text-indigo-700 bg-white shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {tab}
              </button>
            ))}
          </motion.div>
        </motion.div>

        {/* ── Section 1: KPI Strip ── */}
        <motion.section
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {(kpiCards ?? []).map((card, i) => (
            <motion.div
              key={card.title}
              variants={scaleIn}
              whileHover={{ y: -3, boxShadow: "0 12px 32px -8px rgba(99,102,241,0.15)" }}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow"
            >
              <p className="text-xs font-medium text-slate-400 mb-1 truncate">{card.title}</p>
              <p className="text-2xl font-bold text-slate-900 tracking-tight">
                {card.prefix ?? ""}{card.value ?? "—"}{card.suffix ?? ""}
              </p>
              <div className="mt-2 flex items-center gap-2">
                <StatBadge change={card.change ?? 0} />
                <span className="text-xs text-slate-400">{card.changeLabel ?? ""}</span>
              </div>
            </motion.div>
          ))}
        </motion.section>

        {/* ── Section 2: Revenue & MRR Chart ── */}
        <motion.section
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mb-8 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Revenue & MRR Trend</h2>
              <p className="text-sm text-slate-400 mt-0.5">
                Monthly revenue, MRR, and operating expenses over time.
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-indigo-500 inline-block" />Revenue</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-violet-400 inline-block" />MRR</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-rose-400 inline-block" />Expenses</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={revenueSlice} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.18} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradMrr" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradExp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#fb7185" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#fb7185" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2.5} fill="url(#gradRevenue)" dot={false} activeDot={{ r: 5, fill: "#6366f1" }} />
              <Area type="monotone" dataKey="mrr" stroke="#a78bfa" strokeWidth={2} fill="url(#gradMrr)" dot={false} activeDot={{ r: 4, fill: "#a78bfa" }} />
              <Area type="monotone" dataKey="expenses" stroke="#fb7185" strokeWidth={2} fill="url(#gradExp)" dot={false} activeDot={{ r: 4, fill: "#fb7185" }} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.section>

        {/* ── Section 3: Signups + Traffic Sources ── */}
        <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-5">

          {/* Signups Bar Chart */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="lg:col-span-3 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
          >
            <div className="mb-5">
              <h2 className="text-lg font-bold text-slate-900">User Signups vs Churn</h2>
              <p className="text-sm text-slate-400 mt-0.5">Weekly new signups and churned users.</p>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={signupSlice} margin={{ top: 4, right: 4, left: 0, bottom: 0 }} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="week" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="signups" fill="#6366f1" radius={[4, 4, 0, 0]} maxBarSize={28} />
                <Bar dataKey="churned" fill="#fb7185" radius={[4, 4, 0, 0]} maxBarSize={28} />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-3 flex items-center gap-5 text-xs text-slate-500">
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-indigo-500 inline-block" />Signups</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-rose-400 inline-block" />Churned</span>
            </div>
          </motion.div>

          {/* Traffic Sources Pie */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="lg:col-span-2 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
          >
            <div className="mb-4">
              <h2 className="text-lg font-bold text-slate-900">Traffic Sources</h2>
              <p className="text-sm text-slate-400 mt-0.5">Where your visitors come from.</p>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={trafficSources ?? []}
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {(trafficSources ?? []).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color ?? "#6366f1"} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => [`${value}%`, "Share"]}
                  contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }}
                />
              </PieChart>
            </ResponsiveContainer>
            <ul className="mt-3 space-y-2">
              {(trafficSources ?? []).map((src) => (
                <li key={src.name} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full flex-shrink-0" style={{ background: src.color ?? "#6366f1" }} />
                    <span className="text-slate-600">{src.name ?? "—"}</span>
                  </span>
                  <span className="font-semibold text-slate-800">{src.value ?? 0}%</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* ── Section 4: Active Users Line Chart ── */}
        <motion.section
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mb-8 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Daily Active Users</h2>
              <p className="text-sm text-slate-400 mt-0.5">
                Active vs new users over the selected period.
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-indigo-500 inline-block" />Active</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-emerald-400 inline-block" />New</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={activeSlice.length > 0 ? activeSlice : activeUsersData ?? []} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={fmt} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="active" stroke="#6366f1" strokeWidth={2.5} dot={false} activeDot={{ r: 5, fill: "#6366f1" }} />
              <Line type="monotone" dataKey="new" stroke="#34d399" strokeWidth={2} dot={false} activeDot={{ r: 4, fill: "#34d399" }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.section>

        {/* ── Section 5: Insight Cards ── */}
        <motion.section
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mb-8"
        >
          <motion.h2 variants={fadeInUp} className="text-xl font-bold text-slate-900 mb-4">
            Key Insights
          </motion.h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: TrendingUp,
                color: "indigo",
                title: "Revenue Growth",
                value: "+12.4%",
                desc: "MRR grew from $48K to $87K over 12 months — a consistent upward trajectory driven by Pro plan upgrades.",
              },
              {
                icon: Users,
                color: "violet",
                title: "User Retention",
                value: "97.6%",
                desc: "Churn rate dropped to 2.4% this month, the lowest in 6 months, thanks to improved onboarding flows.",
              },
              {
                icon: Globe,
                color: "sky",
                title: "Top Traffic Source",
                value: "Organic",
                desc: "Organic search drives the largest share of new visitors, reflecting strong SEO and content investment.",
              },
              {
                icon: Sparkles,
                color: "emerald",
                title: "ARPU Increase",
                value: "+4.2%",
                desc: "Average revenue per user climbed to $3.39, indicating successful upsell campaigns to the Pro tier.",
              },
            ].map(({ icon: Icon, color, title, value, desc }) => (
              <motion.div
                key={title}
                variants={scaleIn}
                whileHover={{ y: -4, boxShadow: "0 16px 40px -12px rgba(99,102,241,0.18)" }}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow"
              >
                <div
                  className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-${color}-50`}
                >
                  <Icon className={`h-5 w-5 text-${color}-500`} />
                </div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1">{title}</p>
                <p className="text-2xl font-bold text-slate-900 mb-2">{value}</p>
                <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ── Section 6: Engagement Metrics Table ── */}
        <motion.section
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mb-10 rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden"
        >
          <div className="px-6 py-5 border-b border-slate-100">
            <h2 className="text-lg font-bold text-slate-900">Engagement Breakdown</h2>
            <p className="text-sm text-slate-400 mt-0.5">
              Page-level engagement metrics for the current period.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/60">
                  {["Page", "Views", "Unique Visitors", "Avg. Time", "Bounce Rate", "Trend"].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { page: "/dashboard", views: 48200, unique: 31400, time: "3m 42s", bounce: "28%", trend: 8.2 },
                  { page: "/dashboard/analytics", views: 29800, unique: 19600, time: "5m 11s", bounce: "19%", trend: 14.5 },
                  { page: "/dashboard/users", views: 18400, unique: 12100, time: "2m 58s", bounce: "34%", trend: -2.1 },
                  { page: "/dashboard/revenue", views: 15700, unique: 10300, time: "4m 05s", bounce: "22%", trend: 6.8 },
                  { page: "/dashboard/settings", views: 9200, unique: 7800, time: "1m 47s", bounce: "41%", trend: -0.9 },
                  { page: "/login", views: 7600, unique: 7600, time: "0m 52s", bounce: "62%", trend: 3.3 },
                ].map((row, i) => (
                  <motion.tr
                    key={row.page}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06, duration: 0.35, ease: "easeOut" }}
                    className="border-b border-slate-50 hover:bg-indigo-50/30 transition-colors"
                  >
                    <td className="px-5 py-3.5 font-mono text-xs text-indigo-600 font-medium">{row.page}</td>
                    <td className="px-5 py-3.5 text-slate-700 font-semibold">{(row.views ?? 0).toLocaleString()}</td>
                    <td className="px-5 py-3.5 text-slate-600">{(row.unique ?? 0).toLocaleString()}</td>
                    <td className="px-5 py-3.5 text-slate-600 flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {row.time}
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">{row.bounce}</td>
                    <td className="px-5 py-3.5">
                      <StatBadge change={row.trend} />
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.section>

      </div>
    </main>
  );
}