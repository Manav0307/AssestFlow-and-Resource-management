import React, { useState, useEffect } from "react";
import {
  LayoutDashboard, Boxes, QrCode, ArrowLeftRight, CalendarClock, Wrench,
  ClipboardCheck, BarChart3, Bell, User, Search, ChevronLeft, ChevronRight,
  Plus, CheckCircle2, XCircle, AlertTriangle, Clock, MapPin, Building2,
  Package, Download, LogOut, Menu, Mail, Lock, Eye, EyeOff,
  Grid3x3, List as ListIcon, ShieldCheck, FileText, Users, Calendar as CalendarIcon,
  ArrowUpRight, ArrowDownRight, MoreHorizontal, Car, Sofa, Cpu, Presentation,
  DoorOpen, ChevronDown, Star, Settings as SettingsIcon, Trash2, Pencil,
  UserCog, Layers, ShieldAlert, Check, X, Gauge, Sparkles, Video
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, RadialBarChart, RadialBar
} from "recharts";

/* ---------------------------------- THEME (BLACK) ---------------------------------- */
const COLORS = {
  bg: "#0A0A0C", card: "#141416", cardAlt: "#1C1C20", border: "#28282E",
  ink: "#F4F4F6", sub: "#8E8E97", primary: "#3B82F6", success: "#22C55E",
  warning: "#F59E0B", danger: "#EF4444", purple: "#A78BFA", teal: "#2DD4BF",
};
const tint = (hex, a = "26") => hex + a;
const CAT_COLORS = [COLORS.primary, COLORS.success, COLORS.warning, COLORS.purple, COLORS.danger, COLORS.teal];

/* ---------------------------------- STORAGE (acts as the "database") ---------------------------------- */
function usePersistentState(key, initial) {
  const [state, setState] = useState(initial);
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        if (window.storage) {
          const res = await window.storage.get(key, false);
          if (alive && res && res.value) setState(JSON.parse(res.value));
        }
      } catch (e) { /* no record yet — keep initial */ }
    })();
    return () => { alive = false; };
    // eslint-disable-next-line
  }, []);
  const update = (updater) => {
    setState((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      (async () => { try { if (window.storage) await window.storage.set(key, JSON.stringify(next), false); } catch (e) { console.error("storage write failed", e); } })();
      return next;
    });
  };
  return [state, update];
}

/* ---------------------------------- ROLES ---------------------------------- */
const ROLES = ["Admin", "Department Head", "Employee", "Auditor"];
const ROLE_COLOR = { Admin: COLORS.purple, "Department Head": COLORS.primary, Employee: COLORS.success, Auditor: COLORS.teal };
const CURRENT_USER = {
  Admin: { name: "Alex Fernandes", initials: "AF", dept: "—", email: "alex.fernandes@assetflow.com" },
  "Department Head": { name: "Priya Shah", initials: "PS", dept: "Engineering", email: "priya.shah@assetflow.com" },
  Employee: { name: "Khushi Bhatt", initials: "KB", dept: "Sales", email: "khushi.bhatt@assetflow.com", id: "EMP011" },
  Auditor: { name: "Meera Iyer", initials: "MI", dept: "—", email: "meera.iyer@assetflow.com" },
};

/* ---------------------------------- STATIC REFERENCE DATA ---------------------------------- */
const DEPARTMENTS = ["Engineering", "Facilities", "Field Ops", "HR", "Sales", "Finance"];
const CATEGORIES = [
  { name: "Electronics", icon: Cpu }, { name: "Furniture", icon: Sofa },
  { name: "Vehicles", icon: Car }, { name: "IT Equipment", icon: Cpu },
  { name: "Meeting Rooms", icon: DoorOpen }, { name: "AV Equipment", icon: Presentation },
];
const EMPLOYEES = [
  { id: "EMP001", name: "Priya Shah", dept: "Engineering", role: "Department Head", email: "priya.shah@assetflow.com", status: "Active" },
  { id: "EMP002", name: "Amit Kumar", dept: "Facilities", role: "Asset Manager", email: "amit.kumar@assetflow.com", status: "Active" },
  { id: "EMP003", name: "Rohan Gupta", dept: "Field Ops", role: "Department Head", email: "rohan.gupta@assetflow.com", status: "Active" },
  { id: "EMP004", name: "Anjali Patel", dept: "HR", role: "Department Head", email: "anjali.patel@assetflow.com", status: "Active" },
  { id: "EMP005", name: "Rahul Mehta", dept: "Sales", role: "Department Head", email: "rahul.mehta@assetflow.com", status: "Active" },
  { id: "EMP006", name: "Neha Sharma", dept: "Finance", role: "Department Head", email: "neha.sharma@assetflow.com", status: "Active" },
  { id: "EMP011", name: "Khushi Bhatt", dept: "Sales", role: "Employee", email: "khushi.bhatt@assetflow.com", status: "Active" },
  { id: "EMP014", name: "Aryan Joshi", dept: "Field Ops", role: "Employee", email: "aryan.joshi@assetflow.com", status: "Active" },
  { id: "EMP040", name: "Khushi Joshi", dept: "Facilities", role: "Employee", email: "khushi.joshi@assetflow.com", status: "Active" },
  { id: "EMP054", name: "Dev Joshi", dept: "Facilities", role: "Employee", email: "dev.joshi@assetflow.com", status: "Active" },
  { id: "EMP063", name: "Khushi Trivedi", dept: "Finance", role: "Employee", email: "khushi.trivedi@assetflow.com", status: "Active" },
  { id: "EMP068", name: "Sneha Shah", dept: "Facilities", role: "Employee", email: "sneha.shah@assetflow.com", status: "Active" },
  { id: "EMP069", name: "Dev Joshi", dept: "Field Ops", role: "Employee", email: "dev.joshi2@assetflow.com", status: "Active" },
  { id: "EMP101", name: "Vivek Bhatt", dept: "Sales", role: "Employee", email: "vivek.bhatt@assetflow.com", status: "Active" },
  { id: "EMP114", name: "Karan Pandya", dept: "HR", role: "Employee", email: "karan.pandya@assetflow.com", status: "Inactive" },
];
const empName = (id) => EMPLOYEES.find((e) => e.id === id)?.name || "—";

const INITIAL_ASSETS = [
  { id: "AF-0019", name: "Dell Latitude 5440", category: "Electronics", dept: "Finance", status: "Allocated", condition: "Fair", location: "Warehouse", purchase: "2022-01-30", warranty: "2025-01-29", holder: "EMP068", health: 80, serial: "SN-88213X", cost: 92000, bookable: false },
  { id: "AF-0004", name: "Innovation Hub", category: "Meeting Rooms", dept: "Sales", status: "Allocated", condition: "Excellent", location: "Warehouse", purchase: "2025-01-11", warranty: "2028-01-11", holder: "EMP004", health: 56, serial: "RM-4471", cost: 410000, bookable: true },
  { id: "AF-0016", name: "Dell 27 Monitor", category: "Electronics", dept: "Field Ops", status: "Allocated", condition: "Poor", location: "Meeting Floor", purchase: "2024-09-01", warranty: "2027-09-01", holder: "EMP054", health: 84, serial: "SN-33012M", cost: 18500, bookable: false },
  { id: "AF-0025", name: "Sony Camera", category: "AV Equipment", dept: "Sales", status: "Allocated", condition: "Good", location: "Reception", purchase: "2025-02-07", warranty: "2028-02-07", holder: "EMP004", health: 92, serial: "SN-77031C", cost: 64000, bookable: true },
  { id: "AF-0102", name: "HP LaserJet Printer", category: "Electronics", dept: "Finance", status: "Allocated", condition: "Good", location: "IT Store", purchase: "2022-07-01", warranty: "2025-06-30", holder: "EMP114", health: 90, serial: "SN-10982P", cost: 27500, bookable: false },
  { id: "AF-0026", name: "BenQ Projector", category: "AV Equipment", dept: "Engineering", status: "Available", condition: "Excellent", location: "Warehouse", purchase: "2024-07-19", warranty: "2027-07-19", holder: null, health: 78, serial: "SN-55210B", cost: 51000, bookable: true },
  { id: "AF-0030", name: "UPS", category: "IT Equipment", dept: "HR", status: "Available", condition: "Excellent", location: "IT Store", purchase: "2025-01-29", warranty: "2028-01-29", holder: null, health: 76, serial: "SN-99201U", cost: 21000, bookable: false },
  { id: "AF-0041", name: "Epson Projector", category: "AV Equipment", dept: "Finance", status: "Available", condition: "Good", location: "Parking", purchase: "2021-08-26", warranty: "2024-08-25", holder: null, health: 80, serial: "SN-40213E", cost: 47000, bookable: true },
  { id: "AF-0002", name: "Standing Desk", category: "Furniture", dept: "Finance", status: "Reserved", condition: "Good", location: "Engineering Lab", purchase: "2022-02-10", warranty: "2025-02-09", holder: null, health: 78, serial: "SN-22014D", cost: 15200, bookable: false },
  { id: "AF-0020", name: "Sony Camera", category: "AV Equipment", dept: "Engineering", status: "Reserved", condition: "Poor", location: "Warehouse", purchase: "2025-01-18", warranty: "2028-01-18", holder: null, health: 83, serial: "SN-77032C", cost: 64000, bookable: true },
  { id: "AF-0008", name: "Toyota Innova", category: "Vehicles", dept: "Sales", status: "Under Maintenance", condition: "Poor", location: "IT Store", purchase: "2023-12-23", warranty: "2026-12-22", holder: null, health: 78, serial: "SN-VEH-088", cost: 1450000, bookable: true },
  { id: "AF-0013", name: "WiFi Router", category: "IT Equipment", dept: "Finance", status: "Under Maintenance", condition: "Fair", location: "Reception", purchase: "2024-10-18", warranty: "2027-10-18", holder: null, health: 62, serial: "SN-13029R", cost: 8200, bookable: false },
  { id: "AF-0018", name: "Wireless Microphone", category: "AV Equipment", dept: "HR", status: "Under Maintenance", condition: "Poor", location: "Engineering Lab", purchase: "2025-01-02", warranty: "2028-01-02", holder: null, health: 80, serial: "SN-18092M", cost: 6400, bookable: true },
  { id: "AF-0001", name: "MacBook Air M3", category: "Electronics", dept: "HR", status: "Lost", condition: "Good", location: "Parking", purchase: "2024-05-21", warranty: "2027-05-21", holder: null, health: 55, serial: "SN-01245A", cost: 118000, bookable: false },
  { id: "AF-0006", name: "Honda City", category: "Vehicles", dept: "Sales", status: "Lost", condition: "Excellent", location: "Sales Cabin", purchase: "2024-10-06", warranty: "2027-10-06", holder: null, health: 71, serial: "SN-VEH-006", cost: 1180000, bookable: false },
  { id: "AF-0009", name: "Forklift", category: "Vehicles", dept: "Sales", status: "Retired", condition: "Good", location: "Meeting Floor", purchase: "2024-11-06", warranty: "2027-11-06", holder: null, health: 58, serial: "SN-VEH-009", cost: 620000, bookable: false },
  { id: "AF-0012", name: "HP LaserJet Printer", category: "Electronics", dept: "HR", status: "Retired", condition: "Excellent", location: "Parking", purchase: "2021-03-21", warranty: "2024-03-20", holder: null, health: 60, serial: "SN-10983P", cost: 27500, bookable: false },
  { id: "AF-0023", name: "Bookshelf", category: "Furniture", dept: "Sales", status: "Allocated", condition: "Fair", location: "IT Store", purchase: "2022-05-03", warranty: "2025-05-02", holder: "EMP011", health: 87, serial: "SN-23048B", cost: 9800, bookable: false },
  { id: "AF-0107", name: "Innovation Hub", category: "Meeting Rooms", dept: "Engineering", status: "Allocated", condition: "Excellent", location: "IT Store", purchase: "2021-12-06", warranty: "2024-12-05", holder: "EMP101", health: 95, serial: "RM-1073", cost: 410000, bookable: true },
  { id: "AF-0106", name: "iPhone 15", category: "Electronics", dept: "Sales", status: "Allocated", condition: "Good", location: "Warehouse", purchase: "2021-12-06", warranty: "2024-12-05", holder: "EMP040", health: 91, serial: "SN-10692I", cost: 79000, bookable: false },
];

const ALLOCATIONS = [
  { id: "AL-003", assetId: "AF-0017", emp: "EMP103", date: "2026-02-03", ret: "2026-08-02", status: "Active" },
  { id: "AL-005", assetId: "AF-0030", emp: "EMP065", date: "2026-05-31", ret: "2026-11-27", status: "Active" },
  { id: "AL-014", assetId: "AF-0002", emp: "EMP111", date: "2026-02-18", ret: "2026-08-17", status: "Active" },
  { id: "AL-027", assetId: "AF-0255", emp: "EMP011", date: "2026-01-29", ret: "2026-07-28", status: "Active" },
  { id: "AL-001", assetId: "AF-0064", emp: "EMP120", date: "2026-06-20", ret: "2026-12-17", status: "Returned" },
  { id: "AL-004", assetId: "AF-0179", emp: "EMP011", date: "2026-06-16", ret: "2026-12-13", status: "Returned" },
];

const RESOURCES = [
  { name: "Innovation Hub", type: "Meeting Room", capacity: 12, icon: DoorOpen },
  { name: "Board Room", type: "Meeting Room", capacity: 8, icon: DoorOpen },
  { name: "Conference Room B", type: "Meeting Room", capacity: 6, icon: DoorOpen },
  { name: "Logitech Rally Bar", type: "AV Equipment", capacity: null, icon: Video },
  { name: "Company SUV", type: "Vehicle", capacity: 6, icon: Car },
];
const SLOTS = ["09:00–10:00", "10:00–11:00", "11:00–12:00", "14:00–15:00", "15:00–16:00", "16:00–17:00"];
const BOOKING_DAYS = ["2026-07-13", "2026-07-14", "2026-07-15"];

