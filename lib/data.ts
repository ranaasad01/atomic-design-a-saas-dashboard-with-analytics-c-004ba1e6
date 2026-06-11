// ─── Navigation ────────────────────────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
  icon?: string;
}

export const navLinks: NavLink[] = [
  { label: "Overview", href: "/dashboard" },
  { label: "Analytics", href: "/dashboard/analytics" },
  { label: "Users", href: "/dashboard/users" },
  { label: "Revenue", href: "/dashboard/revenue" },
  { label: "Settings", href: "/dashboard/settings" },
];

export const sidebarLinks = [
  { label: "Overview", href: "/dashboard", icon: "Layout" },
  { label: "Analytics", href: "/dashboard/analytics", icon: "Activity" },
  { label: "Users", href: "/dashboard/users", icon: "User" },
  { label: "Revenue", href: "/dashboard/revenue", icon: "Star" },
  { label: "Settings", href: "/dashboard/settings", icon: "Settings" },
];

// ─── Types ─────────────────────────────────────────────────────────────────────

export interface KpiCard {
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  prefix?: string;
  suffix?: string;
}

export interface RevenueDataPoint {
  month: string;
  revenue: number;
  mrr: number;
  expenses: number;
}

export interface SignupDataPoint {
  week: string;
  signups: number;
  churned: number;
}

export interface TrafficSource {
  name: string;
  value: number;
  color: string;
}

export interface ActiveUsersDataPoint {
  date: string;
  active: number;
  new: number;
}

export interface Transaction {
  id: string;
  customer: string;
  email: string;
  plan: string;
  amount: number;
  status: "paid" | "pending" | "failed";
  date: string;
  avatar: string;
}

export interface UserRow {
  id: string;
  name: string;
  email: string;
  plan: "Starter" | "Pro" | "Enterprise";
  status: "active" | "inactive" | "trial";
  joined: string;
  mrr: number;
  avatar: string;
}

export interface RevenueBreakdown {
  plan: string;
  customers: number;
  mrr: number;
  growth: number;
  color: string;
}

// ─── KPI Cards ─────────────────────────────────────────────────────────────────

export const kpiCards: KpiCard[] = [
  {
    title: "Monthly Recurring Revenue",
    value: "84,320",
    change: 12.4,
    changeLabel: "vs last month",
    prefix: "$",
  },
  {
    title: "Total Active Users",
    value: "24,891",
    change: 8.1,
    changeLabel: "vs last month",
  },
  {
    title: "Churn Rate",
    value: "2.4",
    change: -0.6,
    changeLabel: "vs last month",
    suffix: "%",
  },
  {
    title: "Avg Revenue Per User",
    value: "3.39",
    change: 4.2,
    changeLabel: "vs last month",
    prefix: "$",
  },
];

// ─── Revenue / MRR Over Time ────────────────────────────────────────────────────

export const revenueData: RevenueDataPoint[] = [
  { month: "Jan", revenue: 52000, mrr: 48000, expenses: 21000 },
  { month: "Feb", revenue: 58000, mrr: 53000, expenses: 22500 },
  { month: "Mar", revenue: 61000, mrr: 56000, expenses: 23000 },
  { month: "Apr", revenue: 67000, mrr: 62000, expenses: 24000 },
  { month: "May", revenue: 71000, mrr: 66000, expenses: 25500 },
  { month: "Jun", revenue: 75000, mrr: 70000, expenses: 26000 },
  { month: "Jul", revenue: 79000, mrr: 74000, expenses: 27000 },
  { month: "Aug", revenue: 82000, mrr: 77000, expenses: 28000 },
  { month: "Sep", revenue: 80000, mrr: 75000, expenses: 27500 },
  { month: "Oct", revenue: 85000, mrr: 80000, expenses: 29000 },
  { month: "Nov", revenue: 88000, mrr: 83000, expenses: 30000 },
  { month: "Dec", revenue: 92000, mrr: 87000, expenses: 31000 },
];

// ─── User Signups Per Week ──────────────────────────────────────────────────────

