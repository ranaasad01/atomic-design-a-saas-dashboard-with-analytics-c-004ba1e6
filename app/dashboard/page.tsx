"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, TrendingDown, Users, DollarSign, Activity, AlertCircle } from 'lucide-react';
import {
  kpiCards,
  revenueData,
  signupData,
  activeUsersData,
  type KpiCard,
  type RevenueDataPoint,
  type SignupDataPoint,
  type ActiveUsersDataPoint,
} from "@/lib/data";
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";

// ─── KPI Icon Map ───────────────────────────────────────────────────────────────
const kpiIcons = [DollarSign, Users, AlertCircle, Activity];
const kpiGradients = [
  "from-indigo-500 to-violet-600",
  "from-emerald-500 to-teal-600",
  "from-rose-500 to-pink-600",
  "from-amber-500 to-orange-500",
];
const kpiShadows = [
  "shadow-indigo-200",
  "shadow-emerald-200",
  "shadow-rose-200",
  "shadow-amber-200",
];
const kpiBg = [
  "bg-indigo-50",
  "bg-emerald-50",
  "bg-rose-50",
  "bg-amber-50",
];
const kpiText = [
  "text-indigo-600",
  "text-emerald-600",
  "text-rose-600",
  "text-amber-600",
];

// ─── Custom Tooltip ─────────────────────────────────────────────────────────────
function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: { name: string; value: number; color: string }[]; label?: string }) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-xl border border-slate-200 bg-white/90 backdrop-blur-md shadow-xl px-4 py-3 text-sm">
      <p className="font-semibold text-slate-700 mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 mb-1">
          <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-slate-500 capitalize">{entry.name}:</span>
          <span className="font-semibold text-slate-800">
            {entry.name.toLowerCase().includes("revenue") || entry.name.toLowerCase().includes("mrr") || entry.name.toLowerCase().includes("expenses")
              ? `$${(Number(entry.value ?? 0)).toLocaleString()}`
              : (Number(entry.value ?? 0)).toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── KPI Card Component ─────────────────────────────────────────────────────────
function KpiCardWidget({ card, index }: { card: KpiCard; index: number }) {
  const Icon = kpiIcons[index] ?? Activity;
  const isPositiveGood = card.title !== "Churn Rate";
  const isUp = (card.change ?? 0) > 0;
  const isGood = isPositiveGood ? isUp : !isUp;

  return (
    <motion.div
      variants={scaleIn}
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white/70 backdrop-blur-sm shadow-sm hover:shadow-lg hover:shadow-slate-200/60 transition-shadow duration-300 p-6"
    >
      {/* Background glow */}
      <div className={`absolute -top-8 -right-8 h-32 w-32 rounded-full bg-gradient-to-br ${kpiGradients[index]} opacity-[0.07] blur-2xl`} />

      <div className="flex items-start justify-between mb-4">
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${kpiGradients[index]} shadow-md ${kpiShadows[index]}`}>
          <Icon className="h-5 w-5 text-white" />
        </div>
        <span
          className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
            isGood
              ? "bg-emerald-50 text-emerald-600"
              : "bg-rose-50 text-rose-600"
          }`}
        >
          {isUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
          {Math.abs(card.change ?? 0)}%
        </span>
      </div>

      <p className="text-sm font-medium text-slate-500 mb-1">{card.title}</p>
      <p className="text-3xl font-bold tracking-tight text-slate-900">
        {card.prefix ?? ""}{card.value ?? "0"}{card.suffix ?? ""}
      </p>
      <p className="mt-1.5 text-xs text-slate-400">{card.changeLabel ?? ""}</p>
    </motion.div>
  );
}

// ─── Section Header ─────────────────────────────────────────────────────────────
function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <motion.div variants={fadeInUp} className="mb-6">
      <h2 className="text-xl font-bold text-slate-900">{title}</h2>
      <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>
    </motion.div>
  );
}

