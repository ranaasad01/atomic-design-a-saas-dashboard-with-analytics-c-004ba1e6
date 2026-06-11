"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { TrendingUp, TrendingDown, Users, Star, Activity, ArrowRight, Clock, CheckCircle, AlertCircle, Circle } from 'lucide-react';
import {
  kpiCards,
  revenueData,
  signupData,
  trafficSources,
  transactions,
  revenueBreakdown,
  activeUsersData,
} from "@/lib/data";
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
} from "@/lib/motion";

// ─── Helpers ───────────────────────────────────────────────────────────────────

function fmt(n: number | undefined | null): string {
  return (n ?? 0).toLocaleString();
}

function fmtUSD(n: number | undefined | null): string {
  return "$" + (n ?? 0).toLocaleString();
}

// ─── KPI Card ──────────────────────────────────────────────────────────────────

function KpiCardItem({
  title,
  value,
  change,
  changeLabel,
  prefix,
  suffix,
  index,
}: {
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  prefix?: string;
  suffix?: string;
  index: number;
}) {
  const positive = change >= 0;
  const icons = [Star, Users, Activity, TrendingUp];
  const Icon = icons[index % icons.length];
  const gradients = [
    "from-indigo-500 to-violet-600",
    "from-emerald-500 to-teal-600",
    "from-rose-500 to-pink-600",
    "from-amber-500 to-orange-500",
  ];
  const shadowColors = [
    "shadow-indigo-200",
    "shadow-emerald-200",
    "shadow-rose-200",
    "shadow-amber-200",
  ];

  return (
    <motion.div
      variants={scaleIn}
      whileHover={{ y: -4, boxShadow: "0 20px 40px -12px rgba(99,102,241,0.15)" }}
      className="relative overflow-hidden rounded-2xl bg-white border border-slate-200/70 p-6 shadow-sm transition-shadow duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${gradients[index % gradients.length]} shadow-lg ${shadowColors[index % shadowColors.length]}`}
        >
          <Icon className="h-5 w-5 text-white" />
        </div>
        <span
          className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${
            positive
              ? "bg-emerald-50 text-emerald-600"
              : "bg-rose-50 text-rose-600"
          }`}
        >
          {positive ? (
            <TrendingUp className="h-3 w-3" />
          ) : (
            <TrendingDown className="h-3 w-3" />
          )}
          {positive ? "+" : ""}
          {change}%
        </span>
      </div>
      <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
      <p className="text-3xl font-bold tracking-tight text-slate-900">
        {prefix ?? ""}
        {value}
        {suffix ?? ""}
      </p>
      <p className="mt-1 text-xs text-slate-400">{changeLabel}</p>
      {/* Decorative blob */}
      <div
        className={`absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-gradient-to-br ${gradients[index % gradients.length]} opacity-5`}
      />
    </motion.div>
  );
}

// ─── Status Badge ──────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; cls: string; icon: React.ReactNode }> = {
    paid: {
      label: "Paid",
      cls: "bg-emerald-50 text-emerald-700 border-emerald-200",
      icon: <CheckCircle className="h-3 w-3" />,
    },
    pending: {
      label: "Pending",
      cls: "bg-amber-50 text-amber-700 border-amber-200",
      icon: <Clock className="h-3 w-3" />,
    },
    failed: {
      label: "Failed",
      cls: "bg-rose-50 text-rose-700 border-rose-200",
      icon: <AlertCircle className="h-3 w-3" />,
    },
  };
  const s = map[status] ?? map["pending"];
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${s.cls}`}
    >
      {s.icon}
      {s.label}
    </span>
  );
}

