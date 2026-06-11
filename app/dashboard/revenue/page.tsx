"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Download, TrendingUp, DollarSign, ArrowUp, ArrowDown, Search, Filter, ChevronDown, CheckCircle, Clock, AlertCircle, Star } from 'lucide-react';
import { transactions, revenueBreakdown, revenueData } from "@/lib/data";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";

// ─── Helpers ───────────────────────────────────────────────────────────────────

function fmt(n: number) {
  return (n ?? 0).toLocaleString("en-US", { minimumFractionDigits: 0 });
}

function fmtUSD(n: number) {
  return "$" + (n ?? 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// ─── Status Badge ──────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: "paid" | "pending" | "failed" }) {
  const map = {
    paid: {
      label: "Paid",
      icon: CheckCircle,
      cls: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    pending: {
      label: "Pending",
      icon: Clock,
      cls: "bg-amber-50 text-amber-700 border-amber-200",
    },
    failed: {
      label: "Failed",
      icon: AlertCircle,
      cls: "bg-red-50 text-red-700 border-red-200",
    },
  };
  const cfg = map[status] ?? map.pending;
  const Icon = cfg.icon;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${cfg.cls}`}
    >
      <Icon className="h-3 w-3" />
      {cfg.label}
    </span>
  );
}

// ─── Plan Badge ────────────────────────────────────────────────────────────────

function PlanBadge({ plan }: { plan: string }) {
  const map: Record<string, string> = {
    Starter: "bg-slate-100 text-slate-600 border-slate-200",
    Pro: "bg-indigo-50 text-indigo-700 border-indigo-200",
    Enterprise: "bg-violet-50 text-violet-700 border-violet-200",
  };
  const cls = map[plan ?? "Starter"] ?? map.Starter;
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${cls}`}>
      {plan ?? "—"}
    </span>
  );
}

// ─── Summary Card ──────────────────────────────────────────────────────────────

interface SummaryCardProps {
  title: string;
  value: string;
  sub: string;
  change: number;
  icon: React.ReactNode;
  gradient: string;
}

