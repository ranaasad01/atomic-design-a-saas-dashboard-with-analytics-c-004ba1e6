"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles, Activity, User, Star, Check, ChevronRight, ArrowUp, ArrowDown, Layout, Bell, Settings, Shield, Zap, Globe, BarChart2 } from 'lucide-react';
import {
  kpiCards,
  revenueData,
  trafficSources,
  transactions,
} from "@/lib/data";
import { fadeInUp, fadeIn, staggerContainer, scaleIn, slideInLeft, slideInRight } from "@/lib/motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(" ");
}

// ─── Static data ──────────────────────────────────────────────────────────────

const features = [
  {
    icon: Activity,
    title: "Real-Time Analytics",
    description:
      "Monitor every metric as it happens. Live dashboards update in milliseconds so your team always acts on fresh data.",
    color: "from-indigo-500 to-violet-600",
    shadow: "shadow-indigo-200",
  },
  {
    icon: User,
    title: "User Intelligence",
    description:
      "Understand who your users are, how they behave, and when they're at risk of churning — before it's too late.",
    color: "from-sky-500 to-cyan-500",
    shadow: "shadow-sky-200",
  },
  {
    icon: Star,
    title: "Revenue Forecasting",
    description:
      "AI-powered MRR projections and cohort analysis give you a clear picture of where your revenue is heading.",
    color: "from-amber-400 to-orange-500",
    shadow: "shadow-amber-200",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "SOC 2 Type II certified. Role-based access, audit logs, and SSO keep your data safe at every layer.",
    color: "from-emerald-500 to-teal-500",
    shadow: "shadow-emerald-200",
  },
  {
    icon: Zap,
    title: "Instant Alerts",
    description:
      "Set thresholds on any metric and get notified via Slack, email, or webhook the moment something needs attention.",
    color: "from-pink-500 to-rose-500",
    shadow: "shadow-pink-200",
  },
  {
    icon: Globe,
    title: "Global Infrastructure",
    description:
      "Data ingestion across 12 regions with 99.99% uptime SLA. Your analytics never go dark, no matter the load.",
    color: "from-violet-500 to-purple-600",
    shadow: "shadow-violet-200",
  },
];

const testimonials = [
  {
    quote:
      "Pulse replaced four separate tools overnight. Our team finally has a single source of truth for every metric that matters.",
    name: "Sarah Chen",
    role: "Head of Growth, Luma AI",
    avatar: "/images/sarah-chen-head-of-growth.jpg",
    stars: 5,
  },
  {
    quote:
      "The revenue forecasting alone paid for itself in the first month. We caught a churn spike early and saved $40k MRR.",
    name: "Marcus Webb",
    role: "CEO, Stackform",
    avatar: "/images/marcus-webb-ceo-stackform.jpg",
    stars: 5,
  },
  {
    quote:
      "Onboarding took 20 minutes. The dashboards are beautiful and the data is always accurate. Highly recommend.",
    name: "Priya Nair",
    role: "Product Lead, Orbit",
    avatar: "/images/priya-nair-product-lead.jpg",
    stars: 5,
  },
];

const plans = [
  {
    name: "Starter",
    price: 49,
    description: "Perfect for early-stage startups tracking core metrics.",
    features: [
      "Up to 10,000 tracked users",
      "5 dashboards",
      "7-day data retention",
      "Email alerts",
      "CSV exports",
    ],
    cta: "Start free trial",
    highlight: false,
    color: "border-slate-200",
  },
  {
    name: "Pro",
    price: 149,
    description: "For growing teams that need deeper insights and automation.",
    features: [
      "Up to 100,000 tracked users",
      "Unlimited dashboards",
      "90-day data retention",
      "Slack & webhook alerts",
      "Revenue forecasting",
      "Cohort analysis",
    ],
    cta: "Start free trial",
    highlight: true,
    color: "border-indigo-500",
  },
  {
    name: "Enterprise",
    price: 499,
    description: "Custom scale, SSO, and dedicated support for large teams.",
    features: [
      "Unlimited tracked users",
      "Unlimited dashboards",
      "Unlimited data retention",
      "Priority support & SLA",
      "SSO & audit logs",
      "Custom integrations",
      "Dedicated CSM",
    ],
    cta: "Contact sales",
    highlight: false,
    color: "border-slate-200",
  },
];

const stats = [
  { value: "12,400+", label: "SaaS companies" },
  { value: "$2.1B", label: "Revenue tracked" },
  { value: "99.99%", label: "Uptime SLA" },
  { value: "4 min", label: "Avg. setup time" },
];

// ─── Sub-components (inline) ──────────────────────────────────────────────────

