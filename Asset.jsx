import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Building2, Boxes, ArrowLeftRight, CalendarClock,
  Wrench, ClipboardList, FileBarChart2, Bell, Settings, Search,
  ChevronDown, Plus, Check, X, MoreHorizontal, LogOut, User,
  Filter, LayoutGrid, List as ListIcon, MapPin, Clock, ChevronRight,
  ArrowUpRight, ArrowDownRight, TrendingUp, AlertCircle, CheckCircle2,
  XCircle, Circle, Download, FileText, Users, Package, Activity,
  ShieldCheck, Trash2, Pencil, CalendarDays, Video, Speaker, Car,
  Sofa, Laptop, Zap, ChevronLeft, Menu
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend
} from "recharts";

/* ---------------------------------------------------------------------- */
/*  DESIGN TOKENS                                                          */
/*  Primary: blue-600 (#2563EB)  Surfaces: white on slate-50               */
/*  Radius: rounded-2xl (16px)   Shadows: soft, shadow-sm/shadow-md        */
/* ---------------------------------------------------------------------- */

const CATEGORIES = ["Electronics", "Furniture", "Vehicles", "IT Equipment", "Meeting Rooms", "AV Equipment"];
const DEPARTMENTS = ["Engineering", "Facilities", "Field Ops", "HR", "Sales", "Finance"];

const CATEGORY_ICON = {
  "Electronics": Zap,
  "Furniture": Sofa,
  "Vehicles": Car,
  "IT Equipment": Laptop,
  "Meeting Rooms": Video,
  "AV Equipment": Speaker,
};

const CHART_COLORS = ["#2563EB", "#7C3AED", "#0EA5E9", "#F59E0B", "#10B981", "#F43F5E"];

/* ---------------------------------------------------------------------- */
/*  MOCK DATA                                                              */
/* ---------------------------------------------------------------------- */

const initialAssets = [
  { id: "AST-1042", name: "Dell Latitude 7440", category: "IT Equipment", department: "Engineering", status: "Allocated", condition: "Excellent", location: "Floor 3 - Eng Wing", assignedTo: "Ravi Shah", value: 92000 },
  { id: "AST-1043", name: "MacBook Pro 16\"", category: "IT Equipment", department: "Sales", status: "Available", condition: "Excellent", location: "IT Storage - B1", assignedTo: null, value: 210000 },
  { id: "AST-1044", name: "Herman Miller Aeron", category: "Furniture", department: "HR", status: "Allocated", condition: "Good", location: "Floor 2 - HR Suite", assignedTo: "Priya Nair", value: 45000 },
  { id: "AST-1045", name: "Toyota Innova Crysta", category: "Vehicles", department: "Field Ops", status: "Maintenance", condition: "Fair", location: "Depot - Gate 2", assignedTo: null, value: 1850000 },
  { id: "AST-1046", name: "Conference Room A", category: "Meeting Rooms", department: "Facilities", status: "Available", condition: "Excellent", location: "Floor 4 - East Wing", assignedTo: null, value: 0 },
  { id: "AST-1047", name: "Epson Pro Projector", category: "AV Equipment", department: "Facilities", status: "Allocated", condition: "Good", location: "Floor 4 - Room A", assignedTo: "Facilities Team", value: 68000 },
  { id: "AST-1048", name: "HP LaserJet M528", category: "Electronics", department: "Finance", status: "Available", condition: "Good", location: "Floor 1 - Finance", assignedTo: null, value: 34000 },
  { id: "AST-1049", name: "Standing Desk - Oak", category: "Furniture", department: "Engineering", status: "Allocated", condition: "Excellent", location: "Floor 3 - Eng Wing", assignedTo: "Meena Iyer", value: 28000 },
  { id: "AST-1050", name: "ThinkPad X1 Carbon", category: "IT Equipment", department: "Engineering", status: "Available", condition: "Excellent", location: "IT Storage - B1", assignedTo: null, value: 138000 },
  { id: "AST-1051", name: "Mahindra Bolero", category: "Vehicles", department: "Field Ops", status: "Allocated", condition: "Good", location: "Depot - Gate 1", assignedTo: "Field Ops Pool", value: 950000 },
  { id: "AST-1052", name: "Boardroom AV Console", category: "AV Equipment", department: "Facilities", status: "Maintenance", condition: "Poor", location: "Floor 4 - Boardroom", assignedTo: null, value: 240000 },
  { id: "AST-1053", name: "Ergo Chair - Mesh", category: "Furniture", department: "Sales", status: "Available", condition: "Good", location: "Floor 2 - Storage", assignedTo: null, value: 18500 },
  { id: "AST-1054", name: "iPad Pro 12.9\"", category: "Electronics", department: "Sales", status: "Allocated", condition: "Excellent", location: "Floor 2 - Sales Bay", assignedTo: "Arjun Mehta", value: 112000 },
  { id: "AST-1055", name: "Huddle Room 2B", category: "Meeting Rooms", department: "Facilities", status: "Available", condition: "Excellent", location: "Floor 3 - Pod 2", assignedTo: null, value: 0 },
];

const initialRequests = [
  { id: "REQ-3301", asset: "MacBook Pro 16\"", type: "Allocation", employee: "Neha Kapoor", department: "Sales", status: "Pending Head", requestDate: "2026-07-08", expectedReturn: "—" },
  { id: "REQ-3302", asset: "Dell Latitude 7440", type: "Transfer", employee: "Ravi Shah", department: "Engineering", status: "Forwarded to Admin", requestDate: "2026-07-06", expectedReturn: "2026-09-30" },
  { id: "REQ-3303", asset: "ThinkPad X1 Carbon", type: "Allocation", employee: "Sanya Kapoor", department: "Engineering", status: "Approved", requestDate: "2026-07-02", expectedReturn: "—" },
  { id: "REQ-3304", asset: "Ergo Chair - Mesh", type: "Allocation", employee: "Vikram Rao", department: "Sales", status: "Declined", requestDate: "2026-06-29", expectedReturn: "—" },
  { id: "REQ-3305", asset: "iPad Pro 12.9\"", type: "Transfer", employee: "Arjun Mehta", department: "Sales", status: "Pending Head", requestDate: "2026-07-10", expectedReturn: "2026-08-15" },
];

const initialBookings = [
  { id: "BK-501", resource: "Conference Room A", type: "Meeting Rooms", employee: "Priya Nair", date: "2026-07-14", time: "10:00 – 11:00", status: "Confirmed" },
  { id: "BK-502", resource: "Epson Pro Projector", type: "AV Equipment", employee: "Ravi Shah", date: "2026-07-14", time: "14:00 – 16:00", status: "Confirmed" },
  { id: "BK-503", resource: "Huddle Room 2B", type: "Meeting Rooms", employee: "Meena Iyer", date: "2026-07-15", time: "09:30 – 10:00", status: "Pending" },
  { id: "BK-504", resource: "Boardroom AV Console", type: "AV Equipment", employee: "Arjun Mehta", date: "2026-07-16", time: "11:00 – 12:30", status: "Pending" },
];

const initialMaintenance = [
  { id: "MT-701", asset: "Toyota Innova Crysta", employee: "Field Ops Pool", department: "Field Ops", priority: "High", status: "In Progress", description: "AC compressor noise, needs inspection.", date: "2026-07-05" },
  { id: "MT-702", asset: "Boardroom AV Console", employee: "Facilities Team", department: "Facilities", priority: "Critical", status: "Pending", description: "Console not powering on before board meeting.", date: "2026-07-10" },
  { id: "MT-703", asset: "HP LaserJet M528", employee: "Karan Seth", department: "Finance", priority: "Low", status: "Resolved", description: "Paper jam on tray 2.", date: "2026-06-20" },
  { id: "MT-704", asset: "Standing Desk - Oak", employee: "Meena Iyer", department: "Engineering", priority: "Medium", status: "Approved", description: "Motor lift is slow to rise.", date: "2026-07-09" },
];