export const signupData: SignupDataPoint[] = [
  { week: "W1 Jan", signups: 320, churned: 45 },
  { week: "W2 Jan", signups: 410, churned: 38 },
  { week: "W3 Jan", signups: 380, churned: 52 },
  { week: "W4 Jan", signups: 450, churned: 41 },
  { week: "W1 Feb", signups: 490, churned: 36 },
  { week: "W2 Feb", signups: 520, churned: 44 },
  { week: "W3 Feb", signups: 480, churned: 39 },
  { week: "W4 Feb", signups: 560, churned: 48 },
  { week: "W1 Mar", signups: 610, churned: 42 },
  { week: "W2 Mar", signups: 580, churned: 35 },
  { week: "W3 Mar", signups: 640, churned: 50 },
  { week: "W4 Mar", signups: 700, churned: 46 },
];

// ─── Traffic Sources ────────────────────────────────────────────────────────────

export const trafficSources: TrafficSource[] = [
  { name: "Organic Search", value: 38, color: "#6366f1" },
  { name: "Direct", value: 24, color: "#8b5cf6" },
  { name: "Referral", value: 18, color: "#a78bfa" },
  { name: "Social Media", value: 12, color: "#c4b5fd" },
  { name: "Email", value: 8, color: "#ddd6fe" },
];

// ─── Active Users Trend ─────────────────────────────────────────────────────────

export const activeUsersData: ActiveUsersDataPoint[] = [
  { date: "Jan 1", active: 18200, new: 320 },
  { date: "Jan 8", active: 18900, new: 410 },
  { date: "Jan 15", active: 19400, new: 380 },
  { date: "Jan 22", active: 20100, new: 450 },
  { date: "Feb 1", active: 20800, new: 490 },
  { date: "Feb 8", active: 21300, new: 520 },
  { date: "Feb 15", active: 21700, new: 480 },
  { date: "Feb 22", active: 22400, new: 560 },
  { date: "Mar 1", active: 22900, new: 610 },
  { date: "Mar 8", active: 23500, new: 580 },
  { date: "Mar 15", active: 24100, new: 640 },
  { date: "Mar 22", active: 24891, new: 700 },
];

// ─── Recent Transactions ────────────────────────────────────────────────────────

export const transactions: Transaction[] = [
  {
    id: "TXN-8821",
    customer: "Sophia Carter",
    email: "sophia@acmecorp.io",
    plan: "Enterprise",
    amount: 1299,
    status: "paid",
    date: "Mar 22, 2024",
    avatar: "/images/avatar-sophia-carter.jpg",
  },
  {
    id: "TXN-8820",
    customer: "Marcus Webb",
    email: "marcus@growthly.co",
    plan: "Pro",
    amount: 299,
    status: "paid",
    date: "Mar 22, 2024",
    avatar: "/images/avatar-marcus-webb.jpg",
  },
  {
    id: "TXN-8819",
    customer: "Priya Nair",
    email: "priya@launchpad.dev",
    plan: "Starter",
    amount: 49,
    status: "pending",
    date: "Mar 21, 2024",
    avatar: "/images/avatar-priya-nair.jpg",
  },
  {
    id: "TXN-8818",
    customer: "James Holloway",
    email: "james@nexustech.com",
    plan: "Enterprise",
    amount: 1299,
    status: "paid",
    date: "Mar 21, 2024",
    avatar: "/images/avatar-james-holloway.jpg",
  },
  {
    id: "TXN-8817",
    customer: "Aisha Okonkwo",
    email: "aisha@brightmind.ai",
    plan: "Pro",
    amount: 299,
    status: "failed",
    date: "Mar 20, 2024",
    avatar: "/images/avatar-aisha-okonkwo.jpg",
  },
  {
    id: "TXN-8816",
    customer: "Liam Fitzgerald",
    email: "liam@cloudshift.io",
    plan: "Pro",
    amount: 299,
    status: "paid",
    date: "Mar 20, 2024",
    avatar: "/images/avatar-liam-fitzgerald.jpg",
  },
  {
    id: "TXN-8815",
    customer: "Elena Vasquez",
    email: "elena@datastream.co",
    plan: "Starter",
    amount: 49,
    status: "paid",
    date: "Mar 19, 2024",
    avatar: "/images/avatar-elena-vasquez.jpg",
  },
  {
    id: "TXN-8814",
    customer: "Noah Kim",
    email: "noah@pixelcraft.studio",
    plan: "Enterprise",
    amount: 1299,
    status: "pending",
    date: "Mar 19, 2024",
    avatar: "/images/avatar-noah-kim.jpg",
  },
];