// ─── Chart Card Wrapper ─────────────────────────────────────────────────────────
function ChartCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      variants={scaleIn}
      className={`rounded-2xl border border-slate-200/80 bg-white/70 backdrop-blur-sm shadow-sm p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
}

// ─── Main Page ──────────────────────────────────────────────────────────────────
export default function DashboardPage() {
  const [activeChart, setActiveChart] = useState<"revenue" | "mrr" | "expenses">("revenue");

  const safeRevenueData: RevenueDataPoint[] = (revenueData ?? []).map((d) => ({
    month: d?.month ?? "",
    revenue: Number(d?.revenue ?? 0),
    mrr: Number(d?.mrr ?? 0),
    expenses: Number(d?.expenses ?? 0),
  }));

  const safeSignupData: SignupDataPoint[] = (signupData ?? []).map((d) => ({
    week: d?.week ?? "",
    signups: Number(d?.signups ?? 0),
    churned: Number(d?.churned ?? 0),
  }));

  const safeActiveUsers: ActiveUsersDataPoint[] = (activeUsersData ?? []).map((d) => ({
    date: d?.date ?? "",
    active: Number(d?.active ?? 0),
    new: Number(d?.new ?? 0),
  }));

  const chartToggleOptions: { key: "revenue" | "mrr" | "expenses"; label: string; color: string }[] = [
    { key: "revenue", label: "Revenue", color: "#6366f1" },
    { key: "mrr", label: "MRR", color: "#8b5cf6" },
    { key: "expenses", label: "Expenses", color: "#f43f5e" },
  ];

  const lineColor = chartToggleOptions.find((o) => o.key === activeChart)?.color ?? "#6366f1";

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-screen-2xl">

        {/* ── Page Header ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mb-10"
        >
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                Dashboard Overview
              </h1>
              <p className="mt-1.5 text-slate-500 text-sm">
                Welcome back — here&apos;s how Pulse is performing today.
              </p>
            </div>
            <motion.div
              variants={fadeIn}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 backdrop-blur-sm px-4 py-2 text-sm text-slate-500 shadow-sm"
            >
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Live data · Updated just now
            </motion.div>
          </motion.div>
        </motion.div>

        {/* ── Section 1: KPI Cards ── */}
        <motion.section
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-12"
        >
          <motion.div variants={fadeInUp} className="mb-6">
            <h2 className="text-xl font-bold text-slate-900">Key Performance Indicators</h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Core metrics driving your SaaS growth — compared to last month.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {(kpiCards ?? []).map((card, i) => (
              <KpiCardWidget key={card.title ?? i} card={card} index={i} />
            ))}
          </div>
        </motion.section>

        {/* ── Section 2: Revenue Line Chart ── */}
        <motion.section
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-12"
        >
          <SectionHeader
            title="Revenue & MRR Trends"
            subtitle="Monthly revenue, MRR, and expenses over the past 12 months."
          />

          <ChartCard>
            {/* Toggle */}
            <div className="flex flex-wrap items-center gap-2 mb-6">
              {chartToggleOptions.map((opt) => (
                <motion.button
                  key={opt.key}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setActiveChart(opt.key)}
                  className={`rounded-lg px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                    activeChart === opt.key
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {opt.label}
                </motion.button>
              ))}
            </div>

            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={safeRevenueData} margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor={lineColor} stopOpacity={0.9} />
                    <stop offset="100%" stopColor={lineColor} stopOpacity={0.6} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 12, fill: "#94a3b8" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: "#94a3b8" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey={activeChart}
                  stroke={lineColor}
                  strokeWidth={3}
                  dot={{ r: 4, fill: lineColor, strokeWidth: 2, stroke: "#fff" }}
                  activeDot={{ r: 6, fill: lineColor, stroke: "#fff", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>

            {/* Summary row */}
            <div className="mt-6 grid grid-cols-3 gap-4 border-t border-slate-100 pt-5">
              {[
                { label: "Peak Month", value: "Dec", sub: "$92,000 revenue" },
                { label: "Avg MRR", value: "$70.8k", sub: "across 12 months" },
                { label: "YoY Growth", value: "+76.9%", sub: "Jan → Dec" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-xs text-slate-400 mb-0.5">{stat.label}</p>
                  <p className="text-lg font-bold text-slate-900">{stat.value}</p>
                  <p className="text-xs text-slate-400">{stat.sub}</p>
                </div>
              ))}
            </div>
          </ChartCard>
        </motion.section>

        {/* ── Section 3: Signups Bar Chart + Active Users Area Chart ── */}
        <motion.section
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-12"
        >
          <SectionHeader
            title="User Growth & Engagement"
            subtitle="Weekly signups vs churn, and daily active user trends."
          />

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            {/* Bar Chart — Signups */}
            <ChartCard>
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="font-semibold text-slate-800">Weekly Signups vs Churn</h3>
                  <p className="text-xs text-slate-400 mt-0.5">New users acquired and lost per week</p>
                </div>
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                  Last 8 weeks
                </span>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={safeSignupData.slice(0, 8)} margin={{ top: 4, right: 8, left: 0, bottom: 0 }} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis
                    dataKey="week"
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    wrapperStyle={{ fontSize: "12px", paddingTop: "12px" }}
                    iconType="circle"
                    iconSize={8}
                  />
                  <Bar dataKey="signups" name="Signups" fill="#6366f1" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="churned" name="Churned" fill="#f43f5e" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* Area Chart — Active Users */}
            <ChartCard>
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="font-semibold text-slate-800">Active Users Trend</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Daily active and new users over time</p>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
                  30-day view
                </span>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={safeActiveUsers} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="activeGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="newGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                    interval={4}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    wrapperStyle={{ fontSize: "12px", paddingTop: "12px" }}
                    iconType="circle"
                    iconSize={8}
                  />
                  <Area
                    type="monotone"
                    dataKey="active"
                    name="Active Users"
                    stroke="#6366f1"
                    strokeWidth={2.5}
                    fill="url(#activeGrad)"
                    dot={false}
                    activeDot={{ r: 5, fill: "#6366f1", stroke: "#fff", strokeWidth: 2 }}
                  />
                  <Area
                    type="monotone"
                    dataKey="new"
                    name="New Users"
                    stroke="#10b981"
                    strokeWidth={2.5}
                    fill="url(#newGrad)"
                    dot={false}
                    activeDot={{ r: 5, fill: "#10b981", stroke: "#fff", strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </motion.section>

        {/* ── Section 4: Quick Insights ── */}
        <motion.section
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-8"
        >
          <motion.div variants={fadeInUp} className="mb-6">
            <h2 className="text-xl font-bold text-slate-900">Quick Insights</h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Automated observations from your data this month.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: TrendingUp,
                color: "indigo",
                title: "MRR Milestone Reached",
                body: "Your MRR crossed $80k for the first time in October — a 66% increase since January. Keep momentum with targeted upsell campaigns.",
              },
              {
                icon: Users,
                color: "emerald",
                title: "Signup Velocity Accelerating",
                body: "Week-over-week signups grew 62% from W1 Jan to W2 Feb. Your referral program launched in late January is showing strong early returns.",
              },
              {
                icon: AlertCircle,
                color: "rose",
                title: "Churn Improving Steadily",
                body: "Churn rate dropped from 3.0% to 2.4% over the past quarter. Onboarding improvements and in-app guidance are reducing early cancellations.",
              },
            ].map((insight) => {
              const Icon = insight.icon;
              const colorMap: Record<string, { bg: string; icon: string; border: string }> = {
                indigo: { bg: "bg-indigo-50", icon: "text-indigo-600", border: "border-indigo-100" },
                emerald: { bg: "bg-emerald-50", icon: "text-emerald-600", border: "border-emerald-100" },
                rose: { bg: "bg-rose-50", icon: "text-rose-600", border: "border-rose-100" },
              };
              const c = colorMap[insight.color] ?? colorMap["indigo"];
              return (
                <motion.div
                  key={insight.title}
                  variants={fadeInUp}
                  whileHover={{ y: -3 }}
                  className={`rounded-2xl border ${c.border} ${c.bg} p-5 transition-shadow hover:shadow-md`}
                >
                  <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm ${c.icon}`}>
                    <Icon className="h-4.5 w-4.5 h-5 w-5" />
                  </div>
                  <h3 className="font-semibold text-slate-800 mb-1.5">{insight.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{insight.body}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

      </div>
    </main>
  );
}