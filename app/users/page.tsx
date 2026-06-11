"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, Download, User, Mail, Calendar, Star, ChevronDown, ChevronRight, ArrowUp, ArrowDown, Eye, Settings, Activity, Check, X, AlertCircle } from 'lucide-react';
import {
  usersData,
  kpiCards,
  UserRow,
} from "@/lib/data";
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
} from "@/lib/motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

// ─── Plan distribution mock data ───────────────────────────────────────────────
const planDistribution = [
  { plan: "Starter", customers: 1240, color: "#6366f1" },
  { plan: "Pro", customers: 870, color: "#8b5cf6" },
  { plan: "Enterprise", customers: 310, color: "#06b6d4" },
];

const mrrByPlan = [
  { plan: "Starter", mrr: 12400 },
  { plan: "Pro", mrr: 34800 },
  { plan: "Enterprise", mrr: 37200 },
];

const userStats = [
  { label: "Total Users", value: "24,891", change: 8.1, icon: User, color: "indigo" },
  { label: "Active Now", value: "3,412", change: 12.4, icon: Activity, color: "violet" },
  { label: "Trial Users", value: "1,087", change: -2.3, icon: Star, color: "cyan" },
  { label: "Churned (30d)", value: "198", change: -5.6, icon: AlertCircle, color: "rose" },
];

const colorMap: Record<string, string> = {
  indigo: "from-indigo-500 to-indigo-600",
  violet: "from-violet-500 to-violet-600",
  cyan: "from-cyan-500 to-cyan-600",
  rose: "from-rose-500 to-rose-600",
};

const bgMap: Record<string, string> = {
  indigo: "bg-indigo-50 text-indigo-600",
  violet: "bg-violet-50 text-violet-600",
  cyan: "bg-cyan-50 text-cyan-600",
  rose: "bg-rose-50 text-rose-600",
};

const planBadge: Record<string, string> = {
  Starter: "bg-indigo-50 text-indigo-700 border border-indigo-200",
  Pro: "bg-violet-50 text-violet-700 border border-violet-200",
  Enterprise: "bg-cyan-50 text-cyan-700 border border-cyan-200",
};

const statusBadge: Record<string, string> = {
  active: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  inactive: "bg-slate-100 text-slate-500 border border-slate-200",
  trial: "bg-amber-50 text-amber-700 border border-amber-200",
};

const statusIcon: Record<string, JSX.Element> = {
  active: <Check className="h-3 w-3" />,
  inactive: <X className="h-3 w-3" />,
  trial: <Star className="h-3 w-3" />,
};