// ─── Users Table ────────────────────────────────────────────────────────────────

export const usersData: UserRow[] = [
  {
    id: "USR-001",
    name: "Sophia Carter",
    email: "sophia@acmecorp.io",
    plan: "Enterprise",
    status: "active",
    joined: "Jan 5, 2024",
    mrr: 1299,
    avatar: "/images/avatar-sophia-carter.jpg",
  },
  {
    id: "USR-002",
    name: "Marcus Webb",
    email: "marcus@growthly.co",
    plan: "Pro",
    status: "active",
    joined: "Jan 12, 2024",
    mrr: 299,
    avatar: "/images/avatar-marcus-webb.jpg",
  },
  {
    id: "USR-003",
    name: "Priya Nair",
    email: "priya@launchpad.dev",
    plan: "Starter",
    status: "trial",
    joined: "Feb 3, 2024",
    mrr: 49,
    avatar: "/images/avatar-priya-nair.jpg",
  },
  {
    id: "USR-004",
    name: "James Holloway",
    email: "james@nexustech.com",
    plan: "Enterprise",
    status: "active",
    joined: "Dec 18, 2023",
    mrr: 1299,
    avatar: "/images/avatar-james-holloway.jpg",
  },
  {
    id: "USR-005",
    name: "Aisha Okonkwo",
    email: "aisha@brightmind.ai",
    plan: "Pro",
    status: "inactive",
    joined: "Feb 20, 2024",
    mrr: 0,
    avatar: "/images/avatar-aisha-okonkwo.jpg",
  },
  {
    id: "USR-006",
    name: "Liam Fitzgerald",
    email: "liam@cloudshift.io",
    plan: "Pro",
    status: "active",
    joined: "Mar 1, 2024",
    mrr: 299,
    avatar: "/images/avatar-liam-fitzgerald.jpg",
  },
  {
    id: "USR-007",
    name: "Elena Vasquez",
    email: "elena@datastream.co",
    plan: "Starter",
    status: "active",
    joined: "Mar 8, 2024",
    mrr: 49,
    avatar: "/images/avatar-elena-vasquez.jpg",
  },
  {
    id: "USR-008",
    name: "Noah Kim",
    email: "noah@pixelcraft.studio",
    plan: "Enterprise",
    status: "trial",
    joined: "Mar 15, 2024",
    mrr: 0,
    avatar: "/images/avatar-noah-kim.jpg",
  },
  {
    id: "USR-009",
    name: "Fatima Al-Hassan",
    email: "fatima@scalehub.io",
    plan: "Pro",
    status: "active",
    joined: "Feb 14, 2024",
    mrr: 299,
    avatar: "/images/avatar-fatima-al-hassan.jpg",
  },
  {
    id: "USR-010",
    name: "Ethan Brooks",
    email: "ethan@devforge.co",
    plan: "Starter",
    status: "active",
    joined: "Jan 28, 2024",
    mrr: 49,
    avatar: "/images/avatar-ethan-brooks.jpg",
  },
];

// ─── Revenue Breakdown by Plan ──────────────────────────────────────────────────

export const revenueBreakdown: RevenueBreakdown[] = [
  { plan: "Enterprise", customers: 142, mrr: 184458, growth: 18.2, color: "#6366f1" },
  { plan: "Pro", customers: 891, mrr: 266409, growth: 11.4, color: "#8b5cf6" },
  { plan: "Starter", customers: 2340, mrr: 114660, growth: 6.8, color: "#a78bfa" },
];

// ─── Notifications ──────────────────────────────────────────────────────────────

export const notifications = [
  {
    id: 1,
    title: "New Enterprise signup",
    body: "Nexus Technologies just upgraded to Enterprise.",
    time: "2 min ago",
    read: false,
  },
  {
    id: 2,
    title: "Payment failed",
    body: "Aisha Okonkwo's payment of $299 failed.",
    time: "18 min ago",
    read: false,
  },
  {
    id: 3,
    title: "MRR milestone reached",
    body: "You've crossed $84k MRR — congrats! 🎉",
    time: "1 hr ago",
    read: true,
  },
  {
    id: 4,
    title: "Churn alert",
    body: "3 Pro users cancelled in the last 24 hours.",
    time: "3 hr ago",
    read: true,
  },
];