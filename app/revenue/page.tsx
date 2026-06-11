"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { TrendingUp, TrendingDown, DollarSign, Users, Star, ArrowUpRight, ArrowDownRight, Download, Calendar, ChevronDown } from 'lucide-react';
import {
  revenueData,
  revenueBreakdown,
  transactions,
  kpiCards,
  RevenueDataPoint,
  RevenueBreakdown,
  Transaction,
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

function fmt(n: number): string {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}K`;
  return `$${n}`;
}

function fmtFull(n: number): string {
  return `$${(n ?? 0).toLocaleString()}`;
}

const STATUS_STYLES: Record<string, string> = {
  paid: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
  pending: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  failed: "bg-red-50 text-red-700 ring-1 ring-red-200",
};

// ─── Custom Tooltip ────────────────────────────────────────────────────────────

function RevenueTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-xl text-sm">
      <p className="font-semibold text-slate-800 mb-2">{label}</p>
      {payload.map((entry: any) => (
        <div key={entry.name} className="flex items-center gap-2 mb-1">
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ background: entry.color }}
          />
          <span className="text-slate-500 capitalize">{entry.name}:</span>
          <span className="font-medium text-slate-800">
            {fmt(entry.value ?? 0)}
          </span>
        </div>
      ))}
    </div>
  );
}

function PieTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-xl text-sm">
      <p className="font-semibold text-slate-800">{d?.name}</p>
      <p className="text-slate-500">
        MRR:{" "}
        <span className="font-medium text-slate-800">
          {fmtFull(d?.value ?? 0)}
        </span>
      </p>
    </div>
  );
}

// ─── KPI Strip ─────────────────────────────────────────────────────────────────

const revenueKpis = [
  {
    label: "Total Revenue (YTD)",
    value: "$878K",
    change: 18.2,
    icon: DollarSign,
    color: "from-indigo-500 to-violet-600",
    shadow: "shadow-indigo-200",
  },
  {
    label: "Monthly Recurring Revenue",
    value: "$84,320",
    change: 12.4,
    icon: TrendingUp,
    color: "from-emerald-500 to-teal-600",
    shadow: "shadow-emerald-200",
  },
  {
    label: "Avg Revenue Per User",
    value: "$3.39",
    change: 4.2,
    icon: Users,
    color: "from-sky-500 to-blue-600",
    shadow: "shadow-sky-200",
  },
  {
    label: "Annual Run Rate",
    value: "$1.01M",
    change: 22.7,
    icon: Star,
    color: "from-amber-500 to-orange-500",
    shadow: "shadow-amber-200",
  },
];

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function RevenuePage() {
  const [range, setRange] = useState<"6M" | "12M">("12M");

  const displayData =
    range === "6M" ? (revenueData ?? []).slice(-6) : (revenueData ?? []);

  const totalMrr = (revenueBreakdown ?? []).reduce(
    (acc, r) => acc + (r?.mrr ?? 0),
    0
  );

  return (
    <main className="min-h-screen bg-slate-50">
      {/* ── Page Header ── */}
      <motion.section
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="border-b border-slate-200 bg-white px-4 py-8 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-screen-2xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-1 flex items-center gap-2 text-sm text-slate-500">
                <Link href="/dashboard" className="hover:text-indigo-600 transition-colors">
                  Dashboard
                </Link>
                <span>/</span>
                <span className="text-slate-800 font-medium">Revenue</span>
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Revenue Overview
              </h1>
              <p className="mt-1 text-slate-500 text-sm">
                Track MRR, ARR, and plan-level revenue performance across your
                entire customer base.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm hover:bg-slate-50 transition-colors"
              >
                <Calendar className="h-4 w-4" />
                Jan 2024 – Dec 2024
                <ChevronDown className="h-4 w-4 text-slate-400" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-md shadow-indigo-200 hover:bg-indigo-700 transition-colors"
              >
                <Download className="h-4 w-4" />
                Export CSV
              </motion.button>
            </div>
          </div>
        </div>
      </motion.section>

      <div className="mx-auto max-w-screen-2xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
        {/* ── KPI Cards ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4"
        >
          {revenueKpis.map((kpi) => {
            const Icon = kpi.icon;
            const positive = kpi.change >= 0;
            return (
              <motion.div
                key={kpi.label}
                variants={scaleIn}
                whileHover={{ y: -4, boxShadow: "0 12px 32px rgba(99,102,241,0.12)" }}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${kpi.color} shadow-md ${kpi.shadow}`}
                  >
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <span
                    className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
                      positive
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-red-50 text-red-600"
                    }`}
                  >
                    {positive ? (
                      <ArrowUpRight className="h-3 w-3" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3" />
                    )}
                    {Math.abs(kpi.change)}%
                  </span>
                </div>
                <p className="text-2xl font-bold text-slate-900">{kpi.value}</p>
                <p className="mt-1 text-sm text-slate-500">{kpi.label}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── Revenue Chart ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Revenue vs MRR vs Expenses
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Monthly financial performance across all revenue streams
              </p>
            </div>
            <div className="flex items-center gap-1 rounded-lg border border-slate-200 p-1 bg-slate-50">
              {(["6M", "12M"] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setRange(r)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-all ${
                    range === r
                      ? "bg-white text-indigo-600 shadow-sm"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={displayData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.18} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradMrr" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.18} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradExp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 12, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(v) => fmt(v)}
                tick={{ fontSize: 12, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
                width={56}
              />
              <Tooltip content={<RevenueTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: 12, color: "#64748b", paddingTop: 16 }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="#6366f1"
                strokeWidth={2.5}
                fill="url(#gradRevenue)"
                dot={false}
                activeDot={{ r: 5, fill: "#6366f1" }}
              />
              <Area
                type="monotone"
                dataKey="mrr"
                name="MRR"
                stroke="#10b981"
                strokeWidth={2.5}
                fill="url(#gradMrr)"
                dot={false}
                activeDot={{ r: 5, fill: "#10b981" }}
              />
              <Area
                type="monotone"
                dataKey="expenses"
                name="Expenses"
                stroke="#f59e0b"
                strokeWidth={2}
                fill="url(#gradExp)"
                dot={false}
                activeDot={{ r: 5, fill: "#f59e0b" }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* ── Plan Breakdown + Pie ── */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          {/* Plan Table */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="mb-5">
              <h2 className="text-lg font-semibold text-slate-900">
                Revenue by Plan
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                MRR contribution and growth rate per subscription tier
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="pb-3 text-left font-semibold text-slate-400 text-xs uppercase tracking-wider">
                      Plan
                    </th>
                    <th className="pb-3 text-right font-semibold text-slate-400 text-xs uppercase tracking-wider">
                      Customers
                    </th>
                    <th className="pb-3 text-right font-semibold text-slate-400 text-xs uppercase tracking-wider">
                      MRR
                    </th>
                    <th className="pb-3 text-right font-semibold text-slate-400 text-xs uppercase tracking-wider">
                      Share
                    </th>
                    <th className="pb-3 text-right font-semibold text-slate-400 text-xs uppercase tracking-wider">
                      Growth
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {(revenueBreakdown ?? []).map((row) => {
                    const share =
                      totalMrr > 0
                        ? (((row?.mrr ?? 0) / totalMrr) * 100).toFixed(1)
                        : "0.0";
                    const positive = (row?.growth ?? 0) >= 0;
                    return (
                      <motion.tr
                        key={row?.plan ?? ""}
                        whileHover={{ backgroundColor: "#f8fafc" }}
                        className="transition-colors"
                      >
                        <td className="py-3.5">
                          <div className="flex items-center gap-2.5">
                            <span
                              className="h-2.5 w-2.5 rounded-full flex-shrink-0"
                              style={{ background: row?.color ?? "#6366f1" }}
                            />
                            <span className="font-medium text-slate-800">
                              {row?.plan ?? "—"}
                            </span>
                          </div>
                        </td>
                        <td className="py-3.5 text-right text-slate-600">
                          {(row?.customers ?? 0).toLocaleString()}
                        </td>
                        <td className="py-3.5 text-right font-semibold text-slate-800">
                          {fmtFull(row?.mrr ?? 0)}
                        </td>
                        <td className="py-3.5 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <div className="h-1.5 w-16 rounded-full bg-slate-100 overflow-hidden">
                              <div
                                className="h-full rounded-full"
                                style={{
                                  width: `${share}%`,
                                  background: row?.color ?? "#6366f1",
                                }}
                              />
                            </div>
                            <span className="text-slate-500 text-xs w-10 text-right">
                              {share}%
                            </span>
                          </div>
                        </td>
                        <td className="py-3.5 text-right">
                          <span
                            className={`inline-flex items-center gap-0.5 text-xs font-semibold ${
                              positive ? "text-emerald-600" : "text-red-500"
                            }`}
                          >
                            {positive ? (
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            ) : (
                              <ArrowDownRight className="h-3.5 w-3.5" />
                            )}
                            {Math.abs(row?.growth ?? 0)}%
                          </span>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Pie Chart */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col"
          >
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-slate-900">
                MRR Distribution
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Revenue share by subscription plan
              </p>
            </div>
            <div className="flex-1 flex items-center justify-center">
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={(revenueBreakdown ?? []).map((r) => ({
                      name: r?.plan ?? "",
                      value: r?.mrr ?? 0,
                      color: r?.color ?? "#6366f1",
                    }))}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {(revenueBreakdown ?? []).map((r, i) => (
                      <Cell key={i} fill={r?.color ?? "#6366f1"} />
                    ))}
                  </Pie>
                  <Tooltip content={<PieTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 space-y-2">
              {(revenueBreakdown ?? []).map((r) => (
                <div key={r?.plan ?? ""} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ background: r?.color ?? "#6366f1" }}
                    />
                    <span className="text-slate-600">{r?.plan ?? "—"}</span>
                  </div>
                  <span className="font-semibold text-slate-800">
                    {fmtFull(r?.mrr ?? 0)}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Monthly Bar Chart ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Monthly Revenue Breakdown
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Side-by-side comparison of revenue and expenses per month
            </p>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart
              data={revenueData ?? []}
              margin={{ top: 4, right: 4, left: 0, bottom: 0 }}
              barCategoryGap="28%"
              barGap={4}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 12, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(v) => fmt(v)}
                tick={{ fontSize: 12, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
                width={56}
              />
              <Tooltip content={<RevenueTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: 12, color: "#64748b", paddingTop: 16 }}
              />
              <Bar dataKey="revenue" name="Revenue" fill="#6366f1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" name="Expenses" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* ── Recent Transactions ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between px-6 py-5 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Recent Transactions
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Latest payments and subscription events
              </p>
            </div>
            <Link
              href="/dashboard"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
            >
              View all →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Plan
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Status
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {(transactions ?? []).slice(0, 8).map((tx) => (
                  <motion.tr
                    key={tx?.id ?? ""}
                    whileHover={{ backgroundColor: "#f8fafc" }}
                    className="transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={tx?.avatar ?? "/images/avatar-placeholder.jpg"}
                          alt={tx?.customer ?? "Customer"}
                          className="h-8 w-8 rounded-full object-cover ring-2 ring-slate-100"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src =
                              `https://ui-avatars.com/api/?name=${encodeURIComponent(tx?.customer ?? "U")}&background=6366f1&color=fff&size=64`;
                          }}
                        />
                        <div>
                          <p className="font-medium text-slate-800">
                            {tx?.customer ?? "—"}
                          </p>
                          <p className="text-xs text-slate-400">{tx?.email ?? ""}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                        {tx?.plan ?? "—"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-semibold text-slate-800">
                      ${(tx?.amount ?? 0).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                          STATUS_STYLES[tx?.status ?? ""] ??
                          "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {tx?.status ?? "—"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right text-slate-500">
                      {tx?.date ?? "—"}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 text-center">
            <p className="text-xs text-slate-400">
              Showing {Math.min(8, (transactions ?? []).length)} of{" "}
              {(transactions ?? []).length} transactions
            </p>
          </div>
        </motion.div>

        {/* ── Insights Banner ── */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 p-8 shadow-xl shadow-indigo-200 text-white"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                <TrendingUp className="h-3.5 w-3.5" />
                Revenue Insight
              </div>
              <h2 className="text-2xl font-bold mb-2">
                You're on track to hit $1M ARR
              </h2>
              <p className="text-indigo-100 text-sm leading-relaxed">
                Based on your current MRR growth rate of 12.4% month-over-month,
                Pulse projects you'll cross the $1M annual recurring revenue
                milestone within the next 2 months. Enterprise plan expansion is
                your biggest growth lever — consider targeted upsell campaigns.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row md:flex-col md:items-end">
              <div className="rounded-xl bg-white/10 px-5 py-4 text-center backdrop-blur-sm">
                <p className="text-3xl font-bold">$1.01M</p>
                <p className="text-indigo-200 text-xs mt-0.5">Projected ARR</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-indigo-700 shadow-md hover:bg-indigo-50 transition-colors"
              >
                View Growth Report →
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}