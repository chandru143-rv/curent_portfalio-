import React from "react";
import {
  Building2,
  Stethoscope,
  GraduationCap,
  Users,
  DollarSign,
  Hotel,
  FileSpreadsheet,
  Gauge,
  Cpu,
  Truck,
  Receipt,
  Search,
  Calendar,
  CheckCircle2,
  Clock,
  ShieldAlert,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

interface ProjectScreenshotMockupProps {
  projectId: string;
}

export const ProjectScreenshotMockup: React.FC<
  ProjectScreenshotMockupProps
> = ({ projectId }) => {
  switch (projectId) {
    case "shashtik-hospital":
      return (
        <div className="w-full h-48 bg-[var(--color-surface-start)] rounded-t-xl overflow-hidden border-b border-[var(--color-border)] relative group-hover:scale-[1.02] transition-transform duration-300">
          {/* Header Bar */}
          <div className="bg-[var(--color-bg-base)] px-3 py-1.5 flex items-center justify-between border-b border-[var(--color-border)] text-[10px] text-[var(--color-text-muted)]">
            <div className="flex items-center gap-1.5 font-bold text-violet-400">
              <Stethoscope className="w-3.5 h-3.5 text-violet-400" />
              <span>SHASHTIK HOSPITAL</span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[9px]">
              <span className="text-white font-bold bg-violet-950/60 px-1.5 py-0.5 rounded border border-violet-800/40">
                EMERGENCY: 104
              </span>
              <span className="text-[var(--color-text-muted)] hidden sm:inline">
                Find Doctor
              </span>
            </div>
          </div>
          {/* Banner */}
          <div className="p-3 bg-gradient-to-r from-slate-900 via-violet-950/80 to-slate-900">
            <div className="text-[11px] font-extrabold text-white uppercase tracking-wider mb-0.5 flex items-center gap-1">
              <span className="text-violet-400">QUICK SMART MEDIC</span>
            </div>
            <p className="text-[9px] text-gray-300">
              Find Speciality Doctors & Book Slot
            </p>
          </div>
          {/* Content Cards Preview */}
          <div className="p-2.5 grid grid-cols-2 gap-2 bg-[var(--color-bg-base)]">
            <div className="p-2 rounded bg-[var(--color-surface-start)] border border-[var(--color-border)] flex items-start gap-1.5">
              <div className="w-6 h-6 rounded-full font-mono bg-[var(--color-primary)] text-white flex items-center justify-center shrink-0 text-[10px] font-bold">
                DR
              </div>
              <div>
                <p className="text-[10px] font-bold text-[var(--color-text-heading)] leading-tight">
                  Dr. S. Subramanian
                </p>
                <p className="text-[8px] text-[var(--color-text-muted)]">
                  M.B.B.S, Orthopaedics
                </p>
                <span className="inline-block mt-1 text-[8px] bg-violet-950 text-violet-400 px-1 py-0.2 rounded">
                  Available Today
                </span>
              </div>
            </div>
            <div className="space-y-1">
              <div className="px-2 py-1 rounded bg-[var(--color-surface-start)] border border-[var(--color-border)] text-[9px] text-[var(--color-text-muted)] flex justify-between">
                <span>Cardiology</span>
                <span className="text-violet-400 font-mono">12 Specialists</span>
              </div>
              <div className="px-2 py-1 rounded bg-[var(--color-surface-start)] border border-[var(--color-border)] text-[9px] text-[var(--color-text-muted)] flex justify-between">
                <span>Gynecomastia</span>
                <span className="text-violet-400 font-mono">Verified</span>
              </div>
            </div>
          </div>
        </div>
      );
    case "service-vendor":
      return (
        <div className="w-full h-48 bg-[var(--color-bg-base)] rounded-t-xl overflow-hidden border-b border-[var(--color-border)] flex relative group-hover:scale-[1.02] transition-transform duration-300">
          {/* Left Sidebar */}
          <div className="w-1/3 bg-[var(--color-surface-start)] border-r border-[var(--color-border)] p-2 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1 text-[10px] font-bold text-violet-400 mb-2 pb-1 border-b border-[var(--color-border)]">
                <GraduationCap className="w-3 h-3 text-violet-400" />
                <span className="truncate">Dental ERP / Admin</span>
              </div>
              <div className="space-y-1 text-[8px] text-[var(--color-text-muted)]">
                <div className="p-1 rounded font-mono bg-[var(--color-primary)] text-white font-medium">
                  Dashboard
                </div>
                <div className="p-1 hover:bg-[var(--color-bg-base)] rounded transition-colors">
                  Academic Setup
                </div>
                <div className="p-1 hover:bg-[var(--color-bg-base)] rounded transition-colors">
                  Faculty Roster
                </div>
                <div className="p-1 hover:bg-[var(--color-bg-base)] rounded transition-colors">
                  Assignments
                </div>
              </div>
            </div>
            <div className="text-[7px] text-[var(--color-text-muted)] font-mono">
              v2.4 Production
            </div>
          </div>
          {/* Right Main Body */}
          <div className="flex-1 p-2 bg-[var(--color-bg-base)]">
            <div className="text-[10px] font-bold text-[var(--color-text-heading)] mb-2">
              Admin Dashboard Overview
            </div>
            {/* Stat Cards Grid */}
            <div className="grid grid-cols-2 gap-1.5 mb-2">
              <div className="p-1.5 rounded bg-[var(--color-surface-start)] border border-[var(--color-border)]">
                <p className="text-[7px] text-[var(--color-text-muted)]">
                  Total Students
                </p>
                <p className="text-[11px] font-extrabold text-violet-400">
                  450
                </p>
              </div>
              <div className="p-1.5 rounded bg-[var(--color-surface-start)] border border-[var(--color-border)]">
                <p className="text-[7px] text-[var(--color-text-muted)]">
                  Total Faculty
                </p>
                <p className="text-[11px] font-extrabold text-violet-400">35</p>
              </div>
              <div className="p-1.5 rounded bg-[var(--color-surface-start)] border border-[var(--color-border)]">
                <p className="text-[7px] text-[var(--color-text-muted)]">
                  Revenue (6Mo)
                </p>
                <p className="text-[11px] font-extrabold text-violet-400">
                  ₹450K
                </p>
              </div>
              <div className="p-1.5 rounded bg-[var(--color-surface-start)] border border-[var(--color-border)]">
                <p className="text-[7px] text-[var(--color-text-muted)]">
                  Attendance Rate
                </p>
                <p className="text-[11px] font-extrabold text-violet-400">
                  92.5%
                </p>
              </div>
            </div>
            {/* Mini Chart representation */}
            <div className="p-1.5 rounded bg-[var(--color-surface-start)] border border-[var(--color-border)]">
              <div className="flex justify-between text-[7px] text-[var(--color-text-muted)] mb-1">
                <span>Admissions & Fee Trends</span>
                <span className="text-violet-400">+14.2%</span>
              </div>
              <div className="h-4 flex items-end gap-1 px-1">
                <div className="w-1/5 bg-violet-600 h-2/3 rounded-t" />
                <div className="w-1/5 bg-violet-500 h-3/4 rounded-t" />
                <div className="w-1/5 bg-violet-400 h-1/2 rounded-t" />
                <div className="w-1/5 bg-violet-500 h-full rounded-t" />
                <div className="w-1/5 bg-violet-400 h-4/5 rounded-t" />
              </div>
            </div>
          </div>
        </div>
      );
    case "hyperspace-payroll":
      return (
        <div className="w-full h-48 bg-[var(--color-bg-base)] rounded-t-xl overflow-hidden border-b border-[var(--color-border)] flex relative group-hover:scale-[1.02] transition-transform duration-300">
          {/* Left Menu */}
          <div className="w-1/3 bg-[var(--color-surface-start)] border-r border-[var(--color-border)] p-2">
            <div className="flex items-center gap-1 text-[9px] font-bold text-violet-400 mb-2 pb-1 border-b border-[var(--color-border)]">
              <Users className="w-3 h-3 text-violet-400" />
              <span className="truncate">Hyperspace Payroll</span>
            </div>
            <div className="space-y-1 text-[8px] text-[var(--color-text-muted)]">
              <div className="p-1 font-mono bg-[var(--color-primary)] text-white font-medium rounded">
                Dashboard
              </div>
              <div className="p-1 hover:bg-[var(--color-bg-base)] rounded transition-colors">
                Manage Employee
              </div>
              <div className="p-1 hover:bg-[var(--color-bg-base)] rounded transition-colors">
                Salary Structure
              </div>
              <div className="p-1 hover:bg-[var(--color-bg-base)] rounded transition-colors">
                Attendance & Leaves
              </div>
              <div className="p-1 hover:bg-[var(--color-bg-base)] rounded transition-colors">
                Payroll Processing
              </div>
            </div>
          </div>
          {/* Right Content */}
          <div className="flex-1 p-2 bg-[var(--color-bg-base)]">
            <div className="text-[10px] font-bold text-[var(--color-text-heading)] mb-2">
              Payroll Dashboard
            </div>
            <div className="grid grid-cols-2 gap-1.5 mb-2">
              <div className="p-1.5 rounded bg-[var(--color-surface-start)] border border-[var(--color-border)]">
                <p className="text-[7px] text-[var(--color-text-muted)]">
                  Total Employees
                </p>
                <p className="text-[12px] font-extrabold text-[var(--color-text-heading)]">
                  100%
                </p>
              </div>
              <div className="p-1.5 rounded bg-[var(--color-surface-start)] border border-[var(--color-border)]">
                <p className="text-[7px] text-[var(--color-text-muted)]">
                  Attendance Rate
                </p>
                <p className="text-[12px] font-extrabold text-violet-400">
                  100%
                </p>
              </div>
            </div>
            <div className="p-2 rounded bg-[var(--color-surface-start)] border border-[var(--color-border)]">
              <div className="flex justify-between text-[8px] text-[var(--color-text-muted)] mb-1">
                <span>Payroll Processing Status</span>
                <span className="text-violet-400 font-mono">
                  100% Verified
                </span>
              </div>
              <div className="w-full bg-[var(--color-bg-base)] h-2 rounded-full overflow-hidden">
                <div className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] h-full w-full" />
              </div>
              <p className="text-[7px] text-[var(--color-text-muted)] mt-1">
                Automatic PDF payslips generated & archived
              </p>
            </div>
          </div>
        </div>
      );
    case "easybooking-hotels":
      return (
        <div className="w-full h-48 bg-[var(--color-bg-base)] rounded-t-xl overflow-hidden border-b border-[var(--color-border)] relative group-hover:scale-[1.02] transition-transform duration-300">
          {/* Header Nav */}
          <div className="bg-violet-950/80 px-3 py-1.5 flex items-center justify-between border-b border-violet-800/40 text-[10px]">
            <div className="flex items-center gap-1.5 font-bold text-violet-300">
              <Hotel className="w-3.5 h-3.5 text-violet-400" />
              <span>EasyBooking Hotels</span>
            </div>
            <span className="text-[8px] font-mono bg-[var(--color-primary)] text-white px-1.5 py-0.5 rounded">
              5,000+ Premium Stays
            </span>
          </div>
          {/* Hero Header */}
          <div className="p-3 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] border-b border-[var(--color-border)] transition-colors">
            <span className="text-[8px] font-mono text-white uppercase tracking-wider block">
              Handpicked Luxury Stays
            </span>
            <p className="text-[11px] font-bold text-white mt-0.5">
              Find a place that feels worth the trip
            </p>
            {/* Search Bar */}
            <div className="mt-2 bg-[var(--color-surface-start)] border border-[var(--color-border)] rounded p-1 flex items-center justify-between text-[8px] text-[var(--color-text-muted)]">
              <div className="flex items-center gap-1">
                <Search className="w-2.5 h-2.5 text-violet-400" />
                <span>City, hotel, or neighborhood...</span>
              </div>
              <span className="bg-violet-600 text-white px-2 py-0.5 rounded text-[7px] font-bold">
                SEARCH
              </span>
            </div>
          </div>
          <div className="p-2 bg-[var(--color-bg-base)] flex items-center justify-between text-[8px] text-[var(--color-text-muted)] font-mono">
            <span>All Hotels — 3 Properties Verified</span>
            <span className="text-violet-400 font-bold">
              Instant Confirmation
            </span>
          </div>
        </div>
      );
    case "hyperspace-gst":
      return (
        <div className="w-full h-48 bg-[var(--color-bg-base)] rounded-t-xl overflow-hidden border-b border-[var(--color-border)] flex relative group-hover:scale-[1.02] transition-transform duration-300">
          <div className="w-1/3 bg-[var(--color-surface-start)] border-r border-[var(--color-border)] p-2">
            <div className="flex items-center gap-1 text-[9px] font-bold text-violet-400 mb-2 pb-1 border-b border-[var(--color-border)]">
              <FileSpreadsheet className="w-3 h-3 text-violet-400" />
              <span>GST Filing</span>
            </div>
            <div className="space-y-1 text-[8px] text-[var(--color-text-muted)]">
              <div className="p-1 font-mono bg-[var(--color-primary)] text-white font-medium rounded">
                Dashboard
              </div>
              <div className="p-1 hover:bg-[var(--color-bg-base)] rounded transition-colors">
                Company Profile
              </div>
              <div className="p-1 hover:bg-[var(--color-bg-base)] rounded transition-colors">
                HSN Codes
              </div>
              <div className="p-1 hover:bg-[var(--color-bg-base)] rounded transition-colors">
                Create Sale Invoices
              </div>
            </div>
          </div>
          <div className="flex-1 p-2 bg-[var(--color-bg-base)]">
            <div className="text-[10px] font-bold text-[var(--color-text-heading)] mb-1.5">
              Financial GST Dashboard
            </div>
            <div className="p-2 rounded bg-violet-600 hover:bg-violet-500/40 border border-violet-900/40 mb-2 transition-colors">
              <p className="text-[8px] font-bold text-violet-300">
                Default Company-012
              </p>
              <p className="text-[7px] font-mono text-gray-200">
                GSTIN: 123456789012
              </p>
              <div className="mt-1 flex items-center justify-between text-[7px]">
                <span className="text-violet-400 font-bold">
                  CGST / SGST / IGST Auto-Calc
                </span>
                <span className="text-violet-300">PDF Invoices</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1 text-[7px]">
              <div className="p-1 rounded bg-[var(--color-surface-start)] border border-[var(--color-border)] text-[var(--color-text-muted)] text-center">
                Month:{" "}
                <strong className="text-[var(--color-text-heading)]">
                  July 2026
                </strong>
              </div>
              <div className="p-1 rounded bg-[var(--color-surface-start)] border border-[var(--color-border)] text-[var(--color-text-muted)] text-center">
                Profit Margin:{" "}
                <strong className="text-violet-400">Tracked</strong>
              </div>
            </div>
          </div>
        </div>
      );
    case "easybooking-admin":
      return (
        <div className="w-full h-48 bg-[var(--color-bg-base)] rounded-t-xl overflow-hidden border-b border-[var(--color-border)] relative group-hover:scale-[1.02] transition-transform duration-300">
          <div className="bg-[var(--color-surface-start)] px-3 py-1.5 flex items-center justify-between border-b border-[var(--color-border)] text-[10px]">
            <div className="flex items-center gap-1.5 font-bold text-violet-400">
              <Gauge className="w-3.5 h-3.5 text-violet-400" />
              <span>EasyBooking Admin (ragnayaki)</span>
            </div>
            <span className="text-[8px] font-mono text-violet-400 bg-violet-950/60 px-1.5 py-0.5 rounded border border-violet-800/40">
              Active Dashboard
            </span>
          </div>
          <div className="p-2.5 grid grid-cols-2 gap-2 bg-[var(--color-bg-base)]">
            <div className="p-1.5 rounded bg-[var(--color-surface-start)] border border-[var(--color-border)]">
              <p className="text-[7px] text-[var(--color-text-muted)] uppercase">
                Total Revenue
              </p>
              <p className="text-[11px] font-extrabold text-violet-400">
                $0 (+12.5%)
              </p>
            </div>
            <div className="p-1.5 rounded bg-[var(--color-surface-start)] border border-[var(--color-border)]">
              <p className="text-[7px] text-[var(--color-text-muted)] uppercase">
                Active Bookings
              </p>
              <p className="text-[11px] font-extrabold text-violet-400">
                0 (+8.7%)
              </p>
            </div>
            <div className="p-1.5 rounded bg-[var(--color-surface-start)] border border-[var(--color-border)]">
              <p className="text-[7px] text-[var(--color-text-muted)] uppercase">
                Occupancy Rate
              </p>
              <p className="text-[11px] font-extrabold text-violet-400">0%</p>
            </div>
            <div className="p-1.5 rounded bg-[var(--color-surface-start)] border border-[var(--color-border)]">
              <p className="text-[7px] text-[var(--color-text-muted)] uppercase">
                Available Rooms
              </p>
              <p className="text-[11px] font-extrabold text-violet-400">
                0 (+4.3%)
              </p>
            </div>
          </div>
          <div className="px-2.5 pb-2 bg-[var(--color-bg-base)]">
            <p className="text-[7px] font-mono text-[var(--color-text-muted)] mb-1">
              Popular Room Features:
            </p>
            <div className="flex flex-wrap gap-1 text-[7px]">
              <span className="px-1.5 py-0.5 rounded bg-[var(--color-surface-start)] border border-[var(--color-border)] text-[var(--color-text-muted)]">
                WiFi
              </span>
              <span className="px-1.5 py-0.5 rounded bg-[var(--color-surface-start)] border border-[var(--color-border)] text-[var(--color-text-muted)]">
                Breakfast
              </span>
              <span className="px-1.5 py-0.5 rounded bg-[var(--color-surface-start)] border border-[var(--color-border)] text-[var(--color-text-muted)]">
                Smart TV
              </span>
              <span className="px-1.5 py-0.5 rounded bg-[var(--color-surface-start)] border border-[var(--color-border)] text-[var(--color-text-muted)]">
                Spa Bath
              </span>
            </div>
          </div>
        </div>
      );
    case "supernova-instruments":
      return (
        <div className="w-full h-48 bg-[var(--color-bg-base)] rounded-t-xl overflow-hidden border-b border-[var(--color-border)] relative group-hover:scale-[1.02] transition-transform duration-300">
          <div className="bg-[var(--color-surface-start)] px-3 py-1.5 flex items-center justify-between border-b border-[var(--color-border)] text-[10px]">
            <div className="flex items-center gap-1.5 font-bold text-white">
              <Cpu className="w-3.5 h-3.5 text-white" />
              <span>Supernova Instruments</span>
            </div>
            <div className="flex items-center gap-2 text-[8px] font-bold">
              <span className="bg-violet-600 text-white px-1.5 py-0.5 rounded">
                HOME
              </span>
              <span className="text-[var(--color-text-muted)]">ABOUT US</span>
              <span className="text-[var(--color-text-muted)]">SERVICES</span>
            </div>
          </div>
          <div className="p-3 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] transition-colors h-full">
            <p className="text-[10px] font-extrabold text-white leading-snug">
              Global Excellence in Control & Instrumentation Solutions
            </p>
            <p className="text-[8px] text-gray-200 mt-1 leading-relaxed">
              Industrial sensors, flow meters, automation controllers &
              scientific instruments.
            </p>
            <div className="mt-2 flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-violet-600 text-white text-[8px] font-bold">
                Get Quote
              </span>
              <span className="text-[8px] font-mono text-gray-200">
                Technical Datasheets
              </span>
            </div>
          </div>
        </div>
      );
    case "hyperspace-tms":
      return (
        <div className="w-full h-48 bg-[var(--color-bg-base)] rounded-t-xl overflow-hidden border-b border-[var(--color-border)] relative group-hover:scale-[1.02] transition-transform duration-300">
          <div className="bg-[var(--color-surface-start)] px-3 py-1.5 flex items-center justify-between border-b border-[var(--color-border)] text-[10px]">
            <div className="flex items-center gap-1.5 font-bold text-violet-400">
              <Truck className="w-3.5 h-3.5 text-violet-400" />
              <span>Hyperspace TMS</span>
            </div>
            <span className="text-[8px] font-mono text-violet-300 bg-violet-950/60 px-1.5 py-0.5 rounded">
              Fleet Logistics
            </span>
          </div>
          <div className="p-3 bg-[var(--color-bg-base)] grid grid-cols-2 gap-2 h-full">
            <div className="p-2 rounded bg-[var(--color-surface-start)] border border-[var(--color-border)] flex flex-col justify-between">
              <div>
                <p className="text-[9px] font-bold text-[var(--color-text-heading)]">
                  System Login
                </p>
                <p className="text-[7px] text-[var(--color-text-muted)] mt-0.5">
                  support@hyperspacesoft.com
                </p>
              </div>
              <div className="bg-violet-600 text-white text-[8px] font-bold py-1 rounded text-center">
                Secure Login →
              </div>
            </div>
            <div className="p-2 rounded bg-[var(--color-surface-start)] border border-[var(--color-border)] flex flex-col justify-center">
              <p className="text-[8px] font-bold text-[var(--color-text-heading)]">
                Hospital Logistics & Tracking
              </p>
              <p className="text-[7px] text-[var(--color-text-muted)] mt-1">
                Manage transport routes & driver status
              </p>
            </div>
          </div>
        </div>
      );
    case "hyberbills":
      return (
        <div className="w-full h-48 bg-[var(--color-bg-base)] rounded-t-xl overflow-hidden border-b border-[var(--color-border)] relative group-hover:scale-[1.02] transition-transform duration-300">
          <div className="bg-[var(--color-surface-start)] px-3 py-1.5 flex items-center justify-between border-b border-[var(--color-border)] text-[10px]">
            <div className="flex items-center gap-1.5 font-bold text-violet-400">
              <Receipt className="w-3.5 h-3.5 text-violet-400" />
              <span>HyberBills POS</span>
            </div>
            <span className="text-[8px] font-mono text-violet-400 bg-violet-950/60 px-1.5 py-0.5 rounded">
              Trusted by 1 Crore+
            </span>
          </div>
          <div className="p-3 bg-gradient-to-r from-slate-950 via-violet-950/40 to-slate-900 h-full">
            <p className="text-[11px] font-extrabold text-white">
              Inventory & GST Billing Made Simple
            </p>
            <p className="text-[8px] text-gray-300 mt-1">
              Complete billing, inventory, and accounting for modern Indian
              businesses.
            </p>
            <div className="mt-2 inline-block px-2.5 py-1 rounded bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-[8px] font-bold shadow transition-colors">
              Download Free App
            </div>
          </div>
        </div>
      );
    default:
      return (
        <div className="w-full h-48 bg-[var(--color-surface-start)] rounded-t-xl flex items-center justify-center border-b border-[var(--color-border)]">
          <Building2 className="w-8 h-8 text-[var(--color-text-muted)]" />
        </div>
      );
  }
};