const initialAudits = [
  { id: "AUD-201", title: "Q3 IT Equipment Verification", department: "Engineering", auditor: "Sanya Kapoor", date: "2026-07-11", status: "In Progress", findings: 2 },
  { id: "AUD-202", title: "Vehicle Fleet Compliance Check", department: "Field Ops", auditor: "Admin", date: "2026-07-01", status: "Completed", findings: 0 },
  { id: "AUD-203", title: "Furniture Condition Survey", department: "HR", auditor: "Priya Nair", date: "2026-06-25", status: "Completed", findings: 1 },
];

const initialNotifications = [
  { id: 1, title: "Allocation Approved", message: "ThinkPad X1 Carbon allocated to Sanya Kapoor.", time: "2h ago", type: "success" },
  { id: 2, title: "Transfer Request", message: "Ravi Shah requested transfer of Dell Latitude 7440.", time: "5h ago", type: "info" },
  { id: 3, title: "Maintenance Request", message: "Critical: Boardroom AV Console reported down.", time: "1d ago", type: "danger" },
  { id: 4, title: "Booking Request", message: "Huddle Room 2B booking awaiting confirmation.", time: "1d ago", type: "warning" },
  { id: 5, title: "Audit Updates", message: "Q3 IT Equipment Verification is 60% complete.", time: "2d ago", type: "info" },
];

/* ---------------------------------------------------------------------- */
/*  SMALL UI PRIMITIVES                                                    */
/* ---------------------------------------------------------------------- */

function cx(...args) { return args.filter(Boolean).join(" "); }

const statusStyles = {
  Available: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  Allocated: "bg-blue-50 text-blue-700 ring-blue-600/20",
  Maintenance: "bg-amber-50 text-amber-700 ring-amber-600/20",
  Pending: "bg-amber-50 text-amber-700 ring-amber-600/20",
  "Pending Head": "bg-amber-50 text-amber-700 ring-amber-600/20",
  "Forwarded to Admin": "bg-violet-50 text-violet-700 ring-violet-600/20",
  Approved: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  Confirmed: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  Declined: "bg-rose-50 text-rose-700 ring-rose-600/20",
  "In Progress": "bg-blue-50 text-blue-700 ring-blue-600/20",
  Resolved: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  Completed: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  Scheduled: "bg-slate-100 text-slate-700 ring-slate-500/20",
};

const priorityStyles = {
  Low: "bg-slate-100 text-slate-600 ring-slate-500/20",
  Medium: "bg-amber-50 text-amber-700 ring-amber-600/20",
  High: "bg-orange-50 text-orange-700 ring-orange-600/20",
  Critical: "bg-rose-50 text-rose-700 ring-rose-600/20",
};

function Badge({ children, tone }) {
  const cls = tone || "bg-slate-100 text-slate-600 ring-slate-500/20";
  return (
    <span className={cx("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset whitespace-nowrap", cls)}>
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {children}
    </span>
  );
}

function StatusBadge({ status }) {
  return <Badge tone={statusStyles[status]}>{status}</Badge>;
}
function PriorityBadge({ priority }) {
  return <Badge tone={priorityStyles[priority]}>{priority}</Badge>;
}

function Card({ children, className, ...rest }) {
  return (
    <div className={cx("rounded-2xl bg-white border border-slate-200 shadow-sm", className)} {...rest}>
      {children}
    </div>
  );
}

function Button({ children, variant = "primary", size = "md", className, ...rest }) {
  const base = "inline-flex items-center justify-center gap-2 font-medium transition-colors rounded-xl disabled:opacity-40 disabled:pointer-events-none";
  const sizes = { sm: "text-xs px-3 py-1.5", md: "text-sm px-4 py-2", lg: "text-sm px-5 py-2.5" };
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-sm",
    secondary: "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50",
    ghost: "text-slate-600 hover:bg-slate-100",
    success: "bg-emerald-600 text-white hover:bg-emerald-700",
    danger: "bg-rose-600 text-white hover:bg-rose-700",
    outlineDanger: "bg-white text-rose-600 border border-rose-200 hover:bg-rose-50",
    outlineSuccess: "bg-white text-emerald-600 border border-emerald-200 hover:bg-emerald-50",
  };
  return (
    <button className={cx(base, sizes[size], variants[variant], className)} {...rest}>
      {children}
    </button>
  );
}

/* Circular progress ring — signature element used across KPI cards */
function Ring({ value, size = 46, stroke = 5, color = "#2563EB" }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E2E8F0" strokeWidth={stroke} />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={c} strokeDashoffset={offset} strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 0.6s ease" }}
      />
    </svg>
  );
}