const INITIAL_BOOKINGS = [
  { id: "BK-001", resource: "Innovation Hub", dept: "Field Ops", by: "EMP024", date: "2026-07-13", slot: "11:00–12:00", purpose: "Sprint planning" },
  { id: "BK-005", resource: "Innovation Hub", dept: "Sales", by: "EMP011", date: "2026-07-13", slot: "09:00–10:00", purpose: "Client call" },
  { id: "BK-018", resource: "Board Room", dept: "Facilities", by: "EMP005", date: "2026-07-13", slot: "11:00–12:00", purpose: "Vendor review" },
  { id: "BK-025", resource: "Logitech Rally Bar", dept: "Field Ops", by: "EMP113", date: "2026-07-13", slot: "09:00–10:00", purpose: "Town hall" },
  { id: "BK-034", resource: "Logitech Rally Bar", dept: "Facilities", by: "EMP006", date: "2026-07-14", slot: "14:00–15:00", purpose: "Board sync" },
  { id: "BK-036", resource: "Innovation Hub", dept: "HR", by: "EMP004", date: "2026-07-14", slot: "09:00–10:00", purpose: "Onboarding" },
  { id: "BK-045", resource: "Conference Room B", dept: "HR", by: "EMP069", date: "2026-07-14", slot: "15:00–16:00", purpose: "1:1s" },
  { id: "BK-050", resource: "Company SUV", dept: "Sales", by: "EMP101", date: "2026-07-15", slot: "10:00–11:00", purpose: "Client site visit" },
];

const INITIAL_MAINTENANCE = [
  { id: "MR-002", assetId: "AF-0150", issue: "Cleaning", priority: "Medium", status: "Pending", raisedBy: "EMP011" },
  { id: "MR-019", assetId: "AF-0142", issue: "Broken wheel", priority: "Critical", status: "Pending", raisedBy: "EMP014" },
  { id: "MR-013", assetId: "AF-0122", issue: "Firmware update", priority: "High", status: "Pending", raisedBy: "EMP001" },
  { id: "MR-003", assetId: "AF-0208", issue: "Network failure", priority: "Critical", status: "Approved", raisedBy: "EMP004" },
  { id: "MR-008", assetId: "AF-0122", issue: "Cleaning", priority: "High", status: "Approved", raisedBy: "EMP011" },
  { id: "MR-005", assetId: "AF-0056", issue: "Broken wheel", priority: "Low", status: "In Progress", raisedBy: "EMP001" },
  { id: "MR-007", assetId: "AF-0273", issue: "Screen damage", priority: "High", status: "In Progress", raisedBy: "EMP011" },
  { id: "MR-018", assetId: "AF-0232", issue: "Broken wheel", priority: "Critical", status: "Resolved", raisedBy: "EMP001" },
  { id: "MR-020", assetId: "AF-0271", issue: "Cleaning", priority: "Medium", status: "Resolved", raisedBy: "EMP011" },
];

// type: "Allocation" -> routes to Department Head only. "Transfer" -> routes to Admin only.
const INITIAL_ASSET_REQUESTS = [
  { id: "AR-001", assetId: "AF-0026", emp: "EMP014", dept: "Field Ops", type: "Allocation", status: "Pending" },
  { id: "AR-002", assetId: "AF-0030", emp: "EMP063", dept: "Finance", type: "Allocation", status: "Pending" },
  { id: "AR-003", assetId: "AF-0019", emp: "EMP011", dept: "Sales", type: "Transfer", status: "Pending" },
  { id: "AR-004", assetId: "AF-0004", emp: "EMP101", dept: "Sales", type: "Transfer", status: "Declined" },
  { id: "AR-005", assetId: "AF-0041", emp: "EMP069", dept: "Field Ops", type: "Allocation", status: "Approved" },
];

const NOTIFICATIONS = [
  { id: 1, title: "Allocation Approved", detail: "AF-0019 → Sneha Shah", type: "Allocation Approved", time: "12 min ago" },
  { id: 2, title: "Transfer Request", detail: "AF-0004 requested by Khushi Bhatt", type: "Transfer Request", time: "40 min ago" },
  { id: 3, title: "Maintenance Request", detail: "MR-019 marked Critical", type: "Maintenance Request", time: "1 hr ago" },
  { id: 4, title: "Booking Request", detail: "Board Room booked by Rahul Mehta", type: "Booking Request", time: "2 hr ago" },
  { id: 5, title: "Audit Updates", detail: "Q3 Facilities cycle 78% complete", type: "Audit Updates", time: "3 hr ago" },
  { id: 6, title: "Overdue Return Alert", detail: "AF-0255 was due yesterday", type: "Allocation Approved", time: "1 day ago" },
];

const AUDIT_FLAGS = [
  { asset: "AF-0142", auditor: "Meera Iyer", finding: "Missing", location: "Engineering Lab" },
  { asset: "AF-0038", auditor: "Amit Kumar", finding: "Damaged", location: "Warehouse" },
  { asset: "AF-0088", auditor: "Meera Iyer", finding: "Missing", location: "Warehouse" },
  { asset: "AF-0166", auditor: "Priya Shah", finding: "Damaged", location: "Meeting Floor" },
];

const STATUS_COLOR = {
  Available: COLORS.success, Allocated: COLORS.primary, Reserved: COLORS.purple,
  "Under Maintenance": COLORS.warning, Lost: COLORS.danger, Retired: COLORS.sub, Disposed: "#52525B",
  Pending: COLORS.warning, Approved: COLORS.primary, "In Progress": COLORS.purple, Resolved: COLORS.success,
  Declined: COLORS.danger, Active: COLORS.success, Inactive: COLORS.sub,
};
const PRIORITY_COLOR = { Low: COLORS.sub, Medium: COLORS.primary, High: COLORS.warning, Critical: COLORS.danger };

/* ---------------------------------- PERMISSIONS ---------------------------------- */
const CAN = {
  manageOrgSetup: (r) => r === "Admin",
  editAssets: (r) => r === "Admin",
  decideMaintenance: (r) => r === "Admin" || r === "Department Head",
  auditAccess: (r) => r === "Admin" || r === "Department Head" || r === "Auditor",
  auditDelete: (r) => r === "Admin",
};

const NAV = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["Admin", "Department Head", "Employee", "Auditor"] },
  { key: "orgsetup", label: "Organization Setup", icon: UserCog, roles: ["Admin"] },
  { key: "directory", label: "Assets", icon: Boxes, roles: ["Admin", "Department Head", "Employee", "Auditor"] },
  { key: "allocation", label: "Allocation & Transfer", icon: ArrowLeftRight, roles: ["Admin"] },
  { key: "booking", label: "Resource Booking", icon: CalendarClock, roles: ["Admin", "Department Head", "Employee"] },
  { key: "maintenance", label: "Maintenance", icon: Wrench, roles: ["Admin", "Department Head", "Employee"] },
  { key: "audit", label: "Audit", icon: ClipboardCheck, roles: ["Admin", "Department Head", "Auditor"] },
  { key: "reports", label: "Reports", icon: BarChart3, roles: ["Admin", "Department Head", "Employee", "Auditor"] },
  { key: "notifications", label: "Notifications", icon: Bell, roles: ["Admin", "Department Head", "Employee", "Auditor"] },
  { key: "settings", label: "Settings", icon: SettingsIcon, roles: ["Admin", "Department Head", "Employee", "Auditor"] },
];

/* ---------------------------------- PRIMITIVES ---------------------------------- */
function Badge({ label, color }) {
  const c = color || COLORS.sub;
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold" style={{ color: c, background: tint(c, "1F") }}>
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: c }} />
      {label}
    </span>
  );
}
function RoleBadge({ role }) { return <Badge label={role} color={ROLE_COLOR[role]} />; }
function Card({ children, className = "", style, ...rest }) {
  return (
    <div className={`rounded-2xl border ${className}`}
      style={{ background: COLORS.card, borderColor: COLORS.border, boxShadow: "0 1px 2px rgba(0,0,0,0.3), 0 12px 28px -14px rgba(0,0,0,0.6)", ...style }} {...rest}>
      {children}
    </div>
  );
}
function KpiCard({ label, value, delta, deltaUp, icon: Icon, accent }) {
  return (
    <Card className="p-5 hover:-translate-y-0.5 transition-transform duration-200">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide uppercase" style={{ color: COLORS.sub }}>{label}</p>
          <p className="text-2xl font-bold mt-2" style={{ color: COLORS.ink, letterSpacing: "-0.02em" }}>{value}</p>
          {delta && (
            <div className="flex items-center gap-1 mt-2 text-xs font-semibold" style={{ color: deltaUp ? COLORS.success : COLORS.danger }}>
              {deltaUp ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}{delta}
            </div>
          )}
        </div>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: tint(accent, "1C") }}>
          <Icon size={18} style={{ color: accent }} />
        </div>
      </div>
    </Card>
  );
}
function SectionTitle({ eyebrow, title, action }) {
  return (
    <div className="flex items-end justify-between mb-4 flex-wrap gap-2">
      <div>
        {eyebrow && <p className="text-xs font-semibold tracking-wide uppercase mb-1" style={{ color: COLORS.primary }}>{eyebrow}</p>}
        <h2 className="text-lg font-bold" style={{ color: COLORS.ink }}>{title}</h2>
      </div>
      {action}
    </div>
  );
}
function EmptyState({ icon: Icon, title, sub }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4" style={{ background: tint(COLORS.primary, "1C") }}>
        <Icon size={22} style={{ color: COLORS.primary }} />
      </div>
      <p className="font-semibold" style={{ color: COLORS.ink }}>{title}</p>
      <p className="text-sm mt-1" style={{ color: COLORS.sub }}>{sub}</p>
    </div>
  );
}
function CircularHealth({ value, size = 96 }) {
  const r = (size - 12) / 2, c = 2 * Math.PI * r;
  const color = value >= 75 ? COLORS.success : value >= 50 ? COLORS.warning : COLORS.danger;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke={COLORS.cardAlt} strokeWidth="8" fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth="8" fill="none"
          strokeDasharray={c} strokeDashoffset={c - (value / 100) * c} strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`} style={{ transition: "stroke-dashoffset 1s ease" }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xl font-bold" style={{ color: COLORS.ink }}>{value}</span>
        <span className="text-[10px] font-medium" style={{ color: COLORS.sub }}>HEALTH</span>
      </div>
    </div>
  );
}
function FakeQR({ seed = "AF-0019", size = 92 }) {
  const cells = 9;
  let h = 0; for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const rnd = () => { h = (h * 1103515245 + 12345) >>> 0; return (h >>> 8) % 100; };
  const cell = size / cells;
  const boxes = [];
  for (let y = 0; y < cells; y++) for (let x = 0; x < cells; x++) {
    const finder = (x < 3 && y < 3) || (x > cells - 4 && y < 3) || (x < 3 && y > cells - 4);
    if (finder) continue;
    if (rnd() > 52) boxes.push(<rect key={`${x}-${y}`} x={x * cell} y={y * cell} width={cell} height={cell} fill={COLORS.ink} />);
  }
  const finderMark = (fx, fy) => (
    <g key={`f-${fx}-${fy}`}>
      <rect x={fx * cell} y={fy * cell} width={cell * 3} height={cell * 3} fill="none" stroke={COLORS.ink} strokeWidth={cell * 0.35} />
      <rect x={(fx + 1) * cell} y={(fy + 1) * cell} width={cell} height={cell} fill={COLORS.ink} />
    </g>
  );
  return (
    <svg width={size} height={size} className="rounded-lg" style={{ background: COLORS.cardAlt }}>
      {boxes}{finderMark(0, 0)}{finderMark(cells - 3, 0)}{finderMark(0, cells - 3)}
    </svg>
  );
}
function AcceptDecline({ onAccept, onDecline, acceptLabel = "Accept", declineLabel = "Decline" }) {
  return (
    <div className="flex items-center gap-1.5 shrink-0">
      <button onClick={onAccept} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-white" style={{ background: COLORS.success }}>
        <Check size={12} />{acceptLabel}
      </button>
      <button onClick={onDecline} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold" style={{ background: tint(COLORS.danger, "1C"), color: COLORS.danger }}>
        <X size={12} />{declineLabel}
      </button>
    </div>
  );
}
const inputStyle = { background: COLORS.cardAlt, borderColor: COLORS.border, color: COLORS.ink };

/* ---------------------------------- LOGIN ---------------------------------- */
function LoginScreen({ onLogin }) {
  const [showPw, setShowPw] = useState(false);
  const [role, setRole] = useState("Admin");
  const u = CURRENT_USER[role];
  return (
    <div className="min-h-screen w-full flex" style={{ background: COLORS.bg }}>
      <div className="hidden lg:flex w-1/2 relative overflow-hidden items-center justify-center"
        style={{ background: `linear-gradient(160deg, #101014 0%, #05050a 100%)`, borderRight: `1px solid ${COLORS.border}` }}>
        <div className="absolute inset-0 opacity-[0.08]"
          style={{ backgroundImage: `radial-gradient(circle at 2px 2px, ${COLORS.primary} 1px, transparent 0)`, backgroundSize: "28px 28px" }} />
        <div className="relative z-10 px-16 max-w-md">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-8 border" style={{ background: tint(COLORS.primary, "1C"), borderColor: COLORS.border }}>
            <Boxes size={22} style={{ color: COLORS.primary }} />
          </div>
          <h1 className="text-3xl font-bold leading-tight mb-4" style={{ color: COLORS.ink, letterSpacing: "-0.02em" }}>Every asset, one source of truth.</h1>
          <p className="leading-relaxed" style={{ color: COLORS.sub }}>Role-based workflows for admins, department heads, employees, and auditors — with real approval chains and live persistence.</p>
          <div className="mt-12 grid grid-cols-3 gap-6">
            {[["300+", "Assets tracked"], ["6", "Departments"], ["4", "Access roles"]].map(([v, l]) => (
              <div key={l}><p className="text-2xl font-bold" style={{ color: COLORS.ink }}>{v}</p><p className="text-xs mt-1" style={{ color: COLORS.sub }}>{l}</p></div>
            ))}
          </div>
        </div>
      </div>
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: COLORS.primary }}><Boxes size={18} color="white" /></div>
            <span className="font-bold text-lg" style={{ color: COLORS.ink }}>AssetFlow</span>
          </div>
          <h2 className="text-2xl font-bold" style={{ color: COLORS.ink }}>Welcome back</h2>
          <p className="text-sm mt-1.5" style={{ color: COLORS.sub }}>Sign in to your AssetFlow workspace.</p>

          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl mt-6" style={{ background: COLORS.cardAlt }}>
            {ROLES.map((r) => (
              <button key={r} onClick={() => setRole(r)} className="text-xs font-semibold py-2 rounded-lg transition-colors"
                style={{ background: role === r ? COLORS.card : "transparent", color: role === r ? ROLE_COLOR[r] : COLORS.sub, border: role === r ? `1px solid ${COLORS.border}` : "1px solid transparent" }}>
                {r}
              </button>
            ))}
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-semibold" style={{ color: COLORS.ink }}>Email</label>
              <div className="mt-1.5 flex items-center gap-2 px-3.5 py-2.5 rounded-xl border" style={{ borderColor: COLORS.border, background: COLORS.cardAlt }}>
                <Mail size={16} style={{ color: COLORS.sub }} />
                <input readOnly value={u.email} className="w-full text-sm outline-none bg-transparent" style={{ color: COLORS.ink }} />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold" style={{ color: COLORS.ink }}>Password</label>
              <div className="mt-1.5 flex items-center gap-2 px-3.5 py-2.5 rounded-xl border" style={{ borderColor: COLORS.border, background: COLORS.cardAlt }}>
                <Lock size={16} style={{ color: COLORS.sub }} />
                <input type={showPw ? "text" : "password"} defaultValue="••••••••••" className="w-full text-sm outline-none bg-transparent" style={{ color: COLORS.ink }} />
                <button onClick={() => setShowPw(!showPw)}>{showPw ? <EyeOff size={15} style={{ color: COLORS.sub }} /> : <Eye size={15} style={{ color: COLORS.sub }} />}</button>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2" style={{ color: COLORS.sub }}><input type="checkbox" defaultChecked className="rounded" /> Remember me</label>
              <button className="font-semibold" style={{ color: COLORS.primary }}>Forgot password?</button>
            </div>
            <button onClick={() => onLogin(role)} className="w-full py-2.5 rounded-xl text-white text-sm font-semibold shadow-sm hover:opacity-90 transition"
              style={{ background: COLORS.primary }}>Sign in as {role}</button>
            <p className="text-center text-xs" style={{ color: COLORS.sub }}>
              New employee? <span className="font-semibold" style={{ color: COLORS.primary }}>Create an account</span> — role is assigned by your admin.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- ADMIN DASHBOARD ---------------------------------- */
