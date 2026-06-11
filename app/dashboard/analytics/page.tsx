"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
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
import { Calendar, TrendingUp, TrendingDown, Activity, ArrowRight, ChevronDown } from 'lucide-react';
import {
  revenueData,
  trafficSources,
  kpiCards,
  type RevenueDataPoint,
  type TrafficSource,
} from "@/lib/data";
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";

// ─── Date Range Options ────────────────────────────────────────────────────────

type DateRange = "3m" | "6m" | "9m" | "12m";

const DATE_RANGE_OPTIONS: { label: string; value: DateRange; months: number }[] = [
  { label: "Last 3 Months", value: "3m", months: 3 },
  { label: "Last 6 Months", value: "6m", months: 6 },
  { label: "Last 9 Months", value: "9m", months: 9 },
  { label: "Full Year", value: "12m", months: 12 },
];

// ─── Custom Tooltip for Line Chart ────────────────────────────────────────────

function RevenueTooltip({ active, payload, label }: any) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-200/60">
      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-400">
        {label ?? ""}
      </p>
      {(payload ?? []).map((entry: any) => (
        <div key={entry.dataKey} className="flex items-center gap-2 text-sm">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-slate-600 capitalize">{entry.name ?? entry.dataKey}:</span>
          <span className="font-semibold text-slate-900">
            ${((entry.value ?? 0) / 1000).toFixed(1)}k
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Custom Tooltip for Pie Chart ─────────────────────────────────────────────

function PieTooltip({ active, payload }: any) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0];
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-200/60">
      <p className="text-sm font-semibold text-slate-900">{item?.name ?? ""}</p>
      <p className="text-sm text-slate-500">
        Share:{" "}
        <span className="font-bold text-indigo-600">{(item?.value ?? 0).toLocaleString()}%</span>
      </p>
    </div>
  );
}

// ─── Custom Pie Label ──────────────────────────────────────────────────────────

function renderCustomLabel({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
  name,
}: any) {
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  if ((percent ?? 0) < 0.06) return null;
  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={11}
      fontWeight={600}
    >
      {`${((percent ?? 0) * 100).toFixed(0)}%`}
    </text>
  );
}

// ─── Stat Tile ─────────────────────────────────────────────────────────────────