function SummaryCard({ title, value, sub, change, icon, gradient }: SummaryCardProps) {
  const positive = change >= 0;
  return (
    <motion.div
      variants={scaleIn}
      whileHover={{ y: -4, boxShadow: "0 16px 40px -8px rgba(99,102,241,0.18)" }}
      className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow"
    >
      <div className={`absolute inset-0 opacity-[0.04] ${gradient}`} />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900">{value}</p>
          <p className="mt-0.5 text-xs text-slate-400">{sub}</p>
        </div>
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${gradient} shadow-md`}>
          {icon}
        </div>
      </div>
      <div className="relative mt-4 flex items-center gap-1.5">
        {positive ? (
          <ArrowUp className="h-3.5 w-3.5 text-emerald-500" />
        ) : (
          <ArrowDown className="h-3.5 w-3.5 text-red-500" />
        )}
        <span className={`text-sm font-semibold ${positive ? "text-emerald-600" : "text-red-600"}`}>
          {positive ? "+" : ""}
          {(change ?? 0).toFixed(1)}%
        </span>
        <span className="text-xs text-slate-400">vs last month</span>
      </div>
    </motion.div>
  );
}

// ─── Custom Tooltip ────────────────────────────────────────────────────────────

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-xl">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      {payload.map((entry: any) => (
        <div key={entry.name} className="flex items-center gap-2 text-sm">
          <span className="h-2 w-2 rounded-full" style={{ background: entry.fill ?? entry.color }} />
          <span className="text-slate-600">{entry.name}:</span>
          <span className="font-semibold text-slate-900">${(entry.value ?? 0).toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function RevenuePage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "paid" | "pending" | "failed">("all");
  const [planFilter, setPlanFilter] = useState<"all" | "Starter" | "Pro" | "Enterprise">("all");

  // Compute MRR / ARR from revenueData last entry
  const lastMonth = revenueData[revenueData.length - 1] ?? { mrr: 0, revenue: 0, expenses: 0 };
  const mrr = lastMonth.mrr ?? 0;
  const arr = mrr * 12;
  const netRevenue = (lastMonth.revenue ?? 0) - (lastMonth.expenses ?? 0);

  // Filter transactions
  const filtered = (transactions ?? []).filter((tx) => {
    const matchSearch =
      !search ||
      (tx.customer ?? "").toLowerCase().includes(search.toLowerCase()) ||
      (tx.email ?? "").toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || tx.status === statusFilter;
    const matchPlan = planFilter === "all" || tx.plan === planFilter;
    return matchSearch && matchStatus && matchPlan;
  });

  // Revenue by plan chart data from revenueBreakdown
  const chartData = (revenueBreakdown ?? []).map((rb) => ({
    plan: rb.plan ?? "—",
    MRR: rb.mrr ?? 0,
    Customers: rb.customers ?? 0,
    Growth: rb.growth ?? 0,
    color: rb.color ?? "#6366f1",
  }));

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-screen-2xl px-4 py-8 sm:px-6 lg:px-8">

        {/* ── Page Header ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <motion.div variants={fadeInUp}>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Revenue
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Track MRR, ARR, transactions, and plan-level revenue breakdown.
            </p>
          </motion.div>
          <motion.div variants={fadeInUp} className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 transition-colors"
            >
              <Filter className="h-4 w-4 text-slate-400" />
              Last 30 days
              <ChevronDown className="h-4 w-4 text-slate-400" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 hover:bg-indigo-700 transition-colors"
            >
              <Download className="h-4 w-4" />
              Export CSV
            </motion.button>
          </motion.div>
        </motion.div>

        {/* ── Section 1: MRR / ARR Summary Cards ── */}
        <motion.section
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-10"
        >
          <motion.h2 variants={fadeInUp} className="mb-4 text-base font-semibold text-slate-700">
            Revenue Summary
          </motion.h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <SummaryCard
              title="Monthly Recurring Revenue"
              value={`$${fmt(mrr)}`}
              sub="Current MRR"
              change={12.4}
              icon={<DollarSign className="h-5 w-5 text-white" />}
              gradient="bg-gradient-to-br from-indigo-500 to-violet-600"
            />
            <SummaryCard
              title="Annual Recurring Revenue"
              value={`$${fmt(arr)}`}
              sub="Projected ARR"
              change={14.1}
              icon={<TrendingUp className="h-5 w-5 text-white" />}
              gradient="bg-gradient-to-br from-violet-500 to-purple-600"
            />
            <SummaryCard
              title="Net Revenue (Dec)"
              value={`$${fmt(netRevenue)}`}
              sub="Revenue minus expenses"
              change={8.7}
              icon={<Star className="h-5 w-5 text-white" />}
              gradient="bg-gradient-to-br from-emerald-500 to-teal-600"
            />
            <SummaryCard
              title="Avg Revenue Per User"
              value="$3.39"
              sub="ARPU this month"
              change={4.2}
              icon={<DollarSign className="h-5 w-5 text-white" />}
              gradient="bg-gradient-to-br from-amber-500 to-orange-500"
            />
          </div>
        </motion.section>

        {/* ── Section 2: Revenue by Plan Tier (Stacked Bar Chart) ── */}
        <motion.section
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-10"
        >
          <motion.div variants={fadeInUp} className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-700">Revenue by Plan Tier</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                MRR contribution broken down by Starter, Pro, and Enterprise plans.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={scaleIn}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            {/* Plan breakdown table */}
            <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {(revenueBreakdown ?? []).map((rb) => (
                <motion.div
                  key={rb.plan ?? "plan"}
                  whileHover={{ scale: 1.02 }}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-4"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ background: rb.color ?? "#6366f1" }}
                    />
                    <span className="text-sm font-semibold text-slate-700">{rb.plan ?? "—"}</span>
                  </div>
                  <p className="text-2xl font-bold text-slate-900">${fmt(rb.mrr ?? 0)}</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {fmt(rb.customers ?? 0)} customers ·{" "}
                    <span className="text-emerald-600 font-medium">+{(rb.growth ?? 0).toFixed(1)}%</span>
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Bar Chart */}
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={revenueData ?? []}
                margin={{ top: 4, right: 16, left: 0, bottom: 0 }}
                barSize={28}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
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
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{ fontSize: "12px", color: "#64748b", paddingTop: "12px" }}
                />
                <Bar dataKey="mrr" name="MRR" stackId="a" fill="#6366f1" radius={[0, 0, 0, 0]} />
                <Bar dataKey="expenses" name="Expenses" stackId="a" fill="#e0e7ff" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </motion.section>

        {/* ── Section 3: Recent Transactions Table ── */}
        <motion.section
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.div variants={fadeInUp} className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-700">Recent Transactions</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                All customer payments, refunds, and pending charges.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search customer…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-9 w-48 rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"
                />
              </div>
              {/* Status filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
                className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"
              >
                <option value="all">All Statuses</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
              {/* Plan filter */}
              <select
                value={planFilter}
                onChange={(e) => setPlanFilter(e.target.value as typeof planFilter)}
                className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"
              >
                <option value="all">All Plans</option>
                <option value="Starter">Starter</option>
                <option value="Pro">Pro</option>
                <option value="Enterprise">Enterprise</option>
              </select>
            </div>
          </motion.div>

          <motion.div
            variants={scaleIn}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            {/* Table header */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50">
                    <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Customer
                    </th>
                    <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Plan
                    </th>
                    <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Amount
                    </th>
                    <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Status
                    </th>
                    <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-12 text-center text-sm text-slate-400">
                        No transactions match your filters.
                      </td>
                    </tr>
                  ) : (
                    filtered.map((tx, i) => (
                      <motion.tr
                        key={tx.id ?? i}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.04, duration: 0.3, ease: "easeOut" }}
                        whileHover={{ backgroundColor: "#f8fafc" }}
                        className="border-b border-slate-50 last:border-0 transition-colors"
                      >
                        {/* Customer */}
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 text-xs font-bold text-white shadow-sm">
                              {(tx.customer ?? "?").charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-medium text-slate-800">{tx.customer ?? "—"}</p>
                              <p className="text-xs text-slate-400">{tx.email ?? "—"}</p>
                            </div>
                          </div>
                        </td>
                        {/* Plan */}
                        <td className="px-5 py-4">
                          <PlanBadge plan={tx.plan ?? "Starter"} />
                        </td>
                        {/* Amount */}
                        <td className="px-5 py-4">
                          <span className="font-semibold text-slate-900">
                            {fmtUSD(tx.amount ?? 0)}
                          </span>
                        </td>
                        {/* Status */}
                        <td className="px-5 py-4">
                          <StatusBadge status={(tx.status as "paid" | "pending" | "failed") ?? "pending"} />
                        </td>
                        {/* Date */}
                        <td className="px-5 py-4 text-slate-500">{tx.date ?? "—"}</td>
                      </motion.tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Table footer */}
            <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-5 py-3">
              <p className="text-xs text-slate-400">
                Showing <span className="font-medium text-slate-600">{filtered.length}</span> of{" "}
                <span className="font-medium text-slate-600">{(transactions ?? []).length}</span> transactions
              </p>
              <div className="flex items-center gap-1">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  Previous
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  Next
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.section>

      </div>
    </main>
  );
}