function AdminDashboard({ goto, assets, maintenanceList, assetRequests, bookings }) {
  const byCategory = CATEGORIES.map((c) => ({ name: c.name, value: assets.filter((a) => a.category === c.name).length })).filter(x => x.value);
  const byDept = DEPARTMENTS.map((d) => ({ name: d, value: assets.filter((a) => a.dept === d).length }));
  const statusDist = Object.keys(STATUS_COLOR).filter(s => assets.some(a => a.status === s)).map((s) => ({ name: s, value: assets.filter((a) => a.status === s).length }));
  const pendingTransfers = assetRequests.filter(r => r.type === "Transfer" && r.status === "Pending");
  const pendingRequests = [...pendingTransfers, ...maintenanceList.filter(m => m.status === "Pending")];

  const kpis = [
    { label: "Total Assets", value: assets.length, delta: "+12 this month", up: true, icon: Boxes, accent: COLORS.primary },
    { label: "Available Assets", value: assets.filter(a => a.status === "Available").length, delta: "Ready to allocate", up: true, icon: CheckCircle2, accent: COLORS.success },
    { label: "Allocated Assets", value: assets.filter(a => a.status === "Allocated").length, delta: "+3 today", up: true, icon: Users, accent: COLORS.primary },
    { label: "Under Maintenance", value: assets.filter(a => a.status === "Under Maintenance").length, delta: "2 overdue", up: false, icon: Wrench, accent: COLORS.warning },
    { label: "Pending Transfers", value: pendingTransfers.length, delta: "Needs your approval", up: false, icon: ArrowLeftRight, accent: COLORS.danger },
    { label: "Active Bookings", value: bookings.length, delta: "This week", up: true, icon: CalendarClock, accent: COLORS.purple },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: COLORS.ink, letterSpacing: "-0.02em" }}>Good morning, Alex</h1>
          <p className="text-sm mt-1" style={{ color: COLORS.sub }}>Full system overview — every module, every department.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => goto("directory")} className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold text-white" style={{ background: COLORS.primary }}><Plus size={15} /> Register Asset</button>
          <button onClick={() => goto("allocation")} className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold border" style={{ borderColor: COLORS.border, color: COLORS.ink }}><ArrowLeftRight size={15} /> Allocate</button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {kpis.map((k) => <KpiCard key={k.label} label={k.label} value={k.value} delta={k.delta} deltaUp={k.up} icon={k.icon} accent={k.accent} />)}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <Card className="p-5">
          <SectionTitle title="Assets by Category" />
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={byCategory} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={3} stroke={COLORS.card} strokeWidth={2}>
                {byCategory.map((_, i) => <Cell key={i} fill={CAT_COLORS[i % CAT_COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: COLORS.cardAlt, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.ink }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mt-2">
            {byCategory.map((c, i) => (
              <div key={c.name} className="flex items-center gap-1.5 text-xs" style={{ color: COLORS.sub }}>
                <span className="w-2 h-2 rounded-full" style={{ background: CAT_COLORS[i % CAT_COLORS.length] }} />{c.name}
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <SectionTitle title="Assets by Department" />
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={byDept} margin={{ left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: COLORS.sub }} interval={0} angle={-20} textAnchor="end" height={50} />
              <YAxis tick={{ fontSize: 11, fill: COLORS.sub }} />
              <Tooltip cursor={{ fill: tint(COLORS.primary, "14") }} contentStyle={{ background: COLORS.cardAlt, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.ink }} />
              <Bar dataKey="value" fill={COLORS.primary} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-5">
          <SectionTitle title="Asset Status Distribution" />
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={statusDist} layout="vertical" margin={{ left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10, fill: COLORS.sub }} />
              <YAxis type="category" dataKey="name" width={110} tick={{ fontSize: 11, fill: COLORS.sub }} />
              <Tooltip cursor={{ fill: tint(COLORS.primary, "14") }} contentStyle={{ background: COLORS.cardAlt, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.ink }} />
              <Bar dataKey="value" radius={[0, 6, 6, 0]}>{statusDist.map((d, i) => <Cell key={i} fill={STATUS_COLOR[d.name] || COLORS.primary} />)}</Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-5">
        <Card className="p-5">
          <SectionTitle title="Recent Activities" />
          <div className="space-y-4">
            {[["Asset AF-0019 allocated to Sneha Shah", "12 min ago", CheckCircle2, COLORS.success], ["Maintenance MR-003 approved", "48 min ago", Wrench, COLORS.warning], ["Booking BK-034 confirmed — Rally Bar", "1 hr ago", CalendarClock, COLORS.primary], ["Audit cycle Q3-Facilities started", "3 hr ago", ClipboardCheck, COLORS.purple]].map(([t, ti, Icon, c]) => (
              <div key={t} className="flex gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: tint(c, "1C") }}><Icon size={14} style={{ color: c }} /></div>
                <div><p className="text-sm font-medium" style={{ color: COLORS.ink }}>{t}</p><p className="text-xs mt-0.5" style={{ color: COLORS.sub }}>{ti}</p></div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <SectionTitle title="Latest Notifications" action={<button onClick={() => goto("notifications")} className="text-xs font-semibold" style={{ color: COLORS.primary }}>View all</button>} />
          <div className="space-y-4">
            {NOTIFICATIONS.slice(0, 4).map((n) => (
              <div key={n.id} className="flex gap-3 items-start">
                <Bell size={14} className="mt-0.5 shrink-0" style={{ color: COLORS.primary }} />
                <div><p className="text-sm font-medium" style={{ color: COLORS.ink }}>{n.title}</p><p className="text-xs mt-0.5" style={{ color: COLORS.sub }}>{n.detail}</p></div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <SectionTitle title="Upcoming Maintenance" />
          <div className="space-y-3">
            {maintenanceList.filter(m => m.status !== "Resolved").slice(0, 4).map((m) => (
              <div key={m.id} className="flex items-center justify-between">
                <div><p className="text-sm font-medium" style={{ color: COLORS.ink }}>{m.assetId}</p><p className="text-xs" style={{ color: COLORS.sub }}>{m.issue}</p></div>
                <Badge label={m.priority} color={PRIORITY_COLOR[m.priority]} />
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <SectionTitle title="Pending Requests" action={<button onClick={() => goto("maintenance")} className="text-xs font-semibold" style={{ color: COLORS.primary }}>Review</button>} />
          {pendingRequests.length === 0 ? <p className="text-sm" style={{ color: COLORS.sub }}>All caught up.</p> : (
            <div className="space-y-3">
              {pendingRequests.slice(0, 4).map((r) => (
                <div key={r.id} className="flex items-center justify-between">
                  <div><p className="text-sm font-medium" style={{ color: COLORS.ink }}>{r.assetId}</p><p className="text-xs" style={{ color: COLORS.sub }}>{r.type || r.issue}</p></div>
                  <Badge label="Pending" color={COLORS.warning} />
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

/* ---------------------------------- DEPARTMENT HEAD DASHBOARD ---------------------------------- */
function DeptHeadDashboard({ assets, assetRequests, onAssetRequestAction, maintenanceList, onMaintenanceAction }) {
  const me = CURRENT_USER["Department Head"];
  const deptAssets = assets.filter((a) => a.dept === me.dept);
  const pendingAssetReq = assetRequests.filter((r) => r.dept === me.dept && r.type === "Allocation" && r.status === "Pending");
  const pendingMaint = maintenanceList.filter((m) => m.status === "Pending" && EMPLOYEES.find(e => e.id === m.raisedBy)?.dept === me.dept);
  const recent = [...assetRequests.filter(r => r.dept === me.dept), ...maintenanceList.filter(m => EMPLOYEES.find(e => e.id === m.raisedBy)?.dept === me.dept)].slice(-5).reverse();

  const stats = [
    { label: "Department Assets", value: deptAssets.length, icon: Boxes, accent: COLORS.primary },
    { label: "Allocated", value: deptAssets.filter(a => a.status === "Allocated").length, icon: Users, accent: COLORS.purple },
    { label: "Available", value: deptAssets.filter(a => a.status === "Available").length, icon: CheckCircle2, accent: COLORS.success },
    { label: "Pending Approvals", value: pendingAssetReq.length + pendingMaint.length, icon: Clock, accent: COLORS.warning },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: COLORS.ink, letterSpacing: "-0.02em" }}>Welcome, {me.name}</h1>
        <p className="text-sm mt-1" style={{ color: COLORS.sub }}>{me.dept} department — allocation requests are decided by you directly.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{stats.map((s) => <KpiCard key={s.label} label={s.label} value={s.value} icon={s.icon} accent={s.accent} />)}</div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card className="p-5">
          <SectionTitle title="Pending Asset Requests" eyebrow="Allocation · Employee → You" />
          {pendingAssetReq.length === 0 ? <EmptyState icon={Boxes} title="No pending requests" sub="New employee allocation requests will appear here." /> : (
            <div className="space-y-3">
              {pendingAssetReq.map((r) => (
                <div key={r.id} className="flex items-center justify-between p-3 rounded-xl border" style={{ borderColor: COLORS.border }}>
                  <div><p className="text-sm font-semibold" style={{ color: COLORS.ink }}>{r.assetId} · {r.type}</p><p className="text-xs" style={{ color: COLORS.sub }}>Requested by {empName(r.emp)}</p></div>
                  <AcceptDecline onAccept={() => onAssetRequestAction(r.id, "Approved")} onDecline={() => onAssetRequestAction(r.id, "Declined")} />
                </div>
              ))}
            </div>
          )}
        </Card>
        <Card className="p-5">
          <SectionTitle title="Pending Maintenance Requests" />
          {pendingMaint.length === 0 ? <EmptyState icon={Wrench} title="No pending requests" sub="Maintenance requests from your team show up here." /> : (
            <div className="space-y-3">
              {pendingMaint.map((m) => (
                <div key={m.id} className="flex items-center justify-between p-3 rounded-xl border" style={{ borderColor: COLORS.border }}>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: COLORS.ink }}>{m.assetId} <span className="font-normal" style={{ color: COLORS.sub }}>· {m.issue}</span></p>
                    <div className="flex items-center gap-2 mt-1"><span className="text-xs" style={{ color: COLORS.sub }}>Raised by {empName(m.raisedBy)}</span><Badge label={m.priority} color={PRIORITY_COLOR[m.priority]} /></div>
                  </div>
                  <AcceptDecline onAccept={() => onMaintenanceAction(m.id, "Approved")} onDecline={() => onMaintenanceAction(m.id, "Declined")} />
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card className="p-5">
          <SectionTitle title="Department Statistics" />
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={CATEGORIES.map(c => ({ name: c.name, value: deptAssets.filter(a => a.category === c.name).length })).filter(d => d.value)}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: COLORS.sub }} interval={0} angle={-20} textAnchor="end" height={50} />
              <YAxis tick={{ fontSize: 11, fill: COLORS.sub }} />
              <Tooltip cursor={{ fill: tint(COLORS.primary, "14") }} contentStyle={{ background: COLORS.cardAlt, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.ink }} />
              <Bar dataKey="value" fill={COLORS.primary} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-5">
          <SectionTitle title="Recent Requests" />
          <div className="space-y-3">
            {recent.map((r, i) => (
              <div key={r.id + i} className="flex items-center justify-between text-sm">
                <div><p className="font-medium" style={{ color: COLORS.ink }}>{r.assetId}</p><p className="text-xs" style={{ color: COLORS.sub }}>{r.type || r.issue}</p></div>
                <Badge label={r.status} color={STATUS_COLOR[r.status] || COLORS.warning} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ---------------------------------- EMPLOYEE DASHBOARD ---------------------------------- */
function EmployeeDashboardPage({ goto, assets, assetRequests, maintenanceList, bookings }) {
  const me = CURRENT_USER.Employee;
  const myAssets = assets.filter((a) => a.holder === me.id);
  const myBookings = bookings.filter((b) => b.by === me.id);
  const myAssetReqs = assetRequests.filter((r) => r.emp === me.id);
  const myMaint = maintenanceList.filter((m) => m.raisedBy === me.id);
  const allRequests = [...myAssetReqs.map(r => ({ ...r, kind: "Asset" })), ...myMaint.map(m => ({ ...m, kind: "Maintenance" }))];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: COLORS.ink, letterSpacing: "-0.02em" }}>Hi, {me.name}</h1>
        <p className="text-sm mt-1" style={{ color: COLORS.sub }}>A quick look at what's yours, {me.dept}.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[["Browse Assets", Plus, "directory"], ["Book Resource", CalendarClock, "booking"], ["Raise Maintenance Request", Wrench, "maintenance"]].map(([l, Icon, page]) => (
          <button key={l} onClick={() => goto(page)} className="flex items-center gap-3 p-4 rounded-2xl border hover:-translate-y-0.5 transition-transform" style={{ borderColor: COLORS.border, background: COLORS.card }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: tint(COLORS.primary, "1C") }}><Icon size={16} style={{ color: COLORS.primary }} /></div>
            <span className="text-sm font-semibold" style={{ color: COLORS.ink }}>{l}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card className="p-5">
          <SectionTitle title="My Assets" />
          {myAssets.length === 0 ? <EmptyState icon={Boxes} title="No assets assigned" sub="Anything allocated to you will show up here." /> : (
            <div className="space-y-3">
              {myAssets.map((a) => (
                <div key={a.id} className="flex items-center justify-between">
                  <div><p className="text-sm font-medium" style={{ color: COLORS.ink }}>{a.name}</p><p className="text-xs" style={{ color: COLORS.sub }}>{a.id}</p></div>
                  <Badge label={a.status} color={STATUS_COLOR[a.status]} />
                </div>
              ))}
            </div>
          )}
        </Card>
        <Card className="p-5">
          <SectionTitle title="My Resource Bookings" />
          {myBookings.length === 0 ? <EmptyState icon={CalendarClock} title="No bookings yet" sub="Book a room or device from Resource Booking." /> : (
            <div className="space-y-3">
              {myBookings.map((b) => (
                <div key={b.id} className="flex items-center justify-between">
                  <div><p className="text-sm font-medium" style={{ color: COLORS.ink }}>{b.resource}</p><p className="text-xs" style={{ color: COLORS.sub }}>{b.date} · {b.slot}</p></div>
                  <Badge label="Upcoming" color={COLORS.purple} />
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <Card className="p-5">
        <SectionTitle title="My Requests & Status" />
        {allRequests.length === 0 ? <EmptyState icon={ClipboardCheck} title="No requests yet" sub="Asset and maintenance requests you raise will be tracked here." /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr style={{ background: COLORS.cardAlt }}>{["Type", "Asset", "Detail", "Status"].map(h => <th key={h} className="text-left px-3 py-2.5 text-xs font-semibold uppercase" style={{ color: COLORS.sub }}>{h}</th>)}</tr></thead>
              <tbody>
                {allRequests.map((r, i) => (
                  <tr key={r.id + i} className="border-t" style={{ borderColor: COLORS.border }}>
                    <td className="px-3 py-2.5" style={{ color: COLORS.sub }}>{r.kind}</td>
                    <td className="px-3 py-2.5 font-medium" style={{ color: COLORS.ink }}>{r.assetId}</td>
                    <td className="px-3 py-2.5" style={{ color: COLORS.sub }}>{r.type || r.issue}</td>
                    <td className="px-3 py-2.5"><Badge label={r.status} color={STATUS_COLOR[r.status] || COLORS.warning} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Card className="p-5">
        <SectionTitle title="Recent Notifications" />
        <div className="space-y-3">
          {NOTIFICATIONS.slice(0, 4).map((n) => (
            <div key={n.id} className="flex gap-3 items-start">
              <Bell size={14} className="mt-0.5 shrink-0" style={{ color: COLORS.primary }} />
              <div><p className="text-sm font-medium" style={{ color: COLORS.ink }}>{n.title}</p><p className="text-xs mt-0.5" style={{ color: COLORS.sub }}>{n.detail} · {n.time}</p></div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ---------------------------------- AUDITOR DASHBOARD ---------------------------------- */
function AuditorDashboard({ goto }) {
  const me = CURRENT_USER.Auditor;
  const cycles = [
    { name: "Q3 — Facilities", progress: 78, due: "2026-07-20" },
    { name: "Q3 — Sales Floor", progress: 42, due: "2026-07-25" },
    { name: "Q2 — Engineering (closed)", progress: 100, due: "2026-06-10" },
  ];
  const kpis = [
    { label: "Assigned Cycles", value: "3", icon: ClipboardCheck, accent: COLORS.teal },
    { label: "Verified Today", value: "18", icon: CheckCircle2, accent: COLORS.success, delta: "+18", up: true },
    { label: "Discrepancies Flagged", value: AUDIT_FLAGS.length, icon: AlertTriangle, accent: COLORS.warning },
    { label: "Compliance Score", value: "91%", icon: ShieldCheck, accent: COLORS.purple, delta: "+2.1%", up: true },
  ];
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: COLORS.ink, letterSpacing: "-0.02em" }}>Welcome, {me.name}</h1>
          <p className="text-sm mt-1" style={{ color: COLORS.sub }}>Your assigned audit cycles and flagged discrepancies.</p>
        </div>
        <button onClick={() => goto("audit")} className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold text-white" style={{ background: COLORS.teal }}><Plus size={15} /> Add Audit</button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{kpis.map((k) => <KpiCard key={k.label} {...k} />)}</div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card className="p-5">
          <SectionTitle title="Assigned Audit Cycles" />
          <div className="space-y-4">
            {cycles.map((c) => (
              <div key={c.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-sm font-medium" style={{ color: COLORS.ink }}>{c.name}</p>
                  <span className="text-xs font-semibold" style={{ color: c.progress === 100 ? COLORS.success : COLORS.teal }}>{c.progress}%</span>
                </div>
                <div className="w-full h-2 rounded-full" style={{ background: COLORS.cardAlt }}>
                  <div className="h-2 rounded-full" style={{ width: `${c.progress}%`, background: c.progress === 100 ? COLORS.success : COLORS.teal }} />
                </div>
                <p className="text-[11px] mt-1" style={{ color: COLORS.sub }}>Due {c.due}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <SectionTitle title="Recently Flagged" />
          <div className="space-y-3">
            {AUDIT_FLAGS.map((f) => (
              <div key={f.asset} className="flex items-center justify-between">
                <div><p className="text-sm font-medium" style={{ color: COLORS.ink }}>{f.asset}</p><p className="text-xs" style={{ color: COLORS.sub }}>{f.location}</p></div>
                <Badge label={f.finding} color={f.finding === "Missing" ? COLORS.danger : COLORS.warning} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ---------------------------------- ORGANIZATION SETUP (Admin only) ---------------------------------- */
function OrgSetup() {
  const [tab, setTab] = useState("dept");
  const tabs = [["dept", "Department Management", Building2], ["cat", "Asset Category Management", Layers], ["emp", "Employee Directory", Users]];
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold" style={{ color: COLORS.ink, letterSpacing: "-0.02em" }}>Organization Setup</h1><p className="text-sm mt-1" style={{ color: COLORS.sub }}>Master data everything else depends on. Admin only.</p></div>
      <div className="flex gap-2 flex-wrap">
        {tabs.map(([k, l, Icon]) => (
          <button key={k} onClick={() => setTab(k)} className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold border"
            style={{ borderColor: tab === k ? COLORS.primary : COLORS.border, background: tab === k ? tint(COLORS.primary, "16") : COLORS.card, color: tab === k ? COLORS.primary : COLORS.ink }}>
            <Icon size={14} />{l}
          </button>
        ))}
      </div>
      {tab === "dept" && (
        <Card className="p-5">
          <SectionTitle title="Departments" action={<button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white" style={{ background: COLORS.primary }}><Plus size={13} /> Add Department</button>} />
          <div className="overflow-x-auto"><table className="w-full text-sm">
            <thead><tr style={{ background: COLORS.cardAlt }}>{["Department", "Head", "Parent", "Status", ""].map(h => <th key={h} className="text-left px-3 py-2.5 text-xs font-semibold uppercase" style={{ color: COLORS.sub }}>{h}</th>)}</tr></thead>
            <tbody>{DEPARTMENTS.map((d) => {
              const head = EMPLOYEES.find((e) => e.dept === d && e.role === "Department Head");
              return (<tr key={d} className="border-t" style={{ borderColor: COLORS.border }}>
                <td className="px-3 py-2.5 font-medium" style={{ color: COLORS.ink }}>{d}</td>
                <td className="px-3 py-2.5" style={{ color: COLORS.sub }}>{head ? head.name : "Unassigned"}</td>
                <td className="px-3 py-2.5" style={{ color: COLORS.sub }}>—</td>
                <td className="px-3 py-2.5"><Badge label="Active" color={COLORS.success} /></td>
                <td className="px-3 py-2.5"><div className="flex gap-2"><Pencil size={14} style={{ color: COLORS.sub, cursor: "pointer" }} /><Trash2 size={14} style={{ color: COLORS.danger, cursor: "pointer" }} /></div></td>
              </tr>);
            })}</tbody>
          </table></div>
        </Card>
      )}
      {tab === "cat" && (
        <Card className="p-5">
          <SectionTitle title="Asset Categories" action={<button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white" style={{ background: COLORS.primary }}><Plus size={13} /> Add Category</button>} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {CATEGORIES.map((c) => (
              <div key={c.name} className="flex items-center justify-between p-4 rounded-xl border" style={{ borderColor: COLORS.border }}>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: tint(COLORS.primary, "1C") }}><c.icon size={16} style={{ color: COLORS.primary }} /></div>
                  <div><p className="text-sm font-semibold" style={{ color: COLORS.ink }}>{c.name}</p></div>
                </div>
                <Pencil size={14} style={{ color: COLORS.sub, cursor: "pointer" }} />
              </div>
            ))}
          </div>
        </Card>
      )}
      {tab === "emp" && (
        <Card className="p-5">
          <SectionTitle title="Employee Directory" action={<span className="text-xs" style={{ color: COLORS.sub }}>Promote employees — the only place roles are assigned.</span>} />
          <div className="overflow-x-auto"><table className="w-full text-sm">
            <thead><tr style={{ background: COLORS.cardAlt }}>{["Name", "Email", "Department", "Role", "Status", ""].map(h => <th key={h} className="text-left px-3 py-2.5 text-xs font-semibold uppercase" style={{ color: COLORS.sub }}>{h}</th>)}</tr></thead>
            <tbody>{EMPLOYEES.map((e) => (
              <tr key={e.id} className="border-t" style={{ borderColor: COLORS.border }}>
                <td className="px-3 py-2.5 font-medium" style={{ color: COLORS.ink }}>{e.name}</td>
                <td className="px-3 py-2.5" style={{ color: COLORS.sub }}>{e.email}</td>
                <td className="px-3 py-2.5" style={{ color: COLORS.sub }}>{e.dept}</td>
                <td className="px-3 py-2.5"><Badge label={e.role} color={e.role === "Department Head" ? COLORS.primary : e.role === "Asset Manager" ? COLORS.teal : COLORS.sub} /></td>
                <td className="px-3 py-2.5"><Badge label={e.status} color={STATUS_COLOR[e.status]} /></td>
                <td className="px-3 py-2.5">{e.role === "Employee" && <button className="text-xs font-semibold" style={{ color: COLORS.primary }}>Promote</button>}</td>
              </tr>
            ))}</tbody>
          </table></div>
        </Card>
      )}
    </div>
  );
}

/* ---------------------------------- ASSET DIRECTORY ---------------------------------- */
function AssetDirectory({ goto, setSelectedAsset, role, assets, onRequest }) {
  const [view, setView] = useState("grid");
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const [cat, setCat] = useState("All");
  const filtered = assets.filter((a) => (status === "All" || a.status === status) && (cat === "All" || a.category === cat) && (q === "" || a.name.toLowerCase().includes(q.toLowerCase()) || a.id.toLowerCase().includes(q.toLowerCase())));
  const open = (a) => { setSelectedAsset(a.id); goto("passport"); };
  const isEmployee = role === "Employee";

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div><h1 className="text-2xl font-bold" style={{ color: COLORS.ink, letterSpacing: "-0.02em" }}>Assets</h1><p className="text-sm mt-1" style={{ color: COLORS.sub }}>{filtered.length} of {assets.length} assets shown</p></div>
        {CAN.editAssets(role) && <button className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold text-white" style={{ background: COLORS.primary }}><Plus size={15} /> Register Asset</button>}
      </div>

      <Card className="p-3 flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl flex-1 min-w-[220px]" style={{ background: COLORS.cardAlt }}>
          <Search size={15} style={{ color: COLORS.sub }} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by tag, serial, or name…" className="bg-transparent outline-none text-sm w-full" style={{ color: COLORS.ink }} />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="text-sm px-3 py-2 rounded-xl border outline-none" style={inputStyle}>
          <option>All</option>{Object.keys(STATUS_COLOR).filter(s => assets.some(a => a.status === s)).map((s) => <option key={s}>{s}</option>)}
        </select>
        <select value={cat} onChange={(e) => setCat(e.target.value)} className="text-sm px-3 py-2 rounded-xl border outline-none" style={inputStyle}>
          <option>All</option>{CATEGORIES.map((c) => <option key={c.name}>{c.name}</option>)}
        </select>
        <div className="flex items-center rounded-xl border p-1 gap-1" style={{ borderColor: COLORS.border }}>
          <button onClick={() => setView("grid")} className="p-1.5 rounded-lg" style={{ background: view === "grid" ? tint(COLORS.primary, "16") : "transparent" }}><Grid3x3 size={15} style={{ color: view === "grid" ? COLORS.primary : COLORS.sub }} /></button>
          <button onClick={() => setView("list")} className="p-1.5 rounded-lg" style={{ background: view === "list" ? tint(COLORS.primary, "16") : "transparent" }}><ListIcon size={15} style={{ color: view === "list" ? COLORS.primary : COLORS.sub }} /></button>
        </div>
      </Card>

      {filtered.length === 0 ? <Card><EmptyState icon={Search} title="No assets match your filters" sub="Try adjusting search terms or clearing a filter." /></Card> : view === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((a) => {
            const CatIcon = CATEGORIES.find((c) => c.name === a.category)?.icon || Package;
            return (
              <Card key={a.id} className="p-4 hover:-translate-y-0.5 transition-transform duration-200">
                <div onClick={() => open(a)} className="cursor-pointer">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: tint(COLORS.primary, "1C") }}><CatIcon size={18} style={{ color: COLORS.primary }} /></div>
                    <Badge label={a.status} color={STATUS_COLOR[a.status]} />
                  </div>
                  <p className="font-semibold text-sm" style={{ color: COLORS.ink }}>{a.name}</p>
                  <p className="text-xs mt-0.5" style={{ color: COLORS.sub }}>{a.id} · {a.category}</p>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t" style={{ borderColor: COLORS.border }}>
                    <span className="flex items-center gap-1 text-xs" style={{ color: COLORS.sub }}><MapPin size={12} />{a.location}</span>
                    <span className="flex items-center gap-1 text-xs" style={{ color: COLORS.sub }}><Building2 size={12} />{a.dept}</span>
                  </div>
                </div>
                {isEmployee && (
                  <div className="mt-3 pt-3 border-t" style={{ borderColor: COLORS.border }}>
                    {a.status === "Available" ? (
                      <button onClick={() => onRequest(a, "Allocation")} className="w-full py-1.5 rounded-lg text-xs font-semibold text-white" style={{ background: COLORS.primary }}>Request Allocation → Dept Head</button>
                    ) : (
                      <div className="flex gap-2">
                        <button disabled className="flex-1 py-1.5 rounded-lg text-xs font-semibold opacity-50 cursor-not-allowed" style={{ background: COLORS.cardAlt, color: COLORS.sub }}>Allocate</button>
                        <button onClick={() => onRequest(a, "Transfer")} className="flex-1 py-1.5 rounded-lg text-xs font-semibold" style={{ background: tint(COLORS.danger, "1C"), color: COLORS.danger }}>Transfer → Admin</button>
                      </div>
                    )}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      ) : (
        <Card className="overflow-hidden"><div className="overflow-x-auto"><table className="w-full text-sm">
          <thead className="sticky top-0" style={{ background: COLORS.cardAlt }}><tr className="text-left">{["Asset", "Tag", "Category", "Department", "Status", "Condition", "Location"].map((h) => <th key={h} className="px-4 py-3 font-semibold text-xs uppercase tracking-wide" style={{ color: COLORS.sub }}>{h}</th>)}</tr></thead>
          <tbody>{filtered.map((a) => (
            <tr key={a.id} onClick={() => open(a)} className="border-t cursor-pointer hover:bg-white/[0.03]" style={{ borderColor: COLORS.border }}>
              <td className="px-4 py-3 font-medium" style={{ color: COLORS.ink }}>{a.name}</td>
              <td className="px-4 py-3" style={{ color: COLORS.sub }}>{a.id}</td>
              <td className="px-4 py-3" style={{ color: COLORS.sub }}>{a.category}</td>
              <td className="px-4 py-3" style={{ color: COLORS.sub }}>{a.dept}</td>
              <td className="px-4 py-3"><Badge label={a.status} color={STATUS_COLOR[a.status]} /></td>
              <td className="px-4 py-3" style={{ color: COLORS.sub }}>{a.condition}</td>
              <td className="px-4 py-3" style={{ color: COLORS.sub }}>{a.location}</td>
            </tr>
          ))}</tbody>
        </table></div></Card>
      )}
    </div>
  );
}

/* ---------------------------------- ASSET PASSPORT ---------------------------------- */
function AssetPassport({ selectedAsset, assets }) {
  const asset = assets.find((a) => a.id === selectedAsset) || assets[0];
  const CatIcon = CATEGORIES.find((c) => c.name === asset.category)?.icon || Package;
  const timeline = [
    { t: "Purchased", d: asset.purchase, icon: Package, c: COLORS.sub, note: `Acquired for ₹${asset.cost.toLocaleString("en-IN")}` },
    { t: "Allocated", d: "2024-03-12", icon: Users, c: COLORS.primary, note: "Assigned to department pool" },
    { t: "Transferred", d: "2025-01-08", icon: ArrowLeftRight, c: COLORS.purple, note: `Re-allocated to ${asset.holder ? empName(asset.holder) : "department pool"}` },
    { t: "Maintenance", d: "2025-06-19", icon: Wrench, c: COLORS.warning, note: "Routine servicing completed" },
    { t: "Audit", d: "2026-04-02", icon: ClipboardCheck, c: COLORS.success, note: "Verified during Q2 audit cycle" },
  ];
  return (
    <div className="space-y-5">
      <Card className="p-6 overflow-hidden relative">
        <div className="absolute inset-0 opacity-[0.06]" style={{ background: `linear-gradient(120deg, ${COLORS.primary}, transparent 60%)` }} />
        <div className="relative flex flex-col lg:flex-row gap-6">
          <div className="w-full lg:w-44 h-44 rounded-2xl flex items-center justify-center shrink-0" style={{ background: tint(COLORS.primary, "18") }}><CatIcon size={56} style={{ color: COLORS.primary }} /></div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-bold" style={{ color: COLORS.ink, letterSpacing: "-0.02em" }}>{asset.name}</h1>
              <Badge label={asset.status} color={STATUS_COLOR[asset.status]} />
            </div>
            <p className="text-sm mt-1" style={{ color: COLORS.sub }}>{asset.id} · Serial {asset.serial} · {asset.category}</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-5">
              {[["Current Holder", asset.holder ? empName(asset.holder) : "Unassigned", User], ["Department", asset.dept, Building2], ["Location", asset.location, MapPin], ["Condition", asset.condition, Star], ["Purchase Date", asset.purchase, CalendarIcon], ["Warranty Expiry", asset.warranty, ShieldCheck], ["Serial Number", asset.serial, FileText], ["Bookable", asset.bookable ? "Yes" : "No", CheckCircle2]].map(([l, v, Icon]) => (
                <div key={l}><p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide" style={{ color: COLORS.sub }}><Icon size={12} />{l}</p><p className="text-sm font-semibold mt-1" style={{ color: COLORS.ink }}>{v}</p></div>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-center gap-3 shrink-0">
            <CircularHealth value={asset.health} />
            <div className="p-2 rounded-xl border" style={{ borderColor: COLORS.border }}><FakeQR seed={asset.id} /></div>
            <p className="text-[11px] font-medium" style={{ color: COLORS.sub }}>Scan to verify</p>
          </div>
        </div>
      </Card>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="p-5">
          <SectionTitle title="Usage Statistics" />
          <div className="space-y-4">{[["Total Allocations", "6"], ["Maintenance Count", "3"], ["Downtime (days)", "11"], ["Audit Status", "Verified"]].map(([l, v]) => (
            <div key={l} className="flex items-center justify-between text-sm"><span style={{ color: COLORS.sub }}>{l}</span><span className="font-semibold" style={{ color: COLORS.ink }}>{v}</span></div>
          ))}</div>
        </Card>
        <Card className="p-5 lg:col-span-2">
          <SectionTitle title="Complete Timeline" />
          <div className="relative pl-2">{timeline.map((e, i) => (
            <div key={e.t} className="flex gap-4 relative pb-6 last:pb-0">
              {i !== timeline.length - 1 && <span className="absolute left-[15px] top-8 bottom-0 w-px" style={{ background: COLORS.border }} />}
              <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10" style={{ background: tint(e.c, "1C") }}><e.icon size={14} style={{ color: e.c }} /></div>
              <div><p className="text-sm font-semibold" style={{ color: COLORS.ink }}>{e.t}</p><p className="text-xs mt-0.5" style={{ color: COLORS.sub }}>{e.note} · {e.d}</p></div>
            </div>
          ))}</div>
        </Card>
        <Card className="p-5 lg:col-span-2">
          <SectionTitle title="Attached Documents" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">{["Purchase Invoice.pdf", "Warranty Card.pdf", "Condition Photos.zip"].map((f) => (
            <div key={f} className="flex items-center gap-2 p-3 rounded-xl border" style={{ borderColor: COLORS.border }}><FileText size={16} style={{ color: COLORS.primary }} /><span className="text-xs font-medium truncate" style={{ color: COLORS.ink }}>{f}</span></div>
          ))}</div>
        </Card>
        <Card className="p-5">
          <SectionTitle title="Smart Overview" />
          <div className="space-y-3 text-sm">
            <p style={{ color: COLORS.sub }}>This asset is <span className="font-semibold" style={{ color: COLORS.ink }}>{asset.health >= 75 ? "in healthy condition" : "showing wear"}</span> and{asset.status === "Allocated" ? " currently in active use." : " ready for the next lifecycle step."}</p>
            {asset.health < 60 && <div className="flex items-start gap-2 p-3 rounded-xl" style={{ background: tint(COLORS.warning, "14") }}><AlertTriangle size={14} className="mt-0.5" style={{ color: COLORS.warning }} /><p className="text-xs" style={{ color: COLORS.ink }}>Health score trending down — consider scheduling a maintenance check.</p></div>}
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ---------------------------------- ALLOCATION & TRANSFER (Admin) ---------------------------------- */
function Allocation({ assets, assetRequests, onAssetRequestAction }) {
  const steps = ["Asset", "Employee / Dept", "Return Date", "Review"];
  const [step, setStep] = useState(0);
  const conflictAsset = assets.find((a) => a.status === "Allocated");
  const pendingTransfers = assetRequests.filter((r) => r.type === "Transfer" && r.status === "Pending");

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold" style={{ color: COLORS.ink, letterSpacing: "-0.02em" }}>Allocation & Transfer</h1><p className="text-sm mt-1" style={{ color: COLORS.sub }}>Transfer requests route directly from Employee to Admin. Allocation requests are decided by Department Heads.</p></div>

      {pendingTransfers.length > 0 && (
        <Card className="p-5">
          <SectionTitle title="Transfer Requests — Employee → Admin" />
          <div className="space-y-3">
            {pendingTransfers.map((r) => (
              <div key={r.id} className="flex items-center justify-between p-3 rounded-xl border" style={{ borderColor: COLORS.border }}>
                <div><p className="text-sm font-semibold" style={{ color: COLORS.ink }}>{r.assetId} · Transfer</p><p className="text-xs" style={{ color: COLORS.sub }}>{empName(r.emp)} · {r.dept}</p></div>
                <AcceptDecline acceptLabel="Approve" onAccept={() => onAssetRequestAction(r.id, "Approved")} onDecline={() => onAssetRequestAction(r.id, "Declined")} />
              </div>
            ))}
          </div>
        </Card>
      )}

      <Card className="p-6">
        <div className="flex items-center mb-8 flex-wrap gap-y-3">
          {steps.map((s, i) => (
            <React.Fragment key={s}>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: i <= step ? COLORS.primary : COLORS.cardAlt, color: i <= step ? "white" : COLORS.sub }}>{i + 1}</div>
                <span className="text-sm font-medium hidden sm:block" style={{ color: i <= step ? COLORS.ink : COLORS.sub }}>{s}</span>
              </div>
              {i < steps.length - 1 && <div className="flex-1 h-px mx-3 min-w-[24px]" style={{ background: i < step ? COLORS.primary : COLORS.border }} />}
            </React.Fragment>
          ))}
        </div>
        {step === 0 && (
          <div>
            <p className="text-sm font-semibold mb-3" style={{ color: COLORS.ink }}>Select an asset to allocate directly</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {assets.slice(0, 4).map((a) => (
                <div key={a.id} className="flex items-center justify-between p-3 rounded-xl border" style={{ borderColor: COLORS.border }}>
                  <div><p className="text-sm font-medium" style={{ color: COLORS.ink }}>{a.name}</p><p className="text-xs" style={{ color: COLORS.sub }}>{a.id}</p></div>
                  <Badge label={a.status} color={STATUS_COLOR[a.status]} />
                </div>
              ))}
            </div>
            {conflictAsset && (
              <div className="mt-4 p-4 rounded-xl flex items-start gap-3" style={{ background: tint(COLORS.danger, "14") }}>
                <AlertTriangle size={16} className="mt-0.5" style={{ color: COLORS.danger }} />
                <div><p className="text-sm font-semibold" style={{ color: COLORS.ink }}>{conflictAsset.id} is currently held by {empName(conflictAsset.holder)}</p><p className="text-xs mt-0.5" style={{ color: COLORS.sub }}>You can't allocate an asset that's already taken. Choose a different asset, or route a transfer request instead.</p></div>
              </div>
            )}
          </div>
        )}
        {step === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label className="text-xs font-semibold" style={{ color: COLORS.ink }}>Employee</label><select className="w-full mt-1.5 text-sm px-3 py-2.5 rounded-xl border" style={inputStyle}>{EMPLOYEES.map((e) => <option key={e.id}>{e.name} — {e.dept}</option>)}</select></div>
            <div><label className="text-xs font-semibold" style={{ color: COLORS.ink }}>Department</label><select className="w-full mt-1.5 text-sm px-3 py-2.5 rounded-xl border" style={inputStyle}>{DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}</select></div>
          </div>
        )}
        {step === 2 && (
          <div className="max-w-xs"><label className="text-xs font-semibold" style={{ color: COLORS.ink }}>Expected Return Date (optional)</label><input type="date" className="w-full mt-1.5 text-sm px-3 py-2.5 rounded-xl border" style={inputStyle} /></div>
        )}
        {step === 3 && (
          <div className="p-4 rounded-xl" style={{ background: tint(COLORS.success, "14") }}>
            <p className="text-sm font-semibold flex items-center gap-2" style={{ color: COLORS.ink }}><CheckCircle2 size={16} style={{ color: COLORS.success }} />Ready to allocate</p>
            <p className="text-xs mt-1" style={{ color: COLORS.sub }}>Dell Latitude 5440 (AF-0019) → Priya Shah, Engineering. No conflicts detected.</p>
          </div>
        )}
        <div className="flex justify-between mt-8">
          <button disabled={step === 0} onClick={() => setStep(step - 1)} className="text-sm font-semibold px-4 py-2 rounded-xl disabled:opacity-30" style={{ color: COLORS.ink }}>Back</button>
          <button onClick={() => setStep(Math.min(step + 1, 3))} className="text-sm font-semibold px-5 py-2 rounded-xl text-white" style={{ background: COLORS.primary }}>{step === 3 ? "Confirm Allocation" : "Continue"}</button>
        </div>
      </Card>

      <Card className="p-5">
        <SectionTitle title="Allocation History" />
        <div className="overflow-x-auto"><table className="w-full text-sm">
          <thead><tr className="text-left" style={{ background: COLORS.cardAlt }}>{["ID", "Asset", "Employee", "Allocated", "Expected Return", "Status"].map(h => <th key={h} className="px-3 py-2.5 font-semibold text-xs uppercase" style={{ color: COLORS.sub }}>{h}</th>)}</tr></thead>
          <tbody>{ALLOCATIONS.map((al) => (
            <tr key={al.id} className="border-t" style={{ borderColor: COLORS.border }}>
              <td className="px-3 py-2.5" style={{ color: COLORS.sub }}>{al.id}</td>
              <td className="px-3 py-2.5 font-medium" style={{ color: COLORS.ink }}>{al.assetId}</td>
              <td className="px-3 py-2.5" style={{ color: COLORS.sub }}>{empName(al.emp)}</td>
              <td className="px-3 py-2.5" style={{ color: COLORS.sub }}>{al.date}</td>
              <td className="px-3 py-2.5" style={{ color: COLORS.sub }}>{al.ret}</td>
              <td className="px-3 py-2.5"><Badge label={al.status} color={al.status === "Active" ? COLORS.primary : COLORS.sub} /></td>
            </tr>
          ))}</tbody>
        </table></div>
      </Card>
    </div>
  );
}

/* ---------------------------------- RESOURCE BOOKING CENTER ---------------------------------- */
function BookingCenter({ role, bookings, onCreateBooking, onCancelBooking }) {
  const [resource, setResource] = useState(RESOURCES[0].name);
  const [drawer, setDrawer] = useState(null); // { date, slot, existing }
  const [form, setForm] = useState({ purpose: "", dept: DEPARTMENTS[0] });
  const meId = role === "Employee" ? CURRENT_USER.Employee.id : role === "Department Head" ? "EMP001" : "EMP-ADMIN";

  const bookingsFor = (r, d, s) => bookings.find((b) => b.resource === r && b.date === d && b.slot === s);
  const today = BOOKING_DAYS[0];
  const todaysBookings = bookings.filter((b) => b.date === today);
  const totalSlotsVisible = RESOURCES.length * BOOKING_DAYS.length * SLOTS.length;
  const utilization = Math.round((bookings.length / totalSlotsVisible) * 100);

  const byResourceChart = RESOURCES.map((r) => ({ name: r.name, value: bookings.filter((b) => b.resource === r.name).length }));
  const trendChart = BOOKING_DAYS.map((d) => ({ day: d.slice(5), value: bookings.filter((b) => b.date === d).length }));

  const openDrawer = (date, slot) => {
    const existing = bookingsFor(resource, date, slot);
    setForm({ purpose: existing?.purpose || "", dept: existing?.dept || DEPARTMENTS[0] });
    setDrawer({ date, slot, existing });
  };

  const conflict = drawer && !drawer.existing ? bookingsFor(resource, drawer.date, drawer.slot) : null;

  const submit = () => {
    if (!drawer || drawer.existing) return;
    if (bookingsFor(resource, drawer.date, drawer.slot)) return; // conflict — blocked
    onCreateBooking({
      id: "BK-" + Math.random().toString(36).slice(2, 7).toUpperCase(),
      resource, dept: form.dept, by: meId, date: drawer.date, slot: drawer.slot, purpose: form.purpose || "Reserved",
    });
    setDrawer(null);
  };

  const kpis = [
    { label: "Total Resources", value: RESOURCES.length, icon: Boxes, accent: COLORS.primary },
    { label: "Bookings Today", value: todaysBookings.length, icon: CalendarClock, accent: COLORS.purple },
    { label: "Utilization Rate", value: `${utilization}%`, icon: Gauge, accent: COLORS.teal },
    { label: "Conflicts Prevented", value: "6", icon: ShieldCheck, accent: COLORS.success, delta: "this week", up: true },
  ];

  return (
    <div className="space-y-6 relative">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: COLORS.ink, letterSpacing: "-0.02em" }}>Resource Booking Center</h1>
        <p className="text-sm mt-1" style={{ color: COLORS.sub }}>Meeting rooms, AV equipment, and vehicles — with live conflict detection.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{kpis.map((k) => <KpiCard key={k.label} {...k} />)}</div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <Card className="p-5">
          <SectionTitle title="Bookings by Resource" />
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={byResourceChart} layout="vertical" margin={{ left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10, fill: COLORS.sub }} />
              <YAxis type="category" dataKey="name" width={110} tick={{ fontSize: 10, fill: COLORS.sub }} />
              <Tooltip cursor={{ fill: tint(COLORS.primary, "14") }} contentStyle={{ background: COLORS.cardAlt, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.ink }} />
              <Bar dataKey="value" fill={COLORS.purple} radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-5">
          <SectionTitle title="Booking Trend" />
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={trendChart}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: COLORS.sub }} />
              <YAxis tick={{ fontSize: 11, fill: COLORS.sub }} />
              <Tooltip contentStyle={{ background: COLORS.cardAlt, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.ink }} />
              <Line type="monotone" dataKey="value" stroke={COLORS.teal} strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-5">
          <SectionTitle title="Peak Hours" />
          <div className="grid grid-cols-6 gap-1 mt-2">
            {SLOTS.map((s, si) => {
              const count = bookings.filter((b) => b.slot === s).length;
              const intensity = Math.min(count / 4, 1);
              return (
                <div key={s} className="text-center">
                  <div className="w-full h-16 rounded" style={{ background: COLORS.primary, opacity: 0.12 + intensity * 0.8 }} />
                  <p className="text-[9px] mt-1" style={{ color: COLORS.sub }}>{s.split("–")[0]}</p>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        <Card className="p-4 lg:col-span-1 h-fit">
          <SectionTitle title="Resources" />
          <div className="space-y-1.5">
            {RESOURCES.map((r) => {
              const activeNow = bookings.some((b) => b.resource === r.name && b.date === today);
              return (
                <button key={r.name} onClick={() => setResource(r.name)} className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left"
                  style={{ background: resource === r.name ? tint(COLORS.primary, "16") : "transparent" }}>
                  <div className="flex items-center gap-2.5">
                    <r.icon size={15} style={{ color: resource === r.name ? COLORS.primary : COLORS.sub }} />
                    <div><p className="text-sm font-medium" style={{ color: resource === r.name ? COLORS.primary : COLORS.ink }}>{r.name}</p><p className="text-[11px]" style={{ color: COLORS.sub }}>{r.type}{r.capacity ? ` · ${r.capacity} cap` : ""}</p></div>
                  </div>
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ background: activeNow ? COLORS.warning : COLORS.success }} />
                </button>
              );
            })}
          </div>
        </Card>

        <Card className="p-5 lg:col-span-3 overflow-x-auto">
          <SectionTitle title={`Calendar — ${resource}`} action={<button onClick={() => openDrawer(BOOKING_DAYS[0], SLOTS[0])} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white" style={{ background: COLORS.primary }}><Plus size={13} /> New Booking</button>} />
          <table className="w-full text-sm min-w-[560px]">
            <thead><tr><th className="text-left px-2 py-2 text-xs font-semibold uppercase" style={{ color: COLORS.sub }}>Slot</th>{BOOKING_DAYS.map((d) => <th key={d} className="px-2 py-2 text-xs font-semibold uppercase" style={{ color: COLORS.sub }}>{d}</th>)}</tr></thead>
            <tbody>
              {SLOTS.map((s) => (
                <tr key={s} className="border-t" style={{ borderColor: COLORS.border }}>
                  <td className="px-2 py-3 text-xs font-medium" style={{ color: COLORS.sub }}>{s}</td>
                  {BOOKING_DAYS.map((d) => {
                    const b = bookingsFor(resource, d, s);
                    return (
                      <td key={d} className="px-2 py-2">
                        {b ? (
                          <button onClick={() => openDrawer(d, s)} className="w-full px-2.5 py-2 rounded-lg text-xs font-semibold text-left" style={{ background: tint(COLORS.primary, "1C"), color: COLORS.primary }}>{b.dept} · {empName(b.by).split(" ")[0]}</button>
                        ) : (
                          <button onClick={() => openDrawer(d, s)} className="w-full px-2.5 py-2 rounded-lg text-xs font-medium text-center border border-dashed hover:opacity-80" style={{ borderColor: COLORS.border, color: COLORS.success }}>Available</button>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>

      {/* RIGHT DRAWER */}
      {drawer && (
        <>
          <div className="fixed inset-0 z-40 bg-black/50" onClick={() => setDrawer(null)} />
          <div className="fixed right-0 top-0 bottom-0 w-full sm:w-[400px] z-50 p-5 overflow-y-auto" style={{ background: COLORS.card, borderLeft: `1px solid ${COLORS.border}` }}>
            <div className="flex items-center justify-between mb-5">
              <p className="font-bold text-lg" style={{ color: COLORS.ink }}>{drawer.existing ? "Booking Details" : "New Booking"}</p>
              <button onClick={() => setDrawer(null)}><X size={18} style={{ color: COLORS.sub }} /></button>
            </div>

            <div className="space-y-4">
              <div><p className="text-xs font-semibold uppercase" style={{ color: COLORS.sub }}>Resource</p><p className="text-sm font-medium mt-1" style={{ color: COLORS.ink }}>{resource}</p></div>
              <div className="grid grid-cols-2 gap-3">
                <div><p className="text-xs font-semibold uppercase" style={{ color: COLORS.sub }}>Date</p><p className="text-sm font-medium mt-1" style={{ color: COLORS.ink }}>{drawer.date}</p></div>
                <div><p className="text-xs font-semibold uppercase" style={{ color: COLORS.sub }}>Slot</p><p className="text-sm font-medium mt-1" style={{ color: COLORS.ink }}>{drawer.slot}</p></div>
              </div>

              {drawer.existing ? (
                <>
                  <div><p className="text-xs font-semibold uppercase" style={{ color: COLORS.sub }}>Booked By</p><p className="text-sm font-medium mt-1" style={{ color: COLORS.ink }}>{empName(drawer.existing.by)} · {drawer.existing.dept}</p></div>
                  <div><p className="text-xs font-semibold uppercase" style={{ color: COLORS.sub }}>Purpose</p><p className="text-sm font-medium mt-1" style={{ color: COLORS.ink }}>{drawer.existing.purpose}</p></div>
                  <button onClick={() => { onCancelBooking(drawer.existing.id); setDrawer(null); }} className="w-full py-2.5 rounded-xl text-sm font-semibold" style={{ background: tint(COLORS.danger, "1C"), color: COLORS.danger }}>Cancel Booking</button>
                </>
              ) : conflict ? (
                <div className="p-3.5 rounded-xl flex items-start gap-2.5" style={{ background: tint(COLORS.danger, "14") }}>
                  <AlertTriangle size={15} className="mt-0.5 shrink-0" style={{ color: COLORS.danger }} />
                  <div><p className="text-sm font-semibold" style={{ color: COLORS.ink }}>Conflict detected</p><p className="text-xs mt-0.5" style={{ color: COLORS.sub }}>{resource} is already booked for this slot by {empName(conflict.by)}. Choose a different slot.</p></div>
                </div>
              ) : (
                <>
                  <div className="p-3 rounded-xl flex items-center gap-2" style={{ background: tint(COLORS.success, "14") }}><CheckCircle2 size={14} style={{ color: COLORS.success }} /><span className="text-xs font-medium" style={{ color: COLORS.ink }}>Slot is free — no conflicts</span></div>
                  <div><label className="text-xs font-semibold" style={{ color: COLORS.ink }}>Department</label>
                    <select value={form.dept} onChange={(e) => setForm({ ...form, dept: e.target.value })} className="w-full mt-1.5 text-sm px-3 py-2.5 rounded-xl border" style={inputStyle}>{DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}</select></div>
                  <div><label className="text-xs font-semibold" style={{ color: COLORS.ink }}>Purpose</label>
                    <input value={form.purpose} onChange={(e) => setForm({ ...form, purpose: e.target.value })} placeholder="e.g. Client call" className="w-full mt-1.5 text-sm px-3 py-2.5 rounded-xl border outline-none" style={inputStyle} /></div>
                  <button onClick={submit} className="w-full py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: COLORS.primary }}>Confirm Booking</button>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* ---------------------------------- MAINTENANCE (KANBAN) ---------------------------------- */
function Maintenance({ role, list, onAction }) {
  const cols = ["Pending", "Approved", "In Progress", "Resolved"];
  const canDecide = CAN.decideMaintenance(role);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div><h1 className="text-2xl font-bold" style={{ color: COLORS.ink, letterSpacing: "-0.02em" }}>Maintenance</h1><p className="text-sm mt-1" style={{ color: COLORS.sub }}>{role === "Employee" ? "Track your maintenance requests." : "Route repairs through approval before work begins."}</p></div>
        <button className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold text-white" style={{ background: COLORS.primary }}><Plus size={15} /> Raise Request</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cols.map((c) => {
          const items = list.filter((m) => m.status === c);
          return (
            <div key={c} className="rounded-2xl p-3" style={{ background: COLORS.cardAlt }}>
              <div className="flex items-center justify-between px-2 py-1.5 mb-2">
                <p className="text-xs font-bold uppercase tracking-wide" style={{ color: COLORS.sub }}>{c}</p>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: COLORS.card, color: COLORS.sub }}>{items.length}</span>
              </div>
              <div className="space-y-2.5">
                {items.map((m) => (
                  <Card key={m.id} className="p-3.5">
                    <div className="flex items-center justify-between mb-2"><span className="text-xs font-semibold" style={{ color: COLORS.sub }}>{m.id}</span><Badge label={m.priority} color={PRIORITY_COLOR[m.priority]} /></div>
                    <p className="text-sm font-semibold" style={{ color: COLORS.ink }}>{m.assetId}</p>
                    <p className="text-xs mt-0.5" style={{ color: COLORS.sub }}>{m.issue}</p>
                    <p className="text-[11px] mt-1" style={{ color: COLORS.sub }}>Raised by {empName(m.raisedBy)}</p>
                    <div className="flex items-center justify-between mt-3 pt-2 border-t" style={{ borderColor: COLORS.border }}>
                      <span className="flex items-center gap-1 text-[11px]" style={{ color: COLORS.sub }}><Clock size={11} />2d ago</span>
                      {canDecide && c === "Pending" ? <AcceptDecline onAccept={() => onAction(m.id, "Approved")} onDecline={() => onAction(m.id, "Declined")} /> : <MoreHorizontal size={14} style={{ color: COLORS.sub }} />}
                    </div>
                  </Card>
                ))}
                {items.length === 0 && <p className="text-xs text-center py-6" style={{ color: COLORS.sub }}>No requests</p>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------------------------- AUDIT ---------------------------------- */
function Audit({ role }) {
  const verified = 214, missing = 9, damaged = 14, total = verified + missing + damaged;
  const compliance = Math.round((verified / total) * 100);
  const progressData = [{ name: "Progress", value: 78, fill: COLORS.primary }];
  const discrepancy = [{ name: "Verified", value: verified }, { name: "Missing", value: missing }, { name: "Damaged", value: damaged }];
  const discColors = [COLORS.success, COLORS.danger, COLORS.warning];
  const timelineData = [{ m: "Jan", cycles: 1 }, { m: "Feb", cycles: 2 }, { m: "Mar", cycles: 1 }, { m: "Apr", cycles: 3 }, { m: "May", cycles: 2 }, { m: "Jun", cycles: 3 }];
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div><h1 className="text-2xl font-bold" style={{ color: COLORS.ink, letterSpacing: "-0.02em" }}>Asset Audit</h1><p className="text-sm mt-1" style={{ color: COLORS.sub }}>Structured verification cycles with auto-generated discrepancy reports.</p></div>
        <button className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold text-white" style={{ background: COLORS.primary }}><Plus size={15} /> Add Audit</button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <KpiCard label="Audit Cycles" value="14" delta="3 active" up icon={ClipboardCheck} accent={COLORS.primary} />
        <KpiCard label="Verified Assets" value={verified} delta="+18 today" up icon={CheckCircle2} accent={COLORS.success} />
        <KpiCard label="Missing" value={missing} delta="Needs review" icon={XCircle} accent={COLORS.danger} />
        <KpiCard label="Damaged" value={damaged} delta="Flagged" icon={AlertTriangle} accent={COLORS.warning} />
        <KpiCard label="Compliance Score" value={`${compliance}%`} delta="+2.1%" up icon={ShieldCheck} accent={COLORS.purple} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="p-5">
          <SectionTitle title="Audit Progress" />
          <ResponsiveContainer width="100%" height={200}><RadialBarChart innerRadius="70%" outerRadius="100%" data={progressData} startAngle={90} endAngle={-270}><RadialBar dataKey="value" cornerRadius={20} background={{ fill: COLORS.cardAlt }} /></RadialBarChart></ResponsiveContainer>
          <p className="text-center text-2xl font-bold -mt-28" style={{ color: COLORS.ink }}>78%</p><p className="text-center text-xs mt-24" style={{ color: COLORS.sub }}>Q3 — Facilities cycle</p>
        </Card>
        <Card className="p-5">
          <SectionTitle title="Discrepancy Distribution" />
          <ResponsiveContainer width="100%" height={220}><PieChart><Pie data={discrepancy} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={3} stroke={COLORS.card} strokeWidth={2}>{discrepancy.map((_, i) => <Cell key={i} fill={discColors[i]} />)}</Pie><Tooltip contentStyle={{ background: COLORS.cardAlt, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.ink }} /></PieChart></ResponsiveContainer>
        </Card>
        <Card className="p-5">
          <SectionTitle title="Audit Timeline" />
          <ResponsiveContainer width="100%" height={220}><LineChart data={timelineData}><CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} vertical={false} /><XAxis dataKey="m" tick={{ fontSize: 11, fill: COLORS.sub }} /><YAxis tick={{ fontSize: 11, fill: COLORS.sub }} /><Tooltip contentStyle={{ background: COLORS.cardAlt, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.ink }} /><Line type="monotone" dataKey="cycles" stroke={COLORS.primary} strokeWidth={2.5} dot={{ r: 3 }} /></LineChart></ResponsiveContainer>
        </Card>
      </div>
      <Card className="p-5">
        <SectionTitle title="Discrepancy Report — Flagged Items" />
        <div className="overflow-x-auto"><table className="w-full text-sm">
          <thead><tr style={{ background: COLORS.cardAlt }}>{["Asset", "Auditor", "Finding", "Location", ""].map(h => <th key={h} className="text-left px-3 py-2.5 text-xs font-semibold uppercase" style={{ color: COLORS.sub }}>{h}</th>)}</tr></thead>
          <tbody>{AUDIT_FLAGS.map((r) => (
            <tr key={r.asset} className="border-t" style={{ borderColor: COLORS.border }}>
              <td className="px-3 py-2.5 font-medium" style={{ color: COLORS.ink }}>{r.asset}</td>
              <td className="px-3 py-2.5" style={{ color: COLORS.sub }}>{r.auditor}</td>
              <td className="px-3 py-2.5"><Badge label={r.finding} color={r.finding === "Missing" ? COLORS.danger : COLORS.warning} /></td>
              <td className="px-3 py-2.5" style={{ color: COLORS.sub }}>{r.location}</td>
              <td className="px-3 py-2.5"><div className="flex gap-2"><Pencil size={14} style={{ color: COLORS.sub, cursor: "pointer" }} />{CAN.auditDelete(role) && <Trash2 size={14} style={{ color: COLORS.danger, cursor: "pointer" }} />}</div></td>
            </tr>
          ))}</tbody>
        </table></div>
        {!CAN.auditDelete(role) && <p className="text-xs mt-3 flex items-center gap-1.5" style={{ color: COLORS.sub }}><ShieldAlert size={12} />Delete is restricted to Admin.</p>}
      </Card>
    </div>
  );
}

/* ---------------------------------- REPORTS ---------------------------------- */
function Reports({ role, assets }) {
  const maintTrend = [{ m: "Feb", val: 9 }, { m: "Mar", val: 14 }, { m: "Apr", val: 11 }, { m: "May", val: 17 }, { m: "Jun", val: 12 }, { m: "Jul", val: 8 }];
  const bookingStats = [{ m: "Feb", val: 22 }, { m: "Mar", val: 27 }, { m: "Apr", val: 24 }, { m: "May", val: 31 }, { m: "Jun", val: 29 }, { m: "Jul", val: 35 }];
  const byDept = DEPARTMENTS.map((d) => ({ name: d, value: assets.filter(a => a.dept === d).length }));
  const byCategory = CATEGORIES.map((c) => ({ name: c.name, value: assets.filter((a) => a.category === c.name).length })).filter(x => x.value);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div><h1 className="text-2xl font-bold" style={{ color: COLORS.ink, letterSpacing: "-0.02em" }}>Reports & Analytics</h1><p className="text-sm mt-1" style={{ color: COLORS.sub }}>{role === "Employee" ? "Organization-wide read-only insight." : "Operational insight across allocation, maintenance, and utilization."}</p></div>
        <div className="flex gap-2">
          <button className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold border" style={{ borderColor: COLORS.border, color: COLORS.ink }}><Download size={14} /> Export PDF</button>
          <button className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold border" style={{ borderColor: COLORS.border, color: COLORS.ink }}><Download size={14} /> Export Excel</button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card className="p-5"><SectionTitle title="Assets by Department" /><ResponsiveContainer width="100%" height={220}><BarChart data={byDept} layout="vertical" margin={{ left: 10 }}><CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} horizontal={false} /><XAxis type="number" tick={{ fontSize: 11, fill: COLORS.sub }} /><YAxis type="category" dataKey="name" width={90} tick={{ fontSize: 11, fill: COLORS.sub }} /><Tooltip cursor={{ fill: tint(COLORS.primary, "14") }} contentStyle={{ background: COLORS.cardAlt, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.ink }} /><Bar dataKey="value" fill={COLORS.primary} radius={[0, 6, 6, 0]} /></BarChart></ResponsiveContainer></Card>
        <Card className="p-5"><SectionTitle title="Assets by Category" /><ResponsiveContainer width="100%" height={220}><PieChart><Pie data={byCategory} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={3} stroke={COLORS.card} strokeWidth={2}>{byCategory.map((_, i) => <Cell key={i} fill={CAT_COLORS[i % CAT_COLORS.length]} />)}</Pie><Tooltip contentStyle={{ background: COLORS.cardAlt, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.ink }} /></PieChart></ResponsiveContainer></Card>
        <Card className="p-5"><SectionTitle title="Maintenance Summary" /><ResponsiveContainer width="100%" height={220}><BarChart data={maintTrend}><CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} vertical={false} /><XAxis dataKey="m" tick={{ fontSize: 11, fill: COLORS.sub }} /><YAxis tick={{ fontSize: 11, fill: COLORS.sub }} /><Tooltip cursor={{ fill: tint(COLORS.warning, "14") }} contentStyle={{ background: COLORS.cardAlt, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.ink }} /><Bar dataKey="val" fill={COLORS.warning} radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></Card>
        <Card className="p-5"><SectionTitle title="Booking Statistics" /><ResponsiveContainer width="100%" height={220}><LineChart data={bookingStats}><CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} vertical={false} /><XAxis dataKey="m" tick={{ fontSize: 11, fill: COLORS.sub }} /><YAxis tick={{ fontSize: 11, fill: COLORS.sub }} /><Tooltip contentStyle={{ background: COLORS.cardAlt, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.ink }} /><Line type="monotone" dataKey="val" stroke={COLORS.primary} strokeWidth={2.5} dot={{ r: 3 }} /></LineChart></ResponsiveContainer></Card>
      </div>
    </div>
  );
}

/* ---------------------------------- NOTIFICATIONS ---------------------------------- */
function NotificationsPage() {
  const [filter, setFilter] = useState("All");
  const types = ["All", "Allocation Approved", "Transfer Request", "Maintenance Request", "Booking Request", "Audit Updates"];
  const filtered = filter === "All" ? NOTIFICATIONS : NOTIFICATIONS.filter((n) => n.type === filter);
  const iconFor = (t) => ({ "Allocation Approved": CheckCircle2, "Transfer Request": ArrowLeftRight, "Maintenance Request": Wrench, "Booking Request": CalendarClock, "Audit Updates": ClipboardCheck }[t] || Bell);
  const colorFor = (t) => ({ "Allocation Approved": COLORS.success, "Transfer Request": COLORS.purple, "Maintenance Request": COLORS.warning, "Booking Request": COLORS.primary, "Audit Updates": COLORS.teal }[t] || COLORS.sub);
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold" style={{ color: COLORS.ink, letterSpacing: "-0.02em" }}>Notifications</h1><p className="text-sm mt-1" style={{ color: COLORS.sub }}>Everything relevant to you, in one place.</p></div>
      <div className="flex gap-2 flex-wrap">{types.map((t) => (<button key={t} onClick={() => setFilter(t)} className="px-3 py-1.5 rounded-full text-xs font-semibold border" style={{ borderColor: filter === t ? COLORS.primary : COLORS.border, background: filter === t ? tint(COLORS.primary, "16") : COLORS.card, color: filter === t ? COLORS.primary : COLORS.sub }}>{t}</button>))}</div>
      <Card className="p-2">
        {filtered.map((n) => { const Icon = iconFor(n.type), c = colorFor(n.type); return (
          <div key={n.id} className="flex items-start gap-3 p-3.5 rounded-xl hover:bg-white/[0.03]">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: tint(c, "1C") }}><Icon size={16} style={{ color: c }} /></div>
            <div className="flex-1"><div className="flex items-center justify-between"><p className="text-sm font-semibold" style={{ color: COLORS.ink }}>{n.title}</p><span className="text-[11px]" style={{ color: COLORS.sub }}>{n.time}</span></div><p className="text-xs mt-0.5" style={{ color: COLORS.sub }}>{n.detail}</p></div>
          </div>
        ); })}
      </Card>
    </div>
  );
}

/* ---------------------------------- SETTINGS ---------------------------------- */
function SettingsPage({ role }) {
  const u = CURRENT_USER[role];
  return (
    <div className="space-y-6 max-w-2xl">
      <div><h1 className="text-2xl font-bold" style={{ color: COLORS.ink, letterSpacing: "-0.02em" }}>Settings</h1><p className="text-sm mt-1" style={{ color: COLORS.sub }}>Manage your profile and notification preferences.</p></div>
      <Card className="p-5">
        <SectionTitle title="Profile" />
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold text-white" style={{ background: COLORS.primary }}>{u.initials}</div>
          <div><p className="font-semibold" style={{ color: COLORS.ink }}>{u.name}</p><p className="text-sm" style={{ color: COLORS.sub }}>{u.email}</p></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
          <div><label className="text-xs font-semibold" style={{ color: COLORS.ink }}>Role</label><div className="mt-1.5"><RoleBadge role={role} /></div></div>
          <div><label className="text-xs font-semibold" style={{ color: COLORS.ink }}>Department</label><p className="text-sm mt-2" style={{ color: COLORS.ink }}>{u.dept}</p></div>
        </div>
      </Card>
      <Card className="p-5">
        <SectionTitle title="Notification Preferences" />
        <div className="space-y-3">{["Email me on allocation approvals", "Email me on maintenance updates", "Email me on booking reminders", "Email me on audit discrepancies"].map((l) => (
          <label key={l} className="flex items-center justify-between text-sm"><span style={{ color: COLORS.ink }}>{l}</span><input type="checkbox" defaultChecked className="rounded" /></label>
        ))}</div>
      </Card>
    </div>
  );
}

/* ---------------------------------- APP SHELL ---------------------------------- */
export default function App() {
  const [role, setRole] = useState(null);
  const [page, setPage] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState("AF-0019");

  const [assets, setAssets] = useState([]);
  const [maintenanceList, setMaintenanceList] = useState([]);
  const [assetRequests, setAssetRequests] = usePersistentState("assetflow:requests", INITIAL_ASSET_REQUESTS);
  const [bookings, setBookings] = useState([]);
  const [token, setToken] = useState(null);

  useEffect(() => {
    if (role && token) {
      const headers = { 'Authorization': `Bearer ${token}` };
      Promise.all([
        fetch('http://localhost:5000/api/assets', { headers }).then(res => res.json()),
        fetch('http://localhost:5000/api/maintenance', { headers }).then(res => res.json()),
        fetch('http://localhost:5000/api/bookings', { headers }).then(res => res.json())
      ]).then(([assetsData, maintData, bookingsData]) => {
        if (Array.isArray(assetsData)) setAssets(assetsData);
        if (Array.isArray(maintData)) {
          setMaintenanceList(maintData.map(m => ({ id: m.RequestID, assetId: m.AssetID, issue: m.Issue, priority: m.Priority, status: m.Status, raisedBy: m.RaisedBy })));
        }
        if (Array.isArray(bookingsData)) {
          setBookings(bookingsData.map(b => ({ id: b.BookingID, resource: b.Resource, dept: b.Department, by: b.BookedBy, date: b.Date, slot: b.Slot })));
        }
      }).catch(err => console.error(err));
    }
  }, [role, token]);

  if (!role) return <LoginScreen onLogin={async (r) => { 
    setRole(r); 
    // Quick mockup integration with our new auth controller
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: CURRENT_USER[r].email, password: 'password' })
      });
      const data = await res.json();
      if(data.token) setToken(data.token);
    } catch(e) { console.error('Login error', e); }
  }} />;

  const goto = (p) => { setPage(p); setMobileOpen(false); };
  const nav = NAV.filter((n) => n.roles.includes(role));
  const pageLabel = NAV.find((n) => n.key === page)?.label || "Dashboard";
  const u = CURRENT_USER[role];

  const onMaintenanceAction = (id, status) => {
    setMaintenanceList((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
    if (status === "Approved") {
      const item = maintenanceList.find((m) => m.id === id);
      if (item) setAssets((prev) => prev.map((a) => (a.id === item.assetId ? { ...a, status: "Under Maintenance" } : a)));
    }
  };

  const onAssetRequestAction = (id, status) => {
    setAssetRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    if (status === "Approved") {
      const req = assetRequests.find((r) => r.id === id);
      if (req) setAssets((prev) => prev.map((a) => (a.id === req.assetId ? { ...a, status: "Allocated", holder: req.emp } : a)));
    }
  };

  const addAssetRequest = (asset, type) => {
    const emp = CURRENT_USER.Employee;
    setAssetRequests((prev) => [...prev, { id: "AR-" + Math.random().toString(36).slice(2, 6).toUpperCase(), assetId: asset.id, emp: emp.id, dept: emp.dept, type, status: "Pending" }]);
  };

  const onCreateBooking = (b) => setBookings((prev) => [...prev, b]);
  const onCancelBooking = (id) => setBookings((prev) => prev.filter((b) => b.id !== id));

  const effectivePage = nav.some((n) => n.key === page) || page === "passport" ? page : "dashboard";

  return (
    <div className="min-h-screen w-full flex" style={{ background: COLORS.bg, fontFamily: "Inter, ui-sans-serif, system-ui" }}>
      <style>{`
        ::-webkit-scrollbar{width:8px;height:8px} ::-webkit-scrollbar-thumb{background:${COLORS.border};border-radius:8px}
        table thead th { position: sticky; top: 0; }
        select option { background: ${COLORS.cardAlt}; color: ${COLORS.ink}; }
      `}</style>

      <aside className={`hidden md:flex flex-col border-r transition-all duration-200 sticky top-0 h-screen ${collapsed ? "w-[76px]" : "w-64"}`} style={{ background: COLORS.card, borderColor: COLORS.border }}>
        <div className="h-16 flex items-center justify-between px-4 border-b shrink-0" style={{ borderColor: COLORS.border }}>
          {!collapsed && (<div className="flex items-center gap-2"><div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: COLORS.primary }}><Boxes size={16} color="white" /></div><span className="font-bold text-sm" style={{ color: COLORS.ink }}>AssetFlow</span></div>)}
          <button onClick={() => setCollapsed(!collapsed)} className="p-1.5 rounded-lg hover:bg-white/5">{collapsed ? <ChevronRight size={16} style={{ color: COLORS.sub }} /> : <ChevronLeft size={16} style={{ color: COLORS.sub }} />}</button>
        </div>
        <nav className="flex-1 py-4 px-2.5 space-y-1 overflow-y-auto">
          {nav.map((n) => {
            const active = effectivePage === n.key;
            return (<button key={n.key} onClick={() => goto(n.key)} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors" style={{ background: active ? tint(COLORS.primary, "16") : "transparent", color: active ? COLORS.primary : COLORS.sub }}><n.icon size={17} />{!collapsed && <span className="text-left">{n.label}</span>}</button>);
          })}
        </nav>
        <div className="p-3 border-t shrink-0" style={{ borderColor: COLORS.border }}>
          {!collapsed && <div className="px-3 pb-2"><RoleBadge role={role} /></div>}
          <button onClick={() => { setRole(null); setPage("dashboard"); }} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium" style={{ color: COLORS.sub }}><LogOut size={17} />{!collapsed && "Sign out"}</button>
        </div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-64 p-3 space-y-1 overflow-y-auto" style={{ background: COLORS.card }}>
            {nav.map((n) => (<button key={n.key} onClick={() => goto(n.key)} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium" style={{ background: effectivePage === n.key ? tint(COLORS.primary, "16") : "transparent", color: effectivePage === n.key ? COLORS.primary : COLORS.sub }}><n.icon size={17} />{n.label}</button>))}
          </aside>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 sticky top-0 z-30 backdrop-blur border-b flex items-center justify-between px-4 md:px-6" style={{ background: "rgba(20,20,22,0.85)", borderColor: COLORS.border }}>
          <div className="flex items-center gap-3">
            <button className="md:hidden p-1.5" onClick={() => setMobileOpen(true)}><Menu size={20} style={{ color: COLORS.ink }} /></button>
            <div><p className="text-[11px] font-medium" style={{ color: COLORS.sub }}>AssetFlow / {pageLabel}</p><p className="text-sm font-bold hidden sm:block" style={{ color: COLORS.ink }}>{pageLabel}</p></div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl" style={{ background: COLORS.cardAlt }}><Search size={14} style={{ color: COLORS.sub }} /><input placeholder="Quick search…" className="bg-transparent outline-none text-sm w-40" style={{ color: COLORS.ink }} /></div>
            <button onClick={() => goto("notifications")} className="relative p-2 rounded-xl hover:bg-white/5"><Bell size={17} style={{ color: COLORS.sub }} /><span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full" style={{ background: COLORS.danger }} /></button>
            <div className="relative">
              <button onClick={() => setRoleMenuOpen(!roleMenuOpen)} className="flex items-center gap-2 pl-3 border-l" style={{ borderColor: COLORS.border }}>
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: ROLE_COLOR[role] }}>{u.initials}</div>
                <div className="hidden lg:block text-left"><p className="text-xs font-semibold" style={{ color: COLORS.ink }}>{u.name}</p><p className="text-[11px]" style={{ color: COLORS.sub }}>{role}</p></div>
                <ChevronDown size={14} style={{ color: COLORS.sub }} />
              </button>
              {roleMenuOpen && (
                <div className="absolute right-0 top-12 w-52 rounded-xl border shadow-lg z-40 p-2" style={{ background: COLORS.card, borderColor: COLORS.border }}>
                  <p className="text-[11px] font-semibold uppercase px-2 py-1" style={{ color: COLORS.sub }}>Switch role (demo)</p>
                  {ROLES.map((r) => (<button key={r} onClick={() => { setRole(r); setPage("dashboard"); setRoleMenuOpen(false); }} className="w-full text-left px-2 py-2 rounded-lg text-sm flex items-center justify-between hover:bg-white/5" style={{ color: COLORS.ink }}>{r} {role === r && <CheckCircle2 size={14} style={{ color: COLORS.primary }} />}</button>))}
                  <div className="border-t my-1" style={{ borderColor: COLORS.border }} />
                  <button onClick={() => { goto("settings"); setRoleMenuOpen(false); }} className="w-full text-left px-2 py-2 rounded-lg text-sm hover:bg-white/5" style={{ color: COLORS.ink }}>Settings</button>
                  <button onClick={() => setRole(null)} className="w-full text-left px-2 py-2 rounded-lg text-sm hover:bg-white/5" style={{ color: COLORS.danger }}>Sign out</button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 overflow-y-auto">
          {effectivePage === "dashboard" && role === "Admin" && <AdminDashboard goto={goto} assets={assets} maintenanceList={maintenanceList} assetRequests={assetRequests} bookings={bookings} />}
          {effectivePage === "dashboard" && role === "Department Head" && <DeptHeadDashboard assets={assets} assetRequests={assetRequests} onAssetRequestAction={onAssetRequestAction} maintenanceList={maintenanceList} onMaintenanceAction={onMaintenanceAction} />}
          {effectivePage === "dashboard" && role === "Employee" && <EmployeeDashboardPage goto={goto} assets={assets} assetRequests={assetRequests} maintenanceList={maintenanceList} bookings={bookings} />}
          {effectivePage === "dashboard" && role === "Auditor" && <AuditorDashboard goto={goto} />}
          {effectivePage === "orgsetup" && <OrgSetup />}
          {effectivePage === "directory" && <AssetDirectory goto={goto} setSelectedAsset={setSelectedAsset} role={role} assets={assets} onRequest={addAssetRequest} />}
          {effectivePage === "passport" && <AssetPassport selectedAsset={selectedAsset} assets={assets} />}
          {effectivePage === "allocation" && <Allocation assets={assets} assetRequests={assetRequests} onAssetRequestAction={onAssetRequestAction} />}
          {effectivePage === "booking" && <BookingCenter role={role} bookings={bookings} onCreateBooking={onCreateBooking} onCancelBooking={onCancelBooking} />}
          {effectivePage === "maintenance" && <Maintenance role={role} list={maintenanceList} onAction={onMaintenanceAction} />}
          {effectivePage === "audit" && <Audit role={role} />}
          {effectivePage === "reports" && <Reports role={role} assets={assets} />}
          {effectivePage === "notifications" && <NotificationsPage />}
          {effectivePage === "settings" && <SettingsPage role={role} />}
        </main>
      </div>
    </div>
  );
}