function KpiCard({ label, value, delta, deltaUp, ring, icon: Icon, color = "#2563EB" }) {
  return (
    <Card className="p-5 flex items-center justify-between hover:shadow-md transition-shadow">
      <div>
        <p className="text-xs font-medium text-slate-500 mb-1.5">{label}</p>
        <p className="text-2xl font-semibold text-slate-900 tabular-nums">{value}</p>
        {delta && (
          <div className={cx("mt-2 inline-flex items-center gap-1 text-xs font-medium", deltaUp ? "text-emerald-600" : "text-rose-600")}>
            {deltaUp ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
            {delta}
          </div>
        )}
      </div>
      <div className="relative flex items-center justify-center shrink-0">
        <Ring value={ring} color={color} />
        <Icon className="absolute h-4 w-4" style={{ color }} strokeWidth={2.25} />
      </div>
    </Card>
  );
}

function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-start justify-between mb-5 flex-wrap gap-3">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

function EmptyState({ icon: Icon, title, message }) {
  return (
    <div className="flex flex-col items-center justify-center py-14 text-center">
      <div className="h-12 w-12 rounded-2xl bg-slate-100 flex items-center justify-center mb-3">
        <Icon className="h-5 w-5 text-slate-400" />
      </div>
      <p className="text-sm font-medium text-slate-700">{title}</p>
      <p className="text-xs text-slate-500 mt-1 max-w-sm">{message}</p>
    </div>
  );
}

function Th({ children, className }) {
  return <th className={cx("text-left text-xs font-medium text-slate-500 uppercase tracking-wide px-4 py-3", className)}>{children}</th>;
}
function Td({ children, className }) {
  return <td className={cx("px-4 py-3.5 text-sm text-slate-700 align-middle", className)}>{children}</td>;
}

function Modal({ open, onClose, title, children, footer }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-slate-900/40" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }} transition={{ duration: 0.15 }}
            className="relative bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-lg overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
              <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X className="h-4 w-4" /></button>
            </div>
            <div className="p-5">{children}</div>
            {footer && <div className="flex items-center justify-end gap-2 px-5 py-4 border-t border-slate-100 bg-slate-50/60">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------------------------------------------------------------------- */
/*  NAVIGATION CONFIG                                                       */
/* ---------------------------------------------------------------------- */

const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["admin", "head", "employee"] },
  { key: "orgsetup", label: "Organization Setup", icon: Building2, roles: ["admin"] },
  { key: "assets", label: "Assets", icon: Boxes, roles: ["admin", "head", "employee"] },
  { key: "allocation", label: "Allocation & Transfer", icon: ArrowLeftRight, roles: ["admin", "head"] },
  { key: "booking", label: "Resource Booking", icon: CalendarClock, roles: ["admin", "head", "employee"] },
  { key: "maintenance", label: "Maintenance", icon: Wrench, roles: ["admin", "head", "employee"] },
  { key: "audit", label: "Audit", icon: ClipboardList, roles: ["admin", "head"] },
  { key: "reports", label: "Reports", icon: FileBarChart2, roles: ["admin", "head", "employee"] },
  { key: "notifications", label: "Notifications", icon: Bell, roles: ["admin", "head", "employee"] },
  { key: "settings", label: "Settings", icon: Settings, roles: ["admin", "head", "employee"] },
];

const ROLE_LABEL = { admin: "Administrator", head: "Department Head", employee: "Employee" };
const ROLE_NAME = { admin: "Alex Fernandes", head: "Priya Nair", employee: "Neha Kapoor" };
const ROLE_DEPT = { admin: "HQ · All Departments", head: "HR Department", employee: "Sales Department" };

/* ---------------------------------------------------------------------- */
/*  LOGIN SCREEN                                                           */
/* ---------------------------------------------------------------------- */

function LoginScreen({ onLogin }) {
  const [selected, setSelected] = useState("admin");
  const roles = [
    { key: "admin", label: "Admin", desc: "Full system access & approvals", icon: ShieldCheck },
    { key: "head", label: "Department Head", desc: "Approve team requests", icon: Users },
    { key: "employee", label: "Employee", desc: "Request assets & bookings", icon: User },
  ];
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl grid md:grid-cols-2 rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-white">
        <div className="hidden md:flex flex-col justify-between bg-blue-600 p-10 text-white relative overflow-hidden">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-blue-500/40" />
          <div className="absolute -right-8 bottom-10 h-40 w-40 rounded-full bg-blue-400/30" />
          <div className="relative">
            <div className="h-10 w-10 rounded-xl bg-white/15 flex items-center justify-center mb-6">
              <Boxes className="h-5 w-5" />
            </div>
            <h1 className="text-2xl font-semibold leading-snug">AssetFlow</h1>
            <p className="text-blue-100 text-sm mt-2 max-w-xs">Enterprise Asset &amp; Resource Management, built for teams that move fast and track everything.</p>
          </div>
          <div className="relative space-y-3 text-sm text-blue-50">
            <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Unified asset lifecycle tracking</div>
            <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Role-based approval workflows</div>
            <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Real-time audit &amp; reporting</div>
          </div>
        </div>
        <div className="p-10 flex flex-col justify-center">
          <h2 className="text-xl font-semibold text-slate-900">Sign in to AssetFlow</h2>
          <p className="text-sm text-slate-500 mt-1 mb-6">Choose your role to preview the workspace.</p>
          <div className="space-y-2.5">
            {roles.map((r) => {
              const Icon = r.icon;
              const active = selected === r.key;
              return (
                <button key={r.key} onClick={() => setSelected(r.key)}
                  className={cx("w-full flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-all",
                    active ? "border-blue-600 bg-blue-50/60 ring-1 ring-blue-600" : "border-slate-200 hover:border-slate-300")}>
                  <div className={cx("h-9 w-9 rounded-xl flex items-center justify-center shrink-0", active ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500")}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900">{r.label}</p>
                    <p className="text-xs text-slate-500">{r.desc}</p>
                  </div>
                  <div className={cx("h-4 w-4 rounded-full border flex items-center justify-center", active ? "border-blue-600 bg-blue-600" : "border-slate-300")}>
                    {active && <div className="h-1.5 w-1.5 rounded-full bg-white" />}
                  </div>
                </button>
              );
            })}
          </div>
          <div className="mt-6 space-y-3">
            <input disabled value={selected === "admin" ? "alex.fernandes@assetflow.io" : selected === "head" ? "priya.nair@assetflow.io" : "neha.kapoor@assetflow.io"}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-500" />
            <input disabled value="••••••••••" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-500" />
          </div>
          <Button className="w-full mt-5" size="lg" onClick={() => onLogin(selected)}>
            Continue as {ROLE_LABEL[selected]} <ChevronRight className="h-4 w-4" />
          </Button>
          <p className="text-xs text-slate-400 mt-4 text-center">Demo build — no real credentials required.</p>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  SHELL: SIDEBAR + HEADER                                                */
/* ---------------------------------------------------------------------- */

function Sidebar({ role, active, setActive, collapsed, setCollapsed }) {
  const items = NAV_ITEMS.filter((i) => i.roles.includes(role));
  return (
    <aside className={cx("fixed top-0 left-0 h-screen bg-white border-r border-slate-200 flex flex-col z-30 transition-all",
      collapsed ? "w-[76px]" : "w-64")}>
      <div className="h-16 flex items-center gap-2.5 px-5 border-b border-slate-100 shrink-0">
        <div className="h-8 w-8 rounded-xl bg-blue-600 flex items-center justify-center shrink-0">
          <Boxes className="h-4 w-4 text-white" />
        </div>
        {!collapsed && <span className="font-semibold text-slate-900 text-[15px]">AssetFlow</span>}
      </div>
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.key;
          return (
            <button key={item.key} onClick={() => setActive(item.key)}
              className={cx("w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors relative",
                isActive ? "bg-blue-50 text-blue-700 font-medium" : "text-slate-600 hover:bg-slate-50")}>
              {isActive && <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-blue-600" />}
              <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={2} />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </button>
          );
        })}
      </nav>
      <div className="p-3 border-t border-slate-100">
        <button onClick={() => setCollapsed(!collapsed)} className="w-full flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-slate-500 hover:bg-slate-50">
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          {!collapsed && "Collapse"}
        </button>
      </div>
    </aside>
  );
}

function Header({ role, setRole, collapsed, active, notifCount, onOpenNotif, onLogout }) {
  const label = NAV_ITEMS.find((i) => i.key === active)?.label || "Dashboard";
  return (
    <header className={cx("fixed top-0 right-0 h-16 bg-white/90 backdrop-blur border-b border-slate-200 z-20 flex items-center justify-between px-6 transition-all",
      collapsed ? "left-[76px]" : "left-64")}>
      <div>
        <p className="text-sm font-semibold text-slate-900">{label}</p>
        <p className="text-xs text-slate-400">AssetFlow · {ROLE_DEPT[role]}</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 bg-slate-100 rounded-xl px-3 py-2 w-64">
          <Search className="h-4 w-4 text-slate-400" />
          <input placeholder="Search assets, requests…" className="bg-transparent text-sm outline-none placeholder:text-slate-400 w-full" />
        </div>
        <button onClick={onOpenNotif} className="relative h-9 w-9 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-slate-50">
          <Bell className="h-4 w-4 text-slate-500" />
          {notifCount > 0 && <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-rose-500 text-white text-[10px] flex items-center justify-center">{notifCount}</span>}
        </button>
        <div className="h-6 w-px bg-slate-200" />
        <div className="flex items-center gap-2.5 pr-1">
          <div className="h-9 w-9 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-semibold">
            {ROLE_NAME[role].split(" ").map(w=>w[0]).join("")}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-slate-900 leading-tight">{ROLE_NAME[role]}</p>
            <p className="text-xs text-slate-400 leading-tight">{ROLE_LABEL[role]}</p>
          </div>
          <button onClick={onLogout} title="Switch role" className="ml-1 h-9 w-9 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-slate-50">
            <LogOut className="h-4 w-4 text-slate-400" />
          </button>
        </div>
      </div>
    </header>
  );
}

/* ---------------------------------------------------------------------- */
/*  DASHBOARD PAGES                                                        */
/* ---------------------------------------------------------------------- */

function useAssetStats(assets) {
  return useMemo(() => {
    const total = assets.length;
    const available = assets.filter(a => a.status === "Available").length;
    const allocated = assets.filter(a => a.status === "Allocated").length;
    const maintenance = assets.filter(a => a.status === "Maintenance").length;
    const byCategory = CATEGORIES.map(c => ({ name: c, value: assets.filter(a => a.category === c).length }));
    const byDept = DEPARTMENTS.map(d => ({ name: d, value: assets.filter(a => a.department === d).length }));
    const byStatus = [
      { name: "Available", value: available },
      { name: "Allocated", value: allocated },
      { name: "Maintenance", value: maintenance },
    ];
    return { total, available, allocated, maintenance, byCategory, byDept, byStatus };
  }, [assets]);
}

function DonutChart({ data, colors = CHART_COLORS }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={3}>
          {data.map((_, i) => <Cell key={i} fill={colors[i % colors.length]} />)}
        </Pie>
        <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E2E8F0", fontSize: 12 }} />
        <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, color: "#475569" }} />
      </PieChart>
    </ResponsiveContainer>
  );
}