function KpiStrip() {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="grid grid-cols-2 gap-4 sm:grid-cols-4"
    >
      {(kpiCards ?? []).map((card, i) => {
        const isPositive = card.change >= 0;
        const isChurn = card.title.toLowerCase().includes("churn");
        const good = isChurn ? !isPositive : isPositive;
        return (
          <motion.div
            key={card.title}
            variants={scaleIn}
            whileHover={shouldReduce ? {} : { y: -4, scale: 1.02 }}
            className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            <p className="text-xs font-medium uppercase tracking-widest text-slate-400 mb-1">
              {card.title}
            </p>
            <p className="text-2xl font-bold text-slate-900 tracking-tight">
              {card.prefix ?? ""}{card.value ?? "—"}{card.suffix ?? ""}
            </p>
            <div
              className={cn(
                "mt-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold",
                good
                  ? "bg-emerald-50 text-emerald-600"
                  : "bg-rose-50 text-rose-600"
              )}
            >
              {isPositive ? (
                <ArrowUp className="h-3 w-3" />
              ) : (
                <ArrowDown className="h-3 w-3" />
              )}
              {Math.abs(card.change ?? 0)}% {card.changeLabel ?? ""}
            </div>
            <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-indigo-50 opacity-60" />
          </motion.div>
        );
      })}
    </motion.div>
  );
}

function MiniRevenueChart() {
  const slice = (revenueData ?? []).slice(-6);
  return (
    <ResponsiveContainer width="100%" height={180}>
      <AreaChart data={slice} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.25} />
            <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2} />
            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
        <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
        <Tooltip
          contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 12 }}
          formatter={(v: number) => [`$${(v ?? 0).toLocaleString()}`, ""]}
        />
        <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} fill="url(#revGrad)" name="Revenue" />
        <Area type="monotone" dataKey="mrr" stroke="#8b5cf6" strokeWidth={2} fill="url(#mrrGrad)" name="MRR" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