// ─── Custom Tooltip ────────────────────────────────────────────────────────────

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-slate-200 bg-white/95 backdrop-blur-sm p-3 shadow-xl text-sm">
      <p className="font-semibold text-slate-700 mb-2">{label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2 text-slate-600">
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ background: p.color }}
          />
          <span className="capitalize">{p.name}:</span>
          <span className="font-semibold text-slate-900">
            {p.name.toLowerCase().includes("revenue") ||
            p.name.toLowerCase().includes("mrr") ||
            p.name.toLowerCase().includes("expense")
              ? fmtUSD(p.value)
              : fmt(p.value)}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function DashboardOverviewPage() {
  const [revenueTab, setRevenueTab] = useState<"revenue" | "mrr" | "expenses">(
    "revenue"
  );

  const safeTransactions = (transactions ?? []).slice(0, 6);
  const safeBreakdown = revenueBreakdown ?? [];
  const safeTraffic = trafficSources ?? [];
  const safeActive = (activeUsersData ?? []).slice(-10);

  return (
    <main className="min-h-screen bg-slate-50">
      {/* ── Page Header ── */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <motion.div variants={fadeInUp}>
              <p className="text-sm font-medium text-indigo-600 mb-1">
                Good morning, Alex 👋
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Dashboard Overview
              </h1>
              <p className="mt-1 text-slate-500 text-sm">
                Here's what's happening with Pulse today — all metrics are live.
              </p>
            </motion.div>
            <motion.div variants={fadeInUp} className="flex items-center gap-3">
              <span className="text-xs text-slate-400 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
                Last updated: just now
              </span>
              <Link
                href="/dashboard/analytics"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-200 hover:bg-indigo-700 transition-colors"
              >
                Full Analytics
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* ── Section 1: KPI Cards ── */}
        <section aria-labelledby="kpi-heading">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <motion.h2
              variants={fadeInUp}
              id="kpi-heading"
              className="text-lg font-semibold text-slate-800 mb-5"
            >
              Key Performance Indicators
            </motion.h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {(kpiCards ?? []).map((card, i) => (
                <KpiCardItem key={card.title} {...card} index={i} />
              ))}
            </div>
          </motion.div>
        </section>

        {/* ── Section 2: Revenue Chart + Traffic Sources ── */}
        <section aria-labelledby="revenue-heading">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Revenue Area Chart */}
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="xl:col-span-2 rounded-2xl bg-white border border-slate-200/70 shadow-sm p-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                  <h2
                    id="revenue-heading"
                    className="text-base font-semibold text-slate-900"
                  >
                    Revenue Overview
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Full-year performance across revenue, MRR, and expenses
                  </p>
                </div>
                <div className="flex items-center gap-1 bg-slate-100 rounded-xl p-1">
                  {(["revenue", "mrr", "expenses"] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setRevenueTab(tab)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all duration-200 ${
                        revenueTab === tab
                          ? "bg-white text-indigo-600 shadow-sm"
                          : "text-slate-500 hover:text-slate-700"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart
                  data={revenueData ?? []}
                  margin={{ top: 4, right: 4, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorMrr" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  {revenueTab === "revenue" && (
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#6366f1"
                      strokeWidth={2.5}
                      fill="url(#colorRevenue)"
                      dot={false}
                      activeDot={{ r: 5, fill: "#6366f1" }}
                    />
                  )}
                  {revenueTab === "mrr" && (
                    <Area
                      type="monotone"
                      dataKey="mrr"
                      stroke="#10b981"
                      strokeWidth={2.5}
                      fill="url(#colorMrr)"
                      dot={false}
                      activeDot={{ r: 5, fill: "#10b981" }}
                    />
                  )}
                  {revenueTab === "expenses" && (
                    <Area
                      type="monotone"
                      dataKey="expenses"
                      stroke="#f43f5e"
                      strokeWidth={2.5}
                      fill="url(#colorExpenses)"
                      dot={false}
                      activeDot={{ r: 5, fill: "#f43f5e" }}
                    />
                  )}
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Traffic Sources Pie */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="rounded-2xl bg-white border border-slate-200/70 shadow-sm p-6"
            >
              <h2 className="text-base font-semibold text-slate-900 mb-1">
                Traffic Sources
              </h2>
              <p className="text-xs text-slate-400 mb-5">
                Where your visitors are coming from
              </p>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={safeTraffic}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {safeTraffic.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color ?? "#6366f1"} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => [`${value}%`, "Share"]}
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      fontSize: "12px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <ul className="mt-4 space-y-2">
                {safeTraffic.map((src) => (
                  <li key={src.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full flex-shrink-0"
                        style={{ background: src.color ?? "#6366f1" }}
                      />
                      <span className="text-sm text-slate-600">{src.name ?? "—"}</span>
                    </div>
                    <span className="text-sm font-semibold text-slate-800">
                      {(src.value ?? 0)}%
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* ── Section 3: Signups Bar Chart + Active Users ── */}
        <section aria-labelledby="growth-heading">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {/* Signups Bar Chart */}
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="rounded-2xl bg-white border border-slate-200/70 shadow-sm p-6"
            >
              <h2
                id="growth-heading"
                className="text-base font-semibold text-slate-900 mb-1"
              >
                Weekly Signups vs Churn
              </h2>
              <p className="text-xs text-slate-400 mb-5">
                New user acquisition compared to churned accounts per week
              </p>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart
                  data={(signupData ?? []).slice(0, 8)}
                  margin={{ top: 4, right: 4, left: 0, bottom: 0 }}
                  barGap={4}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis
                    dataKey="week"
                    tick={{ fontSize: 10, fill: "#94a3b8" }}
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
                  />
                  <Bar
                    dataKey="signups"
                    fill="#6366f1"
                    radius={[4, 4, 0, 0]}
                    name="Signups"
                  />
                  <Bar
                    dataKey="churned"
                    fill="#f43f5e"
                    radius={[4, 4, 0, 0]}
                    name="Churned"
                  />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Active Users Area */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="rounded-2xl bg-white border border-slate-200/70 shadow-sm p-6"
            >
              <h2 className="text-base font-semibold text-slate-900 mb-1">
                Daily Active Users
              </h2>
              <p className="text-xs text-slate-400 mb-5">
                Active vs new users over the last 10 days
              </p>
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart
                  data={safeActive}
                  margin={{ top: 4, right: 4, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 10, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "12px" }} />
                  <Area
                    type="monotone"
                    dataKey="active"
                    stroke="#6366f1"
                    strokeWidth={2}
                    fill="url(#colorActive)"
                    dot={false}
                    name="Active"
                  />
                  <Area
                    type="monotone"
                    dataKey="new"
                    stroke="#10b981"
                    strokeWidth={2}
                    fill="url(#colorNew)"
                    dot={false}
                    name="New"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>
          </div>
        </section>

        {/* ── Section 4: Revenue Breakdown + Recent Transactions ── */}
        <section aria-labelledby="breakdown-heading">
          <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
            {/* Revenue Breakdown by Plan */}
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="xl:col-span-2 rounded-2xl bg-white border border-slate-200/70 shadow-sm p-6"
            >
              <h2
                id="breakdown-heading"
                className="text-base font-semibold text-slate-900 mb-1"
              >
                Revenue by Plan
              </h2>
              <p className="text-xs text-slate-400 mb-6">
                MRR contribution from each subscription tier
              </p>
              <div className="space-y-4">
                {safeBreakdown.map((item) => {
                  const totalMrr = safeBreakdown.reduce(
                    (acc, b) => acc + (b.mrr ?? 0),
                    0
                  );
                  const pct =
                    totalMrr > 0
                      ? Math.round(((item.mrr ?? 0) / totalMrr) * 100)
                      : 0;
                  return (
                    <div key={item.plan ?? "plan"}>
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <span
                            className="h-2.5 w-2.5 rounded-full flex-shrink-0"
                            style={{ background: item.color ?? "#6366f1" }}
                          />
                          <span className="text-sm font-medium text-slate-700">
                            {item.plan ?? "—"}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-slate-400">
                            {(item.customers ?? 0).toLocaleString()} customers
                          </span>
                          <span className="text-sm font-semibold text-slate-900">
                            {fmtUSD(item.mrr ?? 0)}
                          </span>
                        </div>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                          className="h-full rounded-full"
                          style={{ background: item.color ?? "#6366f1" }}
                        />
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-xs text-slate-400">{pct}% of MRR</span>
                        <span
                          className={`text-xs font-medium ${
                            (item.growth ?? 0) >= 0
                              ? "text-emerald-600"
                              : "text-rose-600"
                          }`}
                        >
                          {(item.growth ?? 0) >= 0 ? "+" : ""}
                          {item.growth ?? 0}% growth
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Recent Transactions */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="xl:col-span-3 rounded-2xl bg-white border border-slate-200/70 shadow-sm p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Recent Transactions
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Latest billing activity across all plans
                  </p>
                </div>
                <Link
                  href="/dashboard/revenue"
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 transition-colors"
                >
                  View all <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
              <div className="overflow-x-auto -mx-2">
                <table className="w-full text-sm min-w-[480px]">
                  <thead>
                    <tr className="border-b border-slate-100">
                      <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide pb-3 px-2">
                        Customer
                      </th>
                      <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide pb-3 px-2">
                        Plan
                      </th>
                      <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide pb-3 px-2">
                        Amount
                      </th>
                      <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide pb-3 px-2">
                        Status
                      </th>
                      <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide pb-3 px-2">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {safeTransactions.map((tx) => (
                      <motion.tr
                        key={tx.id ?? Math.random()}
                        whileHover={{ backgroundColor: "#f8fafc" }}
                        className="transition-colors"
                      >
                        <td className="py-3 px-2">
                          <div className="flex items-center gap-2.5">
                            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                              {(tx.customer ?? "?")
                                .split(" ")
                                .map((n: string) => n[0] ?? "")
                                .join("")
                                .slice(0, 2)
                                .toUpperCase()}
                            </div>
                            <div>
                              <p className="font-medium text-slate-800 leading-tight">
                                {tx.customer ?? "—"}
                              </p>
                              <p className="text-xs text-slate-400 leading-tight">
                                {tx.email ?? "—"}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-2">
                          <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
                            {tx.plan ?? "—"}
                          </span>
                        </td>
                        <td className="py-3 px-2 font-semibold text-slate-900">
                          {fmtUSD(tx.amount ?? 0)}
                        </td>
                        <td className="py-3 px-2">
                          <StatusBadge status={tx.status ?? "pending"} />
                        </td>
                        <td className="py-3 px-2 text-slate-400 text-xs">
                          {tx.date ?? "—"}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Section 5: Quick Actions / CTA Banner ── */}
        <section aria-labelledby="actions-heading">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 p-8 shadow-xl shadow-indigo-200"
          >
            {/* Decorative circles */}
            <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-white/5" />
            <div className="absolute -bottom-8 -left-8 h-36 w-36 rounded-full bg-white/5" />
            <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h2
                  id="actions-heading"
                  className="text-xl font-bold text-white mb-2"
                >
                  Ready to unlock deeper insights?
                </h2>
                <p className="text-indigo-200 text-sm max-w-md">
                  Dive into full analytics, manage your user base, and track
                  revenue trends in real time — all from one unified dashboard.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 flex-shrink-0">
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/dashboard/analytics"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 shadow-md hover:bg-indigo-50 transition-colors"
                  >
                    <Activity className="h-4 w-4" />
                    Analytics
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/dashboard/users"
                    className="inline-flex items-center gap-2 rounded-xl bg-white/15 border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/25 transition-colors"
                  >
                    <Users className="h-4 w-4" />
                    Manage Users
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/dashboard/revenue"
                    className="inline-flex items-center gap-2 rounded-xl bg-white/15 border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/25 transition-colors"
                  >
                    <Star className="h-4 w-4" />
                    Revenue
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}