type SortKey = "name" | "plan" | "status" | "joined" | "mrr";
type SortDir = "asc" | "desc";

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [planFilter, setPlanFilter] = useState<string>("All");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [sortKey, setSortKey] = useState<SortKey>("mrr");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [page, setPage] = useState(1);
  const perPage = 8;

  const rows: UserRow[] = usersData ?? [];

  const filtered = rows
    .filter((u) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        (u.name ?? "").toLowerCase().includes(q) ||
        (u.email ?? "").toLowerCase().includes(q);
      const matchPlan = planFilter === "All" || u.plan === planFilter;
      const matchStatus = statusFilter === "All" || u.status === statusFilter;
      return matchSearch && matchPlan && matchStatus;
    })
    .sort((a, b) => {
      let av: string | number = a[sortKey] ?? "";
      let bv: string | number = b[sortKey] ?? "";
      if (sortKey === "mrr") {
        av = Number(av);
        bv = Number(bv);
      } else {
        av = String(av).toLowerCase();
        bv = String(bv).toLowerCase();
      }
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  }

  function SortIcon({ k }: { k: SortKey }) {
    if (sortKey !== k) return <ArrowDown className="h-3.5 w-3.5 text-slate-300" />;
    return sortDir === "asc" ? (
      <ArrowUp className="h-3.5 w-3.5 text-indigo-500" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5 text-indigo-500" />
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      {/* ── Page Header ─────────────────────────────────────────────────────── */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-8"
      >
        <div className="mx-auto max-w-screen-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
                <Link href="/dashboard" className="hover:text-indigo-600 transition-colors">
                  Dashboard
                </Link>
                <ChevronRight className="h-3.5 w-3.5" />
                <span className="text-slate-800 font-medium">Users</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                User Management
              </h1>
              <p className="mt-1 text-slate-500 text-sm">
                Monitor, filter, and manage all your customers across every plan tier.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-600 text-sm font-medium hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm"
              >
                <Download className="h-4 w-4" />
                Export CSV
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-violet-600 text-white text-sm font-medium shadow-md shadow-indigo-200 hover:shadow-lg hover:shadow-indigo-300 transition-all"
              >
                <User className="h-4 w-4" />
                Invite User
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* ── KPI Stats Row ────────────────────────────────────────────────── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {userStats.map((stat) => {
            const Icon = stat.icon;
            const isPositive = stat.change >= 0;
            return (
              <motion.div
                key={stat.label}
                variants={scaleIn}
                whileHover={{ y: -3, boxShadow: "0 12px 32px -8px rgba(99,102,241,0.15)" }}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${bgMap[stat.color]}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className={`flex items-center gap-0.5 text-xs font-semibold px-2 py-0.5 rounded-full ${
                      isPositive
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-rose-50 text-rose-600"
                    }`}
                  >
                    {isPositive ? (
                      <ArrowUp className="h-3 w-3" />
                    ) : (
                      <ArrowDown className="h-3 w-3" />
                    )}
                    {Math.abs(stat.change)}%
                  </span>
                </div>
                <p className="text-2xl font-bold text-slate-900 tracking-tight">
                  {stat.value}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── Charts Row ───────────────────────────────────────────────────── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {/* MRR by Plan Bar Chart */}
          <motion.div
            variants={fadeInUp}
            className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
          >
            <div className="mb-5">
              <h2 className="text-base font-semibold text-slate-900">MRR by Plan</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Monthly recurring revenue contribution per subscription tier
              </p>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={mrrByPlan} barSize={48}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis
                  dataKey="plan"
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
                <Tooltip
                  formatter={(v: number) => [`$${v.toLocaleString()}`, "MRR"]}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #e2e8f0",
                    boxShadow: "0 4px 24px -4px rgba(0,0,0,0.1)",
                    fontSize: "13px",
                  }}
                />
                <Bar dataKey="mrr" radius={[8, 8, 0, 0]}>
                  {mrrByPlan.map((entry, i) => (
                    <Cell
                      key={entry.plan}
                      fill={["#6366f1", "#8b5cf6", "#06b6d4"][i % 3]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Plan Distribution Pie */}
          <motion.div
            variants={fadeInUp}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
          >
            <div className="mb-5">
              <h2 className="text-base font-semibold text-slate-900">Plan Distribution</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Customer count across all tiers
              </p>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie
                  data={planDistribution}
                  dataKey="customers"
                  nameKey="plan"
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={3}
                >
                  {planDistribution.map((entry) => (
                    <Cell key={entry.plan} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(v: number) => [v.toLocaleString(), "Customers"]}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #e2e8f0",
                    fontSize: "13px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-3 space-y-2">
              {planDistribution.map((p) => (
                <div key={p.plan} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: p.color }}
                    />
                    <span className="text-slate-600">{p.plan}</span>
                  </div>
                  <span className="font-semibold text-slate-800">
                    {p.customers.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* ── Users Table ──────────────────────────────────────────────────── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
        >
          {/* Table Header / Filters */}
          <div className="px-6 py-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-1">
              <h2 className="text-base font-semibold text-slate-900">All Users</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {filtered.length} user{filtered.length !== 1 ? "s" : ""} found
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search users…"
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                  className="pl-9 pr-4 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 w-48 transition-all"
                />
              </div>
              {/* Plan Filter */}
              <div className="relative">
                <select
                  value={planFilter}
                  onChange={(e) => { setPlanFilter(e.target.value); setPage(1); }}
                  className="appearance-none pl-3 pr-8 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 cursor-pointer"
                >
                  {["All", "Starter", "Pro", "Enterprise"].map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
              </div>
              {/* Status Filter */}
              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
                  className="appearance-none pl-3 pr-8 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 cursor-pointer"
                >
                  {["All", "active", "inactive", "trial"].map((s) => (
                    <option key={s} value={s}>
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  {(
                    [
                      { label: "User", key: "name" },
                      { label: "Plan", key: "plan" },
                      { label: "Status", key: "status" },
                      { label: "Joined", key: "joined" },
                      { label: "MRR", key: "mrr" },
                    ] as { label: string; key: SortKey }[]
                  ).map(({ label, key }) => (
                    <th
                      key={key}
                      onClick={() => toggleSort(key)}
                      className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer hover:text-indigo-600 transition-colors select-none"
                    >
                      <div className="flex items-center gap-1.5">
                        {label}
                        <SortIcon k={key} />
                      </div>
                    </th>
                  ))}
                  <th className="px-6 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence mode="wait">
                  {paginated.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-16 text-center text-slate-400 text-sm">
                        No users match your filters.
                      </td>
                    </tr>
                  ) : (
                    paginated.map((user, idx) => (
                      <motion.tr
                        key={user.id ?? idx}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22, delay: idx * 0.04 }}
                        className="border-b border-slate-50 hover:bg-indigo-50/40 transition-colors group"
                      >
                        {/* User */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="relative flex-shrink-0">
                              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold shadow-sm">
                                {(user.name ?? "?").split(" ").map((n: string) => n[0]).join("").slice(0, 2).toUpperCase()}
                              </div>
                              {user.status === "active" && (
                                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 border-2 border-white" />
                              )}
                            </div>
                            <div>
                              <p className="font-medium text-slate-900 leading-tight">
                                {user.name ?? "—"}
                              </p>
                              <p className="text-xs text-slate-400 mt-0.5">
                                {user.email ?? "—"}
                              </p>
                            </div>
                          </div>
                        </td>
                        {/* Plan */}
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              planBadge[user.plan] ?? "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {user.plan ?? "—"}
                          </span>
                        </td>
                        {/* Status */}
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              statusBadge[user.status] ?? "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {statusIcon[user.status] ?? null}
                            {(user.status ?? "—").charAt(0).toUpperCase() +
                              (user.status ?? "").slice(1)}
                          </span>
                        </td>
                        {/* Joined */}
                        <td className="px-6 py-4 text-slate-500 text-xs">
                          {user.joined ?? "—"}
                        </td>
                        {/* MRR */}
                        <td className="px-6 py-4">
                          <span className="font-semibold text-slate-800">
                            ${Number(user.mrr ?? 0).toLocaleString()}
                          </span>
                        </td>
                        {/* Actions */}
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                              aria-label="View user"
                            >
                              <Eye className="h-4 w-4" />
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-violet-600 hover:bg-violet-50 transition-colors"
                              aria-label="Edit user"
                            >
                              <Settings className="h-4 w-4" />
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                              aria-label="Email user"
                            >
                              <Mail className="h-4 w-4" />
                            </motion.button>
                          </div>
                        </td>
                      </motion.tr>
                    ))
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-xs text-slate-500">
              Showing{" "}
              <span className="font-medium text-slate-700">
                {Math.min((page - 1) * perPage + 1, filtered.length)}–
                {Math.min(page * perPage, filtered.length)}
              </span>{" "}
              of <span className="font-medium text-slate-700">{filtered.length}</span> users
            </p>
            <div className="flex items-center gap-1">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                Previous
              </motion.button>
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                .map((p, idx, arr) => (
                  <>
                    {idx > 0 && arr[idx - 1] !== p - 1 && (
                      <span key={`ellipsis-${p}`} className="px-1 text-slate-400 text-xs">…</span>
                    )}
                    <motion.button
                      key={p}
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setPage(p)}
                      className={`h-7 w-7 text-xs rounded-lg font-medium transition-all ${
                        page === p
                          ? "bg-indigo-600 text-white shadow-sm"
                          : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {p}
                    </motion.button>
                  </>
                ))}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                Next
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* ── Insights Strip ───────────────────────────────────────────────── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {[
            {
              title: "Highest-Value Segment",
              body: "Enterprise customers represent only 13% of your user base but contribute 44% of total MRR — prioritize retention and expansion for this cohort.",
              icon: Star,
              accent: "indigo",
            },
            {
              title: "Trial Conversion Opportunity",
              body: "1,087 users are currently on a free trial. Targeted in-app nudges during days 7–10 have historically doubled conversion rates for SaaS products.",
              icon: Activity,
              accent: "violet",
            },
            {
              title: "Churn Risk Alert",
              body: "198 users churned in the last 30 days — a 5.6% improvement vs. prior period. Continue monitoring inactive accounts with no logins in 14+ days.",
              icon: AlertCircle,
              accent: "cyan",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                variants={fadeInUp}
                whileHover={{ y: -3, boxShadow: "0 12px 32px -8px rgba(99,102,241,0.12)" }}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 transition-all"
              >
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl mb-4 ${bgMap[card.accent]}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-semibold text-slate-900 mb-2">{card.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{card.body}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </main>
  );
}