function MiniPieChart() {
  const data = (trafficSources ?? []).slice(0, 5);
  return (
    <div className="flex flex-col gap-3">
      <ResponsiveContainer width="100%" height={160}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={48}
            outerRadius={72}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color ?? "#6366f1"} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 12 }}
            formatter={(v: number) => [`${(v ?? 0)}%`, ""]}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="grid grid-cols-2 gap-1.5">
        {data.map((src) => (
          <div key={src.name} className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: src.color ?? "#6366f1" }} />
            <span className="text-xs text-slate-500 truncate">{src.name ?? "—"}</span>
            <span className="ml-auto text-xs font-semibold text-slate-700">{src.value ?? 0}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RecentTransactions() {
  const rows = (transactions ?? []).slice(0, 4);
  return (
    <div className="divide-y divide-slate-100">
      {rows.map((tx) => {
        const statusColor =
          tx.status === "paid"
            ? "bg-emerald-50 text-emerald-600"
            : tx.status === "pending"
            ? "bg-amber-50 text-amber-600"
            : "bg-rose-50 text-rose-600";
        const initials = (tx.customer ?? "?")
          .split(" ")
          .map((w: string) => w[0] ?? "")
          .join("")
          .slice(0, 2)
          .toUpperCase();
        return (
          <div key={tx.id} className="flex items-center gap-3 py-3">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-slate-800">{tx.customer ?? "—"}</p>
              <p className="truncate text-xs text-slate-400">{tx.plan ?? "—"}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-slate-900">${(tx.amount ?? 0).toLocaleString()}</p>
              <span className={cn("inline-block rounded-full px-2 py-0.5 text-xs font-medium capitalize", statusColor)}>
                {tx.status ?? "—"}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const shouldReduce = useReducedMotion();
  const [activePlan, setActivePlan] = useState("Pro");

  return (
    <main className="overflow-x-hidden bg-slate-50">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-white">
        {/* Background decoration */}
        <div className="pointer-events-none absolute inset-0 -z-0">
          <div className="absolute -top-32 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-br from-indigo-100 via-violet-50 to-transparent opacity-70 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-gradient-to-tl from-sky-100 to-transparent opacity-50 blur-2xl" />
        </div>

        <div className="relative mx-auto max-w-screen-xl px-4 pb-20 pt-20 sm:px-6 lg:px-8 lg:pt-28">
          <div className="flex flex-col items-center text-center">
            {/* Badge */}
            <motion.div
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Now with AI-powered forecasting
              <ChevronRight className="h-3.5 w-3.5 opacity-60" />
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
            >
              The analytics dashboard your{" "}
              <span className="bg-gradient-to-r from-indigo-500 to-violet-600 bg-clip-text text-transparent">
                SaaS deserves
              </span>
            </motion.h1>

            {/* Sub */}
            <motion.p
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.1 }}
              className="mt-5 max-w-xl text-lg text-slate-500 leading-relaxed"
            >
              Pulse unifies your revenue, user, and product data into one beautiful, real-time dashboard — so every decision is backed by the right numbers.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.2 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              <Link href="/dashboard">
                <motion.span
                  whileHover={shouldReduce ? {} : { scale: 1.04 }}
                  whileTap={shouldReduce ? {} : { scale: 0.97 }}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition-shadow duration-300 cursor-pointer"
                >
                  Open Dashboard
                  <ArrowRight className="h-4 w-4" />
                </motion.span>
              </Link>
              <Link href="/dashboard/analytics">
                <motion.span
                  whileHover={shouldReduce ? {} : { scale: 1.04 }}
                  whileTap={shouldReduce ? {} : { scale: 0.97 }}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:border-indigo-300 hover:text-indigo-600 transition-colors duration-200 cursor-pointer"
                >
                  View Analytics
                </motion.span>
              </Link>
            </motion.div>

            {/* Social proof micro */}
            <motion.p
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.35 }}
              className="mt-6 text-xs text-slate-400"
            >
              Trusted by <span className="font-semibold text-slate-600">12,400+</span> SaaS teams · No credit card required
            </motion.p>
          </div>

          {/* Hero dashboard preview */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-14 rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-200/80 overflow-hidden"
          >
            {/* Fake browser chrome */}
            <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-rose-400" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
              <div className="ml-3 flex-1 rounded-md bg-slate-200/60 px-3 py-1 text-xs text-slate-400">
                app.pulse.io/dashboard
              </div>
            </div>
            {/* Mini dashboard inside */}
            <div className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Overview</p>
                  <p className="text-lg font-bold text-slate-900">December 2024</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-lg bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600">Last 6 months</span>
                </div>
              </div>
              <KpiStrip />
              <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
                <div className="lg:col-span-2 rounded-xl border border-slate-100 bg-slate-50 p-4">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-400">Revenue & MRR</p>
                  <MiniRevenueChart />
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-400">Traffic Sources</p>
                  <MiniPieChart />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-screen-xl px-4 py-10 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="grid grid-cols-2 gap-8 sm:grid-cols-4"
          >
            {stats.map((s) => (
              <motion.div key={s.label} variants={fadeInUp} className="text-center">
                <p className="text-3xl font-extrabold tracking-tight text-slate-900">{s.value}</p>
                <p className="mt-1 text-sm text-slate-500">{s.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-24">
        <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="mb-14 text-center"
          >
            <span className="mb-3 inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-indigo-600">
              Features
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Everything you need to grow faster
            </h2>
            <p className="mt-4 max-w-xl mx-auto text-slate-500 text-lg">
              From real-time event tracking to AI-powered forecasts, Pulse gives your team the full picture — without the complexity.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  variants={scaleIn}
                  whileHover={shouldReduce ? {} : { y: -6, scale: 1.02 }}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition-all duration-300"
                >
                  <div
                    className={cn(
                      "mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br shadow-md",
                      f.color,
                      f.shadow
                    )}
                  >
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="mb-2 text-base font-bold text-slate-900">{f.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{f.description}</p>
                  <div className="absolute -bottom-6 -right-6 h-20 w-20 rounded-full bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300 from-indigo-400 to-violet-500" />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── Live data preview ── */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            {/* Left copy */}
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
            >
              <span className="mb-3 inline-block rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-violet-600">
                Live Data
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Your revenue story, told in real time
              </h2>
              <p className="mt-4 text-slate-500 text-lg leading-relaxed">
                Watch MRR, churn, and ARPU update live as your customers upgrade, downgrade, or cancel. No more waiting for end-of-month reports.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Automatic Stripe & Paddle sync",
                  "Cohort-level retention curves",
                  "Plan-by-plan revenue breakdown",
                  "Exportable to CSV or BI tools",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-slate-700">
                    <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-indigo-100">
                      <Check className="h-3 w-3 text-indigo-600" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/dashboard/revenue">
                <motion.span
                  whileHover={shouldReduce ? {} : { scale: 1.04 }}
                  whileTap={shouldReduce ? {} : { scale: 0.97 }}
                  className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 cursor-pointer"
                >
                  Explore Revenue
                  <ArrowRight className="h-4 w-4" />
                </motion.span>
              </Link>
            </motion.div>

            {/* Right: chart card */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-100"
            >
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Revenue & MRR</p>
                  <p className="text-xl font-bold text-slate-900">$92,000 <span className="text-sm font-normal text-emerald-500">↑ 12.4%</span></p>
                </div>
                <BarChart2 className="h-5 w-5 text-slate-300" />
              </div>
              <MiniRevenueChart />
              <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />Revenue</span>
                <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-violet-500" />MRR</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Recent transactions ── */}
      <section className="py-24 bg-slate-50">
        <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-start">
            {/* Transactions card */}
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-100"
            >
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-bold text-slate-900">Recent Transactions</p>
                <Link href="/dashboard/revenue">
                  <span className="text-xs font-medium text-indigo-500 hover:text-indigo-700 transition-colors cursor-pointer">
                    View all →
                  </span>
                </Link>
              </div>
              <RecentTransactions />
            </motion.div>

            {/* Right copy */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
            >
              <span className="mb-3 inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-600">
                Transactions
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Every payment, perfectly organized
              </h2>
              <p className="mt-4 text-slate-500 text-lg leading-relaxed">
                See every charge, refund, and subscription change the moment it happens. Filter by plan, status, or customer — and drill into any transaction in one click.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Real-time payment feed",
                  "Filter by plan, status, or date",
                  "Instant refund & dispute tracking",
                  "Customer lifetime value at a glance",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-slate-700">
                    <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-emerald-100">
                      <Check className="h-3 w-3 text-emerald-600" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="mb-14 text-center"
          >
            <span className="mb-3 inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-600">
              Social Proof
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Loved by SaaS teams worldwide
            </h2>
            <p className="mt-4 max-w-xl mx-auto text-slate-500 text-lg">
              From seed-stage startups to Series B companies, Pulse is the analytics layer teams trust to make faster, smarter decisions.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-3"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.name}
                variants={scaleIn}
                whileHover={shouldReduce ? {} : { y: -5 }}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="mb-4 flex gap-0.5">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed mb-5">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="h-9 w-9 rounded-full object-cover bg-indigo-100"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="mb-14 text-center"
          >
            <span className="mb-3 inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-indigo-600">
              Pricing
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Simple, transparent pricing
            </h2>
            <p className="mt-4 max-w-xl mx-auto text-slate-500 text-lg">
              Start free for 14 days. No credit card required. Upgrade or cancel anytime.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-3"
          >
            {plans.map((plan) => (
              <motion.div
                key={plan.name}
                variants={scaleIn}
                whileHover={shouldReduce ? {} : { y: -6 }}
                onClick={() => setActivePlan(plan.name)}
                className={cn(
                  "relative cursor-pointer rounded-2xl border-2 bg-white p-7 shadow-sm transition-all duration-300",
                  plan.highlight
                    ? "border-indigo-500 shadow-lg shadow-indigo-100"
                    : "border-slate-200 hover:border-indigo-200"
                )}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 px-3 py-1 text-xs font-bold text-white shadow-md">
                      Most Popular
                    </span>
                  </div>
                )}
                <p className="text-sm font-bold uppercase tracking-widest text-slate-400">{plan.name}</p>
                <div className="mt-2 flex items-end gap-1">
                  <span className="text-4xl font-extrabold text-slate-900">${plan.price}</span>
                  <span className="mb-1 text-sm text-slate-400">/mo</span>
                </div>
                <p className="mt-2 text-sm text-slate-500">{plan.description}</p>
                <ul className="mt-5 space-y-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-700">
                      <Check className={cn("h-4 w-4 flex-shrink-0", plan.highlight ? "text-indigo-500" : "text-emerald-500")} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/dashboard">
                  <motion.span
                    whileHover={shouldReduce ? {} : { scale: 1.03 }}
                    whileTap={shouldReduce ? {} : { scale: 0.97 }}
                    className={cn(
                      "mt-7 block w-full rounded-xl py-2.5 text-center text-sm font-semibold transition-all duration-200 cursor-pointer",
                      plan.highlight
                        ? "bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-200 hover:shadow-indigo-300"
                        : "border border-slate-200 text-slate-700 hover:border-indigo-300 hover:text-indigo-600"
                    )}
                  >
                    {plan.cta}
                  </motion.span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 px-8 py-16 text-center shadow-2xl shadow-indigo-200"
          >
            {/* Decorative blobs */}
            <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

            <motion.div variants={fadeInUp} className="relative">
              <Sparkles className="mx-auto mb-4 h-8 w-8 text-indigo-200" />
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                Start making data-driven decisions today
              </h2>
              <p className="mt-4 max-w-xl mx-auto text-indigo-200 text-lg">
                Join 12,400+ SaaS teams using Pulse to track, understand, and grow their business. Free for 14 days — no credit card needed.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link href="/dashboard">
                  <motion.span
                    whileHover={shouldReduce ? {} : { scale: 1.05 }}
                    whileTap={shouldReduce ? {} : { scale: 0.97 }}
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3 text-sm font-bold text-indigo-600 shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                  >
                    Get started free
                    <ArrowRight className="h-4 w-4" />
                  </motion.span>
                </Link>
                <Link href="/dashboard/analytics">
                  <motion.span
                    whileHover={shouldReduce ? {} : { scale: 1.05 }}
                    whileTap={shouldReduce ? {} : { scale: 0.97 }}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors duration-200 cursor-pointer"
                  >
                    See live demo
                  </motion.span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}