function StatTile({
  title,
  value,
  change,
  changeLabel,
  prefix,
  suffix,
}: {
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  prefix?: string;
  suffix?: string;
}) {
  const isPositive = change >= 0;
  const isChurn = title.toLowerCase().includes("churn");
  const good = isChurn ? !isPositive : isPositive;

  return (
    <motion.div
      variants={scaleIn}
      whileHover={{ y: -3, boxShadow: "0 12px 32px -8px rgba(99,102,241,0.15)" }}
      className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow"
    >
      <div className="mb-3 flex items-start justify-between">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">{title}</p>
        <span
          className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
            good
              ? "bg-emerald-50 text-emerald-600"
              : "bg-rose-50 text-rose-600"
          }`}
        >
          {good ? (
            <TrendingUp className="h-3 w-3" />
          ) : (
            <TrendingDown className="h-3 w-3" />
          )}
          {Math.abs(change)}%
        </span>
      </div>
      <p className="text-2xl font-bold tracking-tight text-slate-900">
        {prefix ?? ""}
        {value}
        {suffix ?? ""}
      </p>
      <p className="mt-1 text-xs text-slate-400">{changeLabel}</p>
      <div className="pointer-events-none absolute -right-4 -bottom-4 h-20 w-20 rounded-full bg-indigo-50/60" />
    </motion.div>
  );
}

// ─── Date Range Picker ─────────────────────────────────────────────────────────

function DateRangePicker({
  selected,
  onChange,
}: {
  selected: DateRange;
  onChange: (v: DateRange) => void;
}) {
  const [open, setOpen] = useState(false);
  const current = DATE_RANGE_OPTIONS.find((o) => o.value === selected);

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => setOpen((p) => !p)}
        className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm hover:border-indigo-300 hover:text-indigo-600 transition-all duration-200"
      >
        <Calendar className="h-4 w-4 text-indigo-400" />
        {current?.label ?? "Select Range"}
        <ChevronDown
          className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </motion.button>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: 6, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 6, scale: 0.97 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          className="absolute right-0 top-full z-30 mt-2 w-48 rounded-xl border border-slate-200 bg-white py-1.5 shadow-xl shadow-slate-200/60"
        >
          {DATE_RANGE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className={`flex w-full items-center justify-between px-4 py-2 text-sm transition-colors ${
                selected === opt.value
                  ? "bg-indigo-50 font-semibold text-indigo-600"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              {opt.label}
              {selected === opt.value && (
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
              )}
            </button>
          ))}
        </motion.div>
      )}
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState<DateRange>("6m");

  const selectedMonths = useMemo(
    () => DATE_RANGE_OPTIONS.find((o) => o.value === dateRange)?.months ?? 6,
    [dateRange]
  );

  const filteredRevenue: RevenueDataPoint[] = useMemo(
    () => (revenueData ?? []).slice(-selectedMonths),
    [selectedMonths]
  );

  const totalRevenue = useMemo(
    () => filteredRevenue.reduce((acc, d) => acc + (d.revenue ?? 0), 0),
    [filteredRevenue]
  );

  const totalExpenses = useMemo(
    () => filteredRevenue.reduce((acc, d) => acc + (d.expenses ?? 0), 0),
    [filteredRevenue]
  );

  const totalMrr = useMemo(
    () => filteredRevenue.reduce((acc, d) => acc + (d.mrr ?? 0), 0),
    [filteredRevenue]
  );

  const netProfit = totalRevenue - totalExpenses;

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
            <div className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-indigo-500">
              <Activity className="h-3.5 w-3.5" />
              Deep-Dive Analytics
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Analytics Overview
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">
              Explore revenue trends, traffic sources, and growth metrics across your selected period.
            </p>
          </motion.div>

          <motion.div variants={fadeIn}>
            <DateRangePicker selected={dateRange} onChange={setDateRange} />
          </motion.div>
        </motion.div>

        {/* ── Summary Stat Tiles ── */}
        <motion.section
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          <StatTile
            title="Total Revenue"
            value={(totalRevenue / 1000).toFixed(1) + "k"}
            change={12.4}
            changeLabel={`Over last ${selectedMonths} months`}
            prefix="$"
          />
          <StatTile
            title="Total MRR"
            value={(totalMrr / 1000).toFixed(1) + "k"}
            change={9.8}
            changeLabel={`Over last ${selectedMonths} months`}
            prefix="$"
          />
          <StatTile
            title="Total Expenses"
            value={(totalExpenses / 1000).toFixed(1) + "k"}
            change={5.2}
            changeLabel={`Over last ${selectedMonths} months`}
            prefix="$"
          />
          <StatTile
            title="Net Profit"
            value={(netProfit / 1000).toFixed(1) + "k"}
            change={14.1}
            changeLabel={`Over last ${selectedMonths} months`}
            prefix="$"
          />
        </motion.section>

        {/* ── Revenue vs Expenses Line Chart ── */}
        <motion.section
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Revenue vs Expenses vs MRR</h2>
              <p className="text-sm text-slate-500">
                Multi-series trend across the selected {selectedMonths}-month window
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-indigo-500" />
                Revenue
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-violet-500" />
                MRR
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-rose-400" />
                Expenses
              </span>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={filteredRevenue} margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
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
                width={52}
              />
              <Tooltip content={<RevenueTooltip />} />
              <Line
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="#6366f1"
                strokeWidth={2.5}
                dot={{ r: 4, fill: "#6366f1", strokeWidth: 0 }}
                activeDot={{ r: 6, fill: "#6366f1" }}
              />
              <Line
                type="monotone"
                dataKey="mrr"
                name="MRR"
                stroke="#8b5cf6"
                strokeWidth={2.5}
                strokeDasharray="5 3"
                dot={{ r: 4, fill: "#8b5cf6", strokeWidth: 0 }}
                activeDot={{ r: 6, fill: "#8b5cf6" }}
              />
              <Line
                type="monotone"
                dataKey="expenses"
                name="Expenses"
                stroke="#f87171"
                strokeWidth={2}
                dot={{ r: 3, fill: "#f87171", strokeWidth: 0 }}
                activeDot={{ r: 5, fill: "#f87171" }}
              />
            </LineChart>
          </ResponsiveContainer>

          {/* Period summary bar */}
          <div className="mt-5 grid grid-cols-3 divide-x divide-slate-100 rounded-xl bg-slate-50 px-2">
            {[
              { label: "Avg Monthly Revenue", value: `$${((totalRevenue / selectedMonths) / 1000).toFixed(1)}k` },
              { label: "Avg Monthly MRR", value: `$${((totalMrr / selectedMonths) / 1000).toFixed(1)}k` },
              { label: "Avg Monthly Expenses", value: `$${((totalExpenses / selectedMonths) / 1000).toFixed(1)}k` },
            ].map((item) => (
              <div key={item.label} className="px-4 py-3 text-center">
                <p className="text-xs text-slate-400">{item.label}</p>
                <p className="mt-0.5 text-base font-bold text-slate-900">{item.value}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* ── Traffic Sources + Insights Row ── */}
        <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-5">

          {/* Donut / Pie Chart */}
          <motion.section
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="mb-1 text-lg font-bold text-slate-900">Traffic Sources</h2>
            <p className="mb-5 text-sm text-slate-500">
              Breakdown of where your visitors originate this period
            </p>

            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={trafficSources ?? []}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={95}
                  paddingAngle={3}
                  dataKey="value"
                  labelLine={false}
                  label={renderCustomLabel}
                >
                  {(trafficSources ?? []).map((source: TrafficSource, index: number) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={source.color ?? "#6366f1"}
                      stroke="transparent"
                    />
                  ))}
                </Pie>
                <Tooltip content={<PieTooltip />} />
              </PieChart>
            </ResponsiveContainer>

            {/* Legend */}
            <div className="mt-4 space-y-2">
              {(trafficSources ?? []).map((source: TrafficSource) => (
                <div key={source.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-block h-2.5 w-2.5 flex-shrink-0 rounded-full"
                      style={{ backgroundColor: source.color ?? "#6366f1" }}
                    />
                    <span className="text-slate-600">{source.name ?? ""}</span>
                  </div>
                  <span className="font-semibold text-slate-900">
                    {(source.value ?? 0).toLocaleString()}%
                  </span>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Insights Panel */}
          <motion.section
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="lg:col-span-3 flex flex-col gap-4"
          >
            <motion.div variants={fadeInUp} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-1 text-lg font-bold text-slate-900">Period Insights</h2>
              <p className="mb-4 text-sm text-slate-500">
                Key takeaways from your {DATE_RANGE_OPTIONS.find((o) => o.value === dateRange)?.label ?? ""} data
              </p>
              <div className="space-y-3">
                {[
                  {
                    icon: TrendingUp,
                    color: "text-emerald-500 bg-emerald-50",
                    title: "Revenue growing steadily",
                    desc: `Total revenue reached $${(totalRevenue / 1000).toFixed(1)}k with a consistent upward trend across all months.`,
                  },
                  {
                    icon: Activity,
                    color: "text-indigo-500 bg-indigo-50",
                    title: "MRR expansion on track",
                    desc: `Monthly Recurring Revenue averaged $${((totalMrr / selectedMonths) / 1000).toFixed(1)}k, indicating healthy subscription retention.`,
                  },
                  {
                    icon: TrendingDown,
                    color: "text-rose-500 bg-rose-50",
                    title: "Expense growth to monitor",
                    desc: `Expenses totalled $${(totalExpenses / 1000).toFixed(1)}k. Keeping growth below revenue pace is key to margin expansion.`,
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3.5"
                  >
                    <span className={`mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg ${item.color}`}>
                      <item.icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{item.title}</p>
                      <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* KPI quick-ref */}
            <motion.div
              variants={fadeInUp}
              className="rounded-2xl border border-slate-200 bg-gradient-to-br from-indigo-600 to-violet-600 p-6 shadow-sm text-white"
            >
              <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-indigo-200">
                Quick Reference
              </p>
              <h3 className="mb-4 text-base font-bold">Current KPI Snapshot</h3>
              <div className="grid grid-cols-2 gap-3">
                {(kpiCards ?? []).map((card) => (
                  <div
                    key={card.title}
                    className="rounded-xl bg-white/10 px-3 py-2.5 backdrop-blur-sm"
                  >
                    <p className="text-xs text-indigo-200 truncate">{card.title}</p>
                    <p className="mt-0.5 text-lg font-bold">
                      {card.prefix ?? ""}{card.value ?? ""}{card.suffix ?? ""}
                    </p>
                    <p
                      className={`text-xs font-medium ${
                        (card.change ?? 0) >= 0 ? "text-emerald-300" : "text-rose-300"
                      }`}
                    >
                      {(card.change ?? 0) >= 0 ? "+" : ""}
                      {card.change ?? 0}% {card.changeLabel ?? ""}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.section>
        </div>

        {/* ── Monthly Breakdown Table ── */}
        <motion.section
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
        >
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Monthly Breakdown</h2>
              <p className="text-sm text-slate-500">
                Detailed revenue, MRR, expenses, and profit per month
              </p>
            </div>
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
              {selectedMonths} months
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50">
                  {["Month", "Revenue", "MRR", "Expenses", "Net Profit", "Margin"].map((col) => (
                    <th
                      key={col}
                      className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-widest text-slate-400"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredRevenue.map((row, i) => {
                  const profit = (row.revenue ?? 0) - (row.expenses ?? 0);
                  const margin = (row.revenue ?? 0) > 0
                    ? ((profit / (row.revenue ?? 1)) * 100).toFixed(1)
                    : "0.0";
                  return (
                    <motion.tr
                      key={row.month ?? i}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.04, duration: 0.3, ease: "easeOut" }}
                      className="hover:bg-slate-50/70 transition-colors"
                    >
                      <td className="px-6 py-3.5 font-semibold text-slate-800">{row.month ?? ""}</td>
                      <td className="px-6 py-3.5 text-slate-700">
                        ${((row.revenue ?? 0) / 1000).toFixed(1)}k
                      </td>
                      <td className="px-6 py-3.5 text-violet-600 font-medium">
                        ${((row.mrr ?? 0) / 1000).toFixed(1)}k
                      </td>
                      <td className="px-6 py-3.5 text-rose-500">
                        ${((row.expenses ?? 0) / 1000).toFixed(1)}k
                      </td>
                      <td className="px-6 py-3.5 font-semibold text-emerald-600">
                        ${(profit / 1000).toFixed(1)}k
                      </td>
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                              style={{ width: `${Math.min(Number(margin), 100)}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold text-slate-600">{margin}%</span>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-6 py-3">
            <p className="text-xs text-slate-400">
              Showing {filteredRevenue.length} of {(revenueData ?? []).length} months
            </p>
            <button className="flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">
              Export CSV <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.section>

      </div>
    </main>
  );
}