function BarStat({ data, color = "#2563EB" }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ left: -20 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
        <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
        <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E2E8F0", fontSize: 12 }} cursor={{ fill: "#F1F5F9" }} />
        <Bar dataKey="value" fill={color} radius={[6, 6, 0, 0]} maxBarSize={34} />
      </BarChart>
    </ResponsiveContainer>
  );
}

function ActivityRow({ icon: Icon, title, sub, time, tone }) {
  return (
    <div className="flex items-start gap-3 py-3">
      <div className={cx("h-8 w-8 rounded-xl flex items-center justify-center shrink-0", tone)}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-slate-800 font-medium truncate">{title}</p>
        <p className="text-xs text-slate-500 truncate">{sub}</p>
      </div>
      <span className="text-xs text-slate-400 shrink-0">{time}</span>
    </div>
  );
}

function AdminDashboard({ assets, requests, bookings, maintenance }) {
  const s = useAssetStats(assets);
  const pendingTransfers = requests.filter(r => r.status.startsWith("Pending") || r.status === "Forwarded to Admin").length;
  const activeBookings = bookings.filter(b => b.status === "Confirmed").length;
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <KpiCard label="Total Assets" value={s.total} ring={100} icon={Package} color="#2563EB" delta="+3 this month" deltaUp />
        <KpiCard label="Available" value={s.available} ring={Math.round((s.available/s.total)*100)} icon={CheckCircle2} color="#10B981" delta="Ready to allocate" deltaUp />
        <KpiCard label="Allocated" value={s.allocated} ring={Math.round((s.allocated/s.total)*100)} icon={Users} color="#2563EB" delta="In active use" deltaUp />
        <KpiCard label="Under Maintenance" value={s.maintenance} ring={Math.round((s.maintenance/s.total)*100)} icon={Wrench} color="#F59E0B" delta="Needs attention" deltaUp={false} />
        <KpiCard label="Pending Transfers" value={pendingTransfers} ring={Math.min(pendingTransfers*20,100)} icon={ArrowLeftRight} color="#7C3AED" delta="Awaiting approval" deltaUp={false} />
        <KpiCard label="Active Bookings" value={activeBookings} ring={Math.min(activeBookings*20,100)} icon={CalendarClock} color="#0EA5E9" delta="This week" deltaUp />
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="p-5 lg:col-span-1">
          <SectionHeader title="Assets by Category" />
          <DonutChart data={s.byCategory} />
        </Card>
        <Card className="p-5 lg:col-span-1">
          <SectionHeader title="Assets by Department" />
          <BarStat data={s.byDept} color="#2563EB" />
        </Card>
        <Card className="p-5 lg:col-span-1">
          <SectionHeader title="Asset Status Distribution" />
          <DonutChart data={s.byStatus} colors={["#10B981", "#2563EB", "#F59E0B"]} />
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="p-5 lg:col-span-2">
          <SectionHeader title="Recent Activities" subtitle="Latest changes across the system" />
          <div className="divide-y divide-slate-100">
            <ActivityRow icon={CheckCircle2} tone="bg-emerald-50 text-emerald-600" title="Allocation approved" sub="ThinkPad X1 Carbon → Sanya Kapoor" time="2h ago" />
            <ActivityRow icon={ArrowLeftRight} tone="bg-violet-50 text-violet-600" title="Transfer forwarded" sub="Dell Latitude 7440 · Engineering" time="5h ago" />
            <ActivityRow icon={Wrench} tone="bg-amber-50 text-amber-600" title="Maintenance flagged" sub="Boardroom AV Console · Critical" time="1d ago" />
            <ActivityRow icon={CalendarClock} tone="bg-sky-50 text-sky-600" title="Booking confirmed" sub="Conference Room A · Jul 14, 10:00" time="1d ago" />
            <ActivityRow icon={ClipboardList} tone="bg-blue-50 text-blue-600" title="Audit updated" sub="Q3 IT Equipment Verification · 60%" time="2d ago" />
          </div>
        </Card>
        <Card className="p-5">
          <SectionHeader title="Upcoming Maintenance" />
          <div className="space-y-3">
            {maintenance.filter(m => m.status !== "Resolved").slice(0, 4).map(m => (
              <div key={m.id} className="flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{m.asset}</p>
                  <p className="text-xs text-slate-400">{m.date}</p>
                </div>
                <PriorityBadge priority={m.priority} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function HeadDashboard({ assets, requests, maintenance, onDecide }) {
  const deptAssets = assets.filter(a => a.department === "HR" || true); // department view (demo scope)
  const pendingAsset = requests.filter(r => r.status === "Pending Head");
  const pendingMaint = maintenance.filter(m => m.status === "Pending");
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Department Assets" value={deptAssets.length} ring={78} icon={Boxes} color="#2563EB" />
        <KpiCard label="Pending Asset Requests" value={pendingAsset.length} ring={Math.min(pendingAsset.length*25,100)} icon={ArrowLeftRight} color="#F59E0B" deltaUp={false} delta="Needs review" />
        <KpiCard label="Pending Maintenance" value={pendingMaint.length} ring={Math.min(pendingMaint.length*25,100)} icon={Wrench} color="#F43F5E" deltaUp={false} delta="Needs review" />
        <KpiCard label="Team Utilization" value="82%" ring={82} icon={TrendingUp} color="#10B981" delta="+4% vs last month" deltaUp />
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <Card className="p-5">
          <SectionHeader title="Pending Asset Requests" subtitle="Accept to forward to Admin, or decline to close" />
          {pendingAsset.length === 0 ? <EmptyState icon={CheckCircle2} title="All caught up" message="No pending asset requests right now." /> : (
            <div className="space-y-3">
              {pendingAsset.map(r => (
                <div key={r.id} className="flex items-center justify-between rounded-xl border border-slate-100 p-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{r.asset}</p>
                    <p className="text-xs text-slate-400">{r.employee} · {r.type} request</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Button size="sm" variant="outlineSuccess" onClick={() => onDecide(r.id, "accept")}><Check className="h-3.5 w-3.5" /> Accept</Button>
                    <Button size="sm" variant="outlineDanger" onClick={() => onDecide(r.id, "decline")}><X className="h-3.5 w-3.5" /> Decline</Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
        <Card className="p-5">
          <SectionHeader title="Pending Maintenance Requests" />
          {pendingMaint.length === 0 ? <EmptyState icon={Wrench} title="Nothing pending" message="Maintenance queue is clear." /> : (
            <div className="space-y-3">
              {pendingMaint.map(m => (
                <div key={m.id} className="flex items-center justify-between rounded-xl border border-slate-100 p-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{m.asset}</p>
                    <p className="text-xs text-slate-400 truncate">{m.description}</p>
                  </div>
                  <PriorityBadge priority={m.priority} />
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <Card className="p-5">
        <SectionHeader title="Department Statistics" />
        <BarStat data={CATEGORIES.map(c => ({ name: c, value: assets.filter(a => a.category === c).length }))} color="#7C3AED" />
      </Card>
    </div>
  );
}

function EmployeeDashboard({ assets, requests, bookings }) {
  const myAssets = assets.filter(a => a.assignedTo && ["Neha Kapoor", "Arjun Mehta"].includes(a.assignedTo));
  const myRequests = requests.filter(r => r.employee === "Neha Kapoor" || r.employee === "Arjun Mehta");
  const myBookings = bookings.filter(b => b.employee === "Neha Kapoor" || b.employee === "Arjun Mehta");
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="My Assets" value={myAssets.length || 2} ring={60} icon={Package} color="#2563EB" />
        <KpiCard label="My Requests" value={myRequests.length} ring={Math.min(myRequests.length*30,100)} icon={ClipboardList} color="#7C3AED" />
        <KpiCard label="My Bookings" value={myBookings.length} ring={Math.min(myBookings.length*30,100)} icon={CalendarClock} color="#0EA5E9" />
        <KpiCard label="Open Status" value={myRequests.filter(r=>r.status!=="Approved"&&r.status!=="Declined").length} ring={40} icon={Clock} color="#F59E0B" />
      </div>
      <div className="grid lg:grid-cols-2 gap-5">
        <Card className="p-5">
          <SectionHeader title="My Assets" />
          <div className="space-y-3">
            {(myAssets.length ? myAssets : assets.slice(1,3)).map(a => (
              <div key={a.id} className="flex items-center justify-between rounded-xl border border-slate-100 p-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-9 w-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    {React.createElement(CATEGORY_ICON[a.category] || Package, { className: "h-4 w-4" })}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{a.name}</p>
                    <p className="text-xs text-slate-400">{a.id}</p>
                  </div>
                </div>
                <StatusBadge status={a.status} />
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <SectionHeader title="Request Status" />
          {myRequests.length === 0 ? <EmptyState icon={ClipboardList} title="No requests yet" message="Submit an asset or transfer request from the Assets page." /> : (
            <div className="space-y-3">
              {myRequests.map(r => (
                <div key={r.id} className="flex items-center justify-between rounded-xl border border-slate-100 p-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{r.asset}</p>
                    <p className="text-xs text-slate-400">{r.type} · {r.requestDate}</p>
                  </div>
                  <StatusBadge status={r.status} />
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
      <Card className="p-5">
        <SectionHeader title="Recent Notifications" />
        <div className="divide-y divide-slate-100">
          <ActivityRow icon={CheckCircle2} tone="bg-emerald-50 text-emerald-600" title="Booking confirmed" sub="Conference Room A · Jul 14" time="2h ago" />
          <ActivityRow icon={Clock} tone="bg-amber-50 text-amber-600" title="Request pending" sub="Awaiting department head approval" time="1d ago" />
        </div>
      </Card>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  ASSETS PAGE                                                            */
/* ---------------------------------------------------------------------- */

function AssetsPage({ role, assets, onRequest }) {
  const [view, setView] = useState("list");
  const [q, setQ] = useState("");
  const [fCategory, setFCategory] = useState("All");
  const [fDept, setFDept] = useState("All");
  const [fStatus, setFStatus] = useState("All");
  const [modalAsset, setModalAsset] = useState(null);

  const filtered = assets.filter(a =>
    (fCategory === "All" || a.category === fCategory) &&
    (fDept === "All" || a.department === fDept) &&
    (fStatus === "All" || a.status === fStatus) &&
    (a.name.toLowerCase().includes(q.toLowerCase()) || a.id.toLowerCase().includes(q.toLowerCase()))
  );

  const Select = ({ value, onChange, options, label }) => (
    <div className="relative">
      <select value={value} onChange={e => onChange(e.target.value)}
        className="appearance-none rounded-xl border border-slate-200 bg-white pl-3 pr-8 py-2 text-sm text-slate-600 hover:border-slate-300 outline-none">
        <option>All</option>
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
      <ChevronDown className="h-3.5 w-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
    </div>
  );

  return (
    <div className="space-y-5">
      <SectionHeader title="Asset Directory" subtitle={`${filtered.length} of ${assets.length} assets`}
        action={role === "admin" && <Button size="sm"><Plus className="h-4 w-4" /> Add Asset</Button>} />

      <Card className="p-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-100 rounded-xl px-3 py-2 flex-1 min-w-[200px]">
            <Search className="h-4 w-4 text-slate-400" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by name or ID…" className="bg-transparent text-sm outline-none w-full placeholder:text-slate-400" />
          </div>
          <Select value={fCategory} onChange={setFCategory} options={CATEGORIES} />
          <Select value={fDept} onChange={setFDept} options={DEPARTMENTS} />
          <Select value={fStatus} onChange={setFStatus} options={["Available", "Allocated", "Maintenance"]} />
          <div className="flex items-center rounded-xl border border-slate-200 p-1 ml-auto">
            <button onClick={() => setView("grid")} className={cx("p-1.5 rounded-lg", view === "grid" ? "bg-blue-600 text-white" : "text-slate-400")}><LayoutGrid className="h-4 w-4" /></button>
            <button onClick={() => setView("list")} className={cx("p-1.5 rounded-lg", view === "list" ? "bg-blue-600 text-white" : "text-slate-400")}><ListIcon className="h-4 w-4" /></button>
          </div>
        </div>
      </Card>

      {view === "list" ? (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <Th>Asset</Th><Th>Category</Th><Th>Department</Th><Th>Status</Th><Th>Condition</Th><Th>Location</Th><Th className="text-right">Action</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map(a => {
                  const Icon = CATEGORY_ICON[a.category] || Package;
                  return (
                    <tr key={a.id} className="hover:bg-slate-50/70 transition-colors">
                      <Td>
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0"><Icon className="h-4 w-4" /></div>
                          <div>
                            <p className="font-medium text-slate-900">{a.name}</p>
                            <p className="text-xs text-slate-400">{a.id}</p>
                          </div>
                        </div>
                      </Td>
                      <Td>{a.category}</Td>
                      <Td>{a.department}</Td>
                      <Td><StatusBadge status={a.status} /></Td>
                      <Td>{a.condition}</Td>
                      <Td><span className="inline-flex items-center gap-1 text-slate-500"><MapPin className="h-3.5 w-3.5" />{a.location}</span></Td>
                      <Td className="text-right">
                        <Button size="sm" variant="secondary" onClick={() => setModalAsset(a)}>View</Button>
                      </Td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && <EmptyState icon={Search} title="No assets found" message="Try adjusting your filters or search term." />}
        </Card>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map(a => {
            const Icon = CATEGORY_ICON[a.category] || Package;
            return (
              <Card key={a.id} className="p-4 hover:shadow-md transition-shadow cursor-pointer" onClick={() => setModalAsset(a)}>
                <div className="flex items-start justify-between mb-3">
                  <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center"><Icon className="h-5 w-5" /></div>
                  <StatusBadge status={a.status} />
                </div>
                <p className="font-medium text-slate-900 text-sm truncate">{a.name}</p>
                <p className="text-xs text-slate-400 mb-3">{a.id}</p>
                <div className="text-xs text-slate-500 space-y-1">
                  <p>{a.category} · {a.department}</p>
                  <p className="flex items-center gap-1"><MapPin className="h-3 w-3" />{a.location}</p>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal open={!!modalAsset} onClose={() => setModalAsset(null)} title={modalAsset?.name}
        footer={role === "employee" && modalAsset && (
          modalAsset.status === "Available" ? (
            <Button onClick={() => { onRequest(modalAsset, "Allocation"); setModalAsset(null); }}>Request Allocation</Button>
          ) : (
            <Button onClick={() => { onRequest(modalAsset, "Transfer"); setModalAsset(null); }} disabled={false}>
              <ArrowLeftRight className="h-4 w-4" /> Transfer Request
            </Button>
          )
        )}>
        {modalAsset && (
          <div className="space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-3">
              <div><p className="text-xs text-slate-400">Asset ID</p><p className="font-medium text-slate-800">{modalAsset.id}</p></div>
              <div><p className="text-xs text-slate-400">Status</p><StatusBadge status={modalAsset.status} /></div>
              <div><p className="text-xs text-slate-400">Category</p><p className="font-medium text-slate-800">{modalAsset.category}</p></div>
              <div><p className="text-xs text-slate-400">Department</p><p className="font-medium text-slate-800">{modalAsset.department}</p></div>
              <div><p className="text-xs text-slate-400">Condition</p><p className="font-medium text-slate-800">{modalAsset.condition}</p></div>
              <div><p className="text-xs text-slate-400">Location</p><p className="font-medium text-slate-800">{modalAsset.location}</p></div>
              <div><p className="text-xs text-slate-400">Assigned To</p><p className="font-medium text-slate-800">{modalAsset.assignedTo || "Unassigned"}</p></div>
              <div><p className="text-xs text-slate-400">Value</p><p className="font-medium text-slate-800">{modalAsset.value ? `₹${modalAsset.value.toLocaleString("en-IN")}` : "—"}</p></div>
            </div>
            {role === "employee" && modalAsset.status !== "Available" && (
              <p className="text-xs text-amber-600 bg-amber-50 rounded-lg px-3 py-2">This asset is already allocated. You can only submit a transfer request.</p>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  ALLOCATION & TRANSFER PAGE                                             */
/* ---------------------------------------------------------------------- */

function AllocationPage({ requests, onDecide, role }) {
  return (
    <div className="space-y-5">
      <SectionHeader title="Allocation & Transfer" subtitle="Track requests, approvals and allocation history" />
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <Th>Request</Th><Th>Asset</Th><Th>Employee</Th><Th>Department</Th><Th>Type</Th><Th>Status</Th><Th>Expected Return</Th>
                {role === "admin" && <Th className="text-right">Action</Th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {requests.map(r => (
                <tr key={r.id} className="hover:bg-slate-50/70">
                  <Td className="font-medium text-slate-900">{r.id}</Td>
                  <Td>{r.asset}</Td>
                  <Td>{r.employee}</Td>
                  <Td>{r.department}</Td>
                  <Td>
                    <span className="inline-flex items-center gap-1 text-slate-600"><ArrowLeftRight className="h-3.5 w-3.5" />{r.type}</span>
                  </Td>
                  <Td><StatusBadge status={r.status} /></Td>
                  <Td>{r.expectedReturn}</Td>
                  {role === "admin" && (
                    <Td className="text-right">
                      {r.status === "Forwarded to Admin" ? (
                        <div className="flex justify-end gap-2">
                          <Button size="sm" variant="outlineSuccess" onClick={() => onDecide(r.id, "accept")}><Check className="h-3.5 w-3.5" />Approve</Button>
                          <Button size="sm" variant="outlineDanger" onClick={() => onDecide(r.id, "decline")}><X className="h-3.5 w-3.5" />Decline</Button>
                        </div>
                      ) : <span className="text-xs text-slate-300">—</span>}
                    </Td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  RESOURCE BOOKING PAGE                                                  */
/* ---------------------------------------------------------------------- */

function BookingPage({ bookings, onBook }) {
  const [resource, setResource] = useState("Conference Room A");
  const days = ["Mon 13", "Tue 14", "Wed 15", "Thu 16", "Fri 17"];
  const resources = ["Conference Room A", "Huddle Room 2B", "Epson Pro Projector", "Boardroom AV Console"];

  return (
    <div className="space-y-5">
      <SectionHeader title="Resource Booking" subtitle="Meeting rooms & AV equipment availability"
        action={<Button size="sm" onClick={() => onBook(resource)}><Plus className="h-4 w-4" /> New Booking</Button>} />

      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="p-5 lg:col-span-2">
          <SectionHeader title="Booking Timeline" subtitle="This week" />
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            {resources.map(r => (
              <button key={r} onClick={() => setResource(r)}
                className={cx("text-xs rounded-full px-3 py-1.5 border", resource === r ? "bg-blue-600 text-white border-blue-600" : "border-slate-200 text-slate-600 hover:border-slate-300")}>
                {r}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-5 gap-2">
            {days.map((d, i) => (
              <div key={d} className="border border-slate-100 rounded-xl p-2.5">
                <p className="text-xs font-medium text-slate-500 mb-2 text-center">{d}</p>
                <div className="space-y-1.5">
                  {bookings.filter((b, idx) => idx % 5 === i && b.resource === resource).length === 0 && i % 2 === 0 ? (
                    <div className="h-14 rounded-lg bg-emerald-50 flex items-center justify-center text-[10px] text-emerald-600 font-medium">Available</div>
                  ) : (
                    bookings.filter(b => b.resource === resource).slice(0,1).map(b => (
                      <div key={b.id} className={cx("rounded-lg p-2", b.status === "Confirmed" ? "bg-blue-50" : "bg-amber-50")}>
                        <p className={cx("text-[10px] font-medium", b.status === "Confirmed" ? "text-blue-700" : "text-amber-700")}>{b.time}</p>
                        <p className="text-[10px] text-slate-500 truncate">{b.employee}</p>
                      </div>
                    ))
                  )}
                  {i % 2 !== 0 && <div className="h-14 rounded-lg bg-slate-50 flex items-center justify-center text-[10px] text-slate-400">Open</div>}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <SectionHeader title="Availability" />
          <div className="space-y-3">
            {resources.map(r => {
              const busy = bookings.some(b => b.resource === r && b.status === "Confirmed");
              return (
                <div key={r} className="flex items-center justify-between rounded-xl border border-slate-100 p-3">
                  <div className="flex items-center gap-2.5">
                    <span className={cx("h-2 w-2 rounded-full", busy ? "bg-rose-500" : "bg-emerald-500")} />
                    <span className="text-sm text-slate-700">{r}</span>
                  </div>
                  <span className={cx("text-xs font-medium", busy ? "text-rose-500" : "text-emerald-600")}>{busy ? "Busy" : "Free"}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100"><p className="text-sm font-semibold text-slate-900">All Bookings</p></div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr><Th>Booking</Th><Th>Resource</Th><Th>Type</Th><Th>Requested By</Th><Th>Date</Th><Th>Time</Th><Th>Status</Th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bookings.map(b => (
                <tr key={b.id} className="hover:bg-slate-50/70">
                  <Td className="font-medium text-slate-900">{b.id}</Td>
                  <Td>{b.resource}</Td>
                  <Td>{b.type}</Td>
                  <Td>{b.employee}</Td>
                  <Td>{b.date}</Td>
                  <Td>{b.time}</Td>
                  <Td><StatusBadge status={b.status} /></Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  MAINTENANCE PAGE                                                       */
/* ---------------------------------------------------------------------- */

function MaintenancePage({ role, maintenance, onDecide, onCreate }) {
  const cols = ["Pending", "Approved", "In Progress", "Resolved"];
  return (
    <div className="space-y-5">
      <SectionHeader title="Maintenance" subtitle="Track and resolve equipment issues"
        action={role === "employee" && <Button size="sm" onClick={onCreate}><Plus className="h-4 w-4" /> New Request</Button>} />

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
        {cols.map(status => (
          <Card key={status} className="p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold text-slate-800">{status}</p>
              <span className="text-xs text-slate-400 bg-slate-100 rounded-full px-2 py-0.5">
                {maintenance.filter(m => m.status === status).length}
              </span>
            </div>
            <div className="space-y-2.5">
              {maintenance.filter(m => m.status === status).map(m => (
                <div key={m.id} className="rounded-xl border border-slate-100 p-3">
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="text-sm font-medium text-slate-800 truncate">{m.asset}</p>
                    <PriorityBadge priority={m.priority} />
                  </div>
                  <p className="text-xs text-slate-500 mb-2 line-clamp-2">{m.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">{m.employee}</span>
                    {status === "Pending" && (role === "admin" || role === "head") && (
                      <div className="flex gap-1.5">
                        <button onClick={() => onDecide(m.id, "accept")} className="h-6 w-6 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center hover:bg-emerald-100"><Check className="h-3 w-3" /></button>
                        <button onClick={() => onDecide(m.id, "decline")} className="h-6 w-6 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center hover:bg-rose-100"><X className="h-3 w-3" /></button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {maintenance.filter(m => m.status === status).length === 0 && (
                <p className="text-xs text-slate-300 text-center py-6">No requests</p>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  AUDIT PAGE                                                             */
/* ---------------------------------------------------------------------- */

function AuditPage({ role, audits, onAdd, onDelete }) {
  return (
    <div className="space-y-5">
      <SectionHeader title="Audit" subtitle="Scheduled and completed asset audits"
        action={<Button size="sm" onClick={onAdd}><Plus className="h-4 w-4" /> Add Audit</Button>} />
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr><Th>Audit</Th><Th>Department</Th><Th>Auditor</Th><Th>Date</Th><Th>Findings</Th><Th>Status</Th><Th className="text-right">Actions</Th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {audits.map(a => (
                <tr key={a.id} className="hover:bg-slate-50/70">
                  <Td className="font-medium text-slate-900">{a.title}</Td>
                  <Td>{a.department}</Td>
                  <Td>{a.auditor}</Td>
                  <Td>{a.date}</Td>
                  <Td>{a.findings > 0 ? <span className="text-amber-600 font-medium">{a.findings} issues</span> : <span className="text-emerald-600">Clean</span>}</Td>
                  <Td><StatusBadge status={a.status} /></Td>
                  <Td className="text-right">
                    <div className="flex justify-end gap-2">
                      <button className="h-7 w-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50"><Pencil className="h-3.5 w-3.5" /></button>
                      {role === "admin" && (
                        <button onClick={() => onDelete(a.id)} className="h-7 w-7 rounded-lg border border-rose-200 flex items-center justify-center text-rose-500 hover:bg-rose-50"><Trash2 className="h-3.5 w-3.5" /></button>
                      )}
                    </div>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  REPORTS PAGE                                                           */
/* ---------------------------------------------------------------------- */

function ReportsPage({ assets, maintenance, bookings }) {
  const s = useAssetStats(assets);
  const maintTrend = [
    { name: "Mar", value: 4 }, { name: "Apr", value: 6 }, { name: "May", value: 3 },
    { name: "Jun", value: 8 }, { name: "Jul", value: maintenance.length },
  ];
  const bookingStats = ["Meeting Rooms", "AV Equipment"].map(t => ({ name: t, value: bookings.filter(b => b.type === t).length }));
  return (
    <div className="space-y-5">
      <SectionHeader title="Reports" subtitle="Export and analyze system-wide data"
        action={
          <div className="flex gap-2">
            <Button size="sm" variant="secondary"><Download className="h-4 w-4" /> Export PDF</Button>
            <Button size="sm" variant="secondary"><FileText className="h-4 w-4" /> Export Excel</Button>
          </div>
        } />
      <div className="grid lg:grid-cols-2 gap-5">
        <Card className="p-5">
          <SectionHeader title="Assets by Department" />
          <BarStat data={s.byDept} color="#2563EB" />
        </Card>
        <Card className="p-5">
          <SectionHeader title="Assets by Category" />
          <DonutChart data={s.byCategory} />
        </Card>
        <Card className="p-5">
          <SectionHeader title="Maintenance Summary" subtitle="Requests logged per month" />
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={maintTrend} margin={{ left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E2E8F0", fontSize: 12 }} />
              <Line type="monotone" dataKey="value" stroke="#F59E0B" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-5">
          <SectionHeader title="Booking Statistics" />
          <BarStat data={bookingStats} color="#0EA5E9" />
        </Card>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  NOTIFICATIONS / SETTINGS / ORG SETUP                                   */
/* ---------------------------------------------------------------------- */

const NOTIF_ICON = { success: CheckCircle2, info: Activity, danger: AlertCircle, warning: Clock };
const NOTIF_TONE = { success: "bg-emerald-50 text-emerald-600", info: "bg-blue-50 text-blue-600", danger: "bg-rose-50 text-rose-600", warning: "bg-amber-50 text-amber-600" };

function NotificationsPage({ notifications }) {
  return (
    <div className="space-y-5">
      <SectionHeader title="Notifications" subtitle="Recent activity across allocations, transfers, maintenance, bookings and audits" />
      <Card className="p-2">
        <div className="divide-y divide-slate-100">
          {notifications.map(n => {
            const Icon = NOTIF_ICON[n.type];
            return (
              <div key={n.id} className="flex items-start gap-3 p-3.5 hover:bg-slate-50/70 rounded-xl">
                <div className={cx("h-9 w-9 rounded-xl flex items-center justify-center shrink-0", NOTIF_TONE[n.type])}><Icon className="h-4 w-4" /></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800">{n.title}</p>
                  <p className="text-xs text-slate-500">{n.message}</p>
                </div>
                <span className="text-xs text-slate-400 shrink-0">{n.time}</span>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

function SettingsPage({ role }) {
  return (
    <div className="space-y-5 max-w-2xl">
      <SectionHeader title="Settings" subtitle="Manage your profile and preferences" />
      <Card className="p-5">
        <div className="flex items-center gap-4 mb-5">
          <div className="h-14 w-14 rounded-full bg-blue-600 text-white flex items-center justify-center text-lg font-semibold">
            {ROLE_NAME[role].split(" ").map(w=>w[0]).join("")}
          </div>
          <div>
            <p className="font-medium text-slate-900">{ROLE_NAME[role]}</p>
            <p className="text-sm text-slate-500">{ROLE_LABEL[role]} · {ROLE_DEPT[role]}</p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div><label className="text-xs text-slate-500">Full Name</label><input defaultValue={ROLE_NAME[role]} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" /></div>
          <div><label className="text-xs text-slate-500">Email</label><input defaultValue={`${ROLE_NAME[role].split(" ")[0].toLowerCase()}@assetflow.io`} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" /></div>
          <div><label className="text-xs text-slate-500">Department</label><input defaultValue={ROLE_DEPT[role]} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" /></div>
          <div><label className="text-xs text-slate-500">Role</label><input disabled defaultValue={ROLE_LABEL[role]} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500" /></div>
        </div>
        <Button className="mt-5" size="sm">Save Changes</Button>
      </Card>
      <Card className="p-5">
        <p className="text-sm font-semibold text-slate-900 mb-3">Notification Preferences</p>
        {["Email notifications", "Push notifications", "Weekly digest"].map(p => (
          <div key={p} className="flex items-center justify-between py-2.5 border-b border-slate-50 last:border-0">
            <span className="text-sm text-slate-600">{p}</span>
            <div className="h-5 w-9 rounded-full bg-blue-600 relative cursor-pointer">
              <div className="absolute right-0.5 top-0.5 h-4 w-4 rounded-full bg-white" />
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}

function OrgSetupPage() {
  return (
    <div className="space-y-5">
      <SectionHeader title="Organization Setup" subtitle="Manage departments, categories and locations" />
      <div className="grid lg:grid-cols-2 gap-5">
        <Card className="p-5">
          <SectionHeader title="Departments" action={<Button size="sm" variant="secondary"><Plus className="h-4 w-4" /> Add</Button>} />
          <div className="space-y-2">
            {DEPARTMENTS.map(d => (
              <div key={d} className="flex items-center justify-between rounded-xl border border-slate-100 px-3.5 py-2.5">
                <span className="text-sm text-slate-700">{d}</span>
                <button className="text-slate-300 hover:text-slate-500"><MoreHorizontal className="h-4 w-4" /></button>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <SectionHeader title="Asset Categories" action={<Button size="sm" variant="secondary"><Plus className="h-4 w-4" /> Add</Button>} />
          <div className="space-y-2">
            {CATEGORIES.map(c => {
              const Icon = CATEGORY_ICON[c];
              return (
                <div key={c} className="flex items-center justify-between rounded-xl border border-slate-100 px-3.5 py-2.5">
                  <span className="flex items-center gap-2.5 text-sm text-slate-700"><Icon className="h-4 w-4 text-blue-600" />{c}</span>
                  <button className="text-slate-300 hover:text-slate-500"><MoreHorizontal className="h-4 w-4" /></button>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  APP ROOT                                                               */
/* ---------------------------------------------------------------------- */

export default function App() {
  const [role, setRole] = useState(null);
  const [active, setActive] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const [assets, setAssets] = useState(initialAssets);
  const [requests, setRequests] = useState(initialRequests);
  const [bookings, setBookings] = useState(initialBookings);
  const [maintenance, setMaintenance] = useState(initialMaintenance);
  const [audits, setAudits] = useState(initialAudits);
  const [notifications] = useState(initialNotifications);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2400); };

  const handleLogin = (r) => { setRole(r); setActive("dashboard"); };
  const handleLogout = () => { setRole(null); };

  const handleRequestAsset = (asset, type) => {
    const id = `REQ-${3300 + requests.length + 10}`;
    setRequests(prev => [{ id, asset: asset.name, type, employee: role === "employee" ? "Neha Kapoor" : "Employee", department: asset.department, status: "Pending Head", requestDate: "2026-07-12", expectedReturn: type === "Transfer" ? "2026-09-01" : "—" }, ...prev]);
    showToast(`${type} request submitted for ${asset.name}`);
  };

  const handleDecideRequest = (id, action) => {
    setRequests(prev => prev.map(r => {
      if (r.id !== id) return r;
      if (r.status === "Pending Head") return { ...r, status: action === "accept" ? "Forwarded to Admin" : "Declined" };
      if (r.status === "Forwarded to Admin") return { ...r, status: action === "accept" ? "Approved" : "Declined" };
      return r;
    }));
    showToast(action === "accept" ? "Request moved forward" : "Request declined");
  };

  const handleDecideMaintenance = (id, action) => {
    setMaintenance(prev => prev.map(m => m.id === id ? { ...m, status: action === "accept" ? "Approved" : "Resolved" } : m));
    showToast(action === "accept" ? "Maintenance request accepted" : "Maintenance request declined");
  };

  const handleNewBooking = (resource) => {
    const id = `BK-${500 + bookings.length + 10}`;
    setBookings(prev => [{ id, resource, type: resource.includes("Room") ? "Meeting Rooms" : "AV Equipment", employee: ROLE_NAME[role], date: "2026-07-17", time: "13:00 – 14:00", status: "Pending" }, ...prev]);
    showToast(`Booking request sent for ${resource}`);
  };

  const handleNewMaintenance = () => {
    const id = `MT-${700 + maintenance.length + 10}`;
    setMaintenance(prev => [{ id, asset: "MacBook Pro 16\"", employee: ROLE_NAME[role], department: ROLE_DEPT[role], priority: "Medium", status: "Pending", description: "Battery draining unusually fast.", date: "2026-07-12" }, ...prev]);
    showToast("Maintenance request submitted");
  };

  const handleAddAudit = () => {
    const id = `AUD-${200 + audits.length + 10}`;
    setAudits(prev => [{ id, title: "New Asset Spot Check", department: ROLE_DEPT[role]?.split(" ")[0] || "General", auditor: ROLE_NAME[role], date: "2026-07-12", status: "Scheduled", findings: 0 }, ...prev]);
    showToast("Audit created");
  };

  const handleDeleteAudit = (id) => {
    setAudits(prev => prev.filter(a => a.id !== id));
    showToast("Audit deleted");
  };

  if (!role) return <LoginScreen onLogin={handleLogin} />;

  const pageProps = { assets, requests, bookings, maintenance, audits, notifications, role };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <Sidebar role={role} active={active} setActive={setActive} collapsed={collapsed} setCollapsed={setCollapsed} />
      <Header role={role} setRole={setRole} collapsed={collapsed} active={active}
        notifCount={notifications.length} onOpenNotif={() => setActive("notifications")} onLogout={handleLogout} />

      <main className={cx("pt-16 transition-all", collapsed ? "pl-[76px]" : "pl-64")}>
        <div className="p-6 max-w-[1400px] mx-auto">
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.15 }}>
              {active === "dashboard" && role === "admin" && <AdminDashboard {...pageProps} />}
              {active === "dashboard" && role === "head" && <HeadDashboard {...pageProps} onDecide={handleDecideMaintenance} />}
              {active === "dashboard" && role === "employee" && <EmployeeDashboard {...pageProps} />}
              {active === "orgsetup" && role === "admin" && <OrgSetupPage />}
              {active === "assets" && <AssetsPage role={role} assets={assets} onRequest={handleRequestAsset} />}
              {active === "allocation" && <AllocationPage requests={requests} onDecide={handleDecideRequest} role={role} />}
              {active === "booking" && <BookingPage bookings={bookings} onBook={handleNewBooking} />}
              {active === "maintenance" && <MaintenancePage role={role} maintenance={maintenance} onDecide={handleDecideMaintenance} onCreate={handleNewMaintenance} />}
              {active === "audit" && <AuditPage role={role} audits={audits} onAdd={handleAddAudit} onDelete={handleDeleteAudit} />}
              {active === "reports" && <ReportsPage assets={assets} maintenance={maintenance} bookings={bookings} />}
              {active === "notifications" && <NotificationsPage notifications={notifications} />}
              {active === "settings" && <SettingsPage role={role} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 bg-slate-900 text-white text-sm px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 z-50">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" /> {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
