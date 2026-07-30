import React, { useState } from "react";
import { PERSONAL_INFO } from "../data/portfolioData";
import {
  User,
  GraduationCap,
  MapPin,
  Building2,
  Calendar,
  Code,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Server,
  Layers,
  Database,
  Mail,
  Phone,
  Award,
  Cpu,
  Rocket,
  ArrowRight,
} from "lucide-react";

export const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    "bio" | "architecture" | "education"
  >("bio");

  return (
    <section
      id="about"
      className="py-24 relative overflow-hidden bg-[var(--color-bg-base)] border-t border-[var(--color-border)] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Real Portrait Photo Showcase */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-md group">
              <div className="relative rounded-2xl overflow-hidden border-2 border-[var(--color-border)] bg-[var(--color-surface-start)] shadow-none clay-card flex items-center justify-center h-[320px] sm:h-[380px] transition-transform duration-700 hover:scale-105 group-hover:rotate-2">
                <User className="w-32 h-32 text-[var(--color-primary)]" />

                {/* Floating Top Status Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <div className="px-3 py-1 rounded-full bg-[var(--color-surface-start)] border border-[var(--color-border)] text-[11px] font-mono font-bold text-violet-400 backdrop-blur-md shadow-sm flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-400"></span>
                    </span>
                    AVAILABLE FOR ROLES
                  </div>
                  <div className="px-3 py-1 rounded-full bg-[var(--color-surface-start)] border border-[var(--color-border)] text-[11px] font-mono text-[var(--color-primary-hover)] backdrop-blur-md">
                    Chennai, IN
                  </div>
                </div>

                {/* Bottom Info Card */}
                <div className="relative p-5 bg-[var(--color-surface-start)] border-t border-[var(--color-border)]">
                  <h3 className="text-lg font-bold text-[var(--color-text-heading)] flex items-center justify-between">
                    <span>{PERSONAL_INFO.name}</span>
                    <span className="text-xs font-mono text-[var(--color-primary-hover)] font-semibold">
                      B.E. CSE
                    </span>
                  </h3>
                  <p className="text-xs text-[var(--color-text-muted)] font-mono mt-0.5">
                    {PERSONAL_INFO.title} · {PERSONAL_INFO.currentWork.company}
                  </p>
                  <div className="mt-3 pt-3 border-t border-[var(--color-border)] grid grid-cols-2 gap-2 text-[11px] text-[var(--color-text-muted)] font-mono">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="flex items-center gap-1.5 hover:text-[var(--color-text-heading)] truncate transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-[var(--color-primary-hover)] shrink-0" />
                      <span className="truncate">{PERSONAL_INFO.email}</span>
                    </a>
                    <a
                      href={`tel:${PERSONAL_INFO.phone}`}
                      className="flex items-center gap-1.5 hover:text-[var(--color-text-heading)] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                      <span>{PERSONAL_INFO.phone}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Tabbed Detailed Profile */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Section Header (Moved to right column) */}
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left mb-10 lg:mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-surface-start)] border border-[var(--color-border)] text-[var(--color-primary)] text-xs font-mono uppercase tracking-wider mb-3 shadow-inner clay-btn">
                <User className="w-3.5 h-3.5" /> About The Developer
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--color-text-heading)]">
                Engineering Production Systems{" "}
                <span className="text-[var(--color-primary)]">End-to-End</span>
              </h2>
              <p className="text-sm sm:text-base text-[var(--color-text-muted)] mt-3">
                Passionate Java Full Stack Developer based in Chennai, crafting
                microservices, multi-portal platforms, and high-performance React
                user interfaces.
              </p>
              <div className="w-20 h-1 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] rounded-full mt-5 transition-colors" />
            </div>

            {/* Interactive Tab Navigation */}
            <div className="flex items-center gap-2 bg-[var(--color-surface-start)] p-1.5 rounded-2xl border border-[var(--color-border)] shadow-sm clay-card">
              <button
                onClick={() => setActiveTab("bio")}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  activeTab === "bio"
                    ? "bg-[var(--color-primary)] text-white shadow-sm clay-btn tech-glow"
                    : "text-[var(--color-text-muted)] hover:text-[var(--color-text-heading)]"
                }`}
              >
                <User className="w-4 h-4 text-white" />
                <span>Biography</span>
              </button>
              <button
                onClick={() => setActiveTab("architecture")}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  activeTab === "architecture"
                    ? "bg-[var(--color-primary)] text-white shadow-sm clay-btn tech-glow"
                    : "text-[var(--color-text-muted)] hover:text-[var(--color-text-heading)]"
                }`}
              >
                <Cpu className="w-4 h-4 text-[var(--color-primary-hover)]" />
                <span>Architecture</span>
              </button>
              <button
                onClick={() => setActiveTab("education")}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  activeTab === "education"
                    ? "bg-[var(--color-primary)] text-white shadow-sm clay-btn tech-glow"
                    : "text-[var(--color-text-muted)] hover:text-[var(--color-text-heading)]"
                }`}
              >
                <GraduationCap className="w-4 h-4 text-violet-300" />
                <span>Education</span>
              </button>
            </div>

            {/* Tab 1: Biography */}
            {activeTab === "bio" && (
              <div className="clay-card p-6 sm:p-8 rounded-2xl border border-[var(--color-border)] space-y-5 animate-fadeIn">
                <div className="space-y-4 text-[var(--color-text-body)] text-sm leading-relaxed">
                  <p>
                    I am a full-stack engineer dedicated to constructing
                    production-grade web systems. My expertise spans{" "}
                    <strong className="text-[var(--color-text-heading)] font-semibold">
                      Java, Spring Boot REST microservices, React.js single-page
                      interfaces, and MySQL relational modeling
                    </strong>
                    .
                  </p>
                  <p>
                    At{" "}
                    <strong className="text-[var(--color-primary-hover)]">
                      Hyperspace Soft, Chennai
                    </strong>
                    , I build high-concurrency production platforms — including
                    a 3-portal multi-vendor e-commerce marketplace with
                    commission split payouts, a medical booking platform with
                    real-time GPS collector tracking, and payroll & GST
                    compliance dashboards.
                  </p>
                  <p>
                    I take complete technical ownership from initial database
                    schema creation to clean, modular React frontend deployment.
                  </p>
                </div>
                {/* Key Pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[var(--color-border)]">
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-[var(--color-surface-start)] border border-[var(--color-border)] clay-btn">
                    <CheckCircle2 className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
                    <div>
                      <h4 className="text-xs font-bold text-[var(--color-text-heading)]">
                        End-to-End Delivery
                      </h4>
                      <p className="text-[11px] text-[var(--color-text-muted)]">
                        Database model to UI component styling
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-[var(--color-surface-start)] border border-[var(--color-border)] clay-btn">
                    <CheckCircle2 className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
                    <div>
                      <h4 className="text-xs font-bold text-[var(--color-text-heading)]">
                        Enterprise Security
                      </h4>
                      <p className="text-[11px] text-[var(--color-text-muted)]">
                        JWT, OAuth 2.0 & transactional OTP
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: System Architecture */}
            {activeTab === "architecture" && (
              <div className="clay-card p-6 sm:p-8 rounded-2xl border border-[var(--color-border)] space-y-4 animate-fadeIn">
                <h3 className="text-base font-bold text-[var(--color-text-heading)] flex items-center gap-2">
                  <Server className="w-4 h-4 text-[var(--color-primary-hover)]" />{" "}
                  Engineering Superpowers & Architectural Patterns
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="p-4 rounded-xl bg-[var(--color-surface-start)] border border-[var(--color-border)] clay-card">
                    <div className="text-xs font-mono font-bold text-[var(--color-primary-hover)] mb-1">
                      Multi-Portal Ecosystems
                    </div>
                    <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                      Architecting separate role-based portals (Admin, Merchant,
                      Client, Driver) on unified REST backends.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[var(--color-surface-start)] border border-[var(--color-border)] clay-card">
                    <div className="text-xs font-mono font-bold text-violet-300 mb-1">
                      Real-Time Telematics
                    </div>
                    <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                      GPS location tracking and dynamic route assignments for
                      medical logistics dispatch.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[var(--color-surface-start)] border border-[var(--color-border)] clay-card">
                    <div className="text-xs font-mono font-bold text-white mb-1">
                      Financial Calculations
                    </div>
                    <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                      Automated commission fee splitting, GST tax rules, and PDF
                      payslip generation.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[var(--color-surface-start)] border border-[var(--color-border)] clay-card">
                    <div className="text-xs font-mono font-bold text-violet-300 mb-1">
                      Sub-100ms Database Queries
                    </div>
                    <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                      Optimized Spring Data JPA queries, MySQL indexing, and
                      ACID transaction locking.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: Education */}
            {activeTab === "education" && (
              <div className="clay-card p-6 sm:p-8 rounded-2xl border border-[var(--color-border)] space-y-5 animate-fadeIn">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-[var(--color-surface-start)] border border-[var(--color-border)] clay-card">
                  <div className="p-3 rounded-xl bg-[var(--color-primary)] text-white shadow-inner">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[var(--color-primary-hover)] font-bold uppercase tracking-wider">
                      {PERSONAL_INFO.education.period}
                    </span>
                    <h3 className="text-base font-bold text-[var(--color-text-heading)]">
                      {PERSONAL_INFO.education.degree}
                    </h3>
                    <p className="text-xs text-[var(--color-text-muted)] font-semibold mt-1">
                      {PERSONAL_INFO.education.college}
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)] mt-1">
                      {PERSONAL_INFO.education.location}
                    </p>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-[var(--color-surface-start)] border border-[var(--color-border)] space-y-2 clay-card">
                  <h4 className="text-xs font-mono text-[var(--color-primary-hover)] font-bold uppercase tracking-wider">
                    Core Engineering Coursework
                  </h4>
                  <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                    Data Structures & Algorithms, Object-Oriented Software
                    Design (Java), Database Management Systems (SQL), Operating
                    Systems, Web Technologies, Computer Networks.
                  </p>
                </div>
              </div>
            )}

            {/* Live Metrics Grid Banner */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="clay-card p-4 rounded-2xl border border-[var(--color-border)] text-center">
                <div className="text-2xl sm:text-3xl font-black text-[var(--color-primary)]">
                  9+
                </div>
                <div className="text-[11px] text-[var(--color-text-muted)] mt-1 font-mono">
                  Deployed Live Apps
                </div>
              </div>
              <div className="clay-card p-4 rounded-2xl border border-[var(--color-border)] text-center">
                <div className="text-2xl sm:text-3xl font-black text-[var(--color-primary-hover)]">
                  &lt;100ms
                </div>
                <div className="text-[11px] text-[var(--color-text-muted)] mt-1 font-mono">
                  API Query Latency
                </div>
              </div>
              <div className="clay-card p-4 rounded-2xl border border-[var(--color-border)] text-center">
                <div className="text-2xl sm:text-3xl font-black text-violet-400">
                  3-Portal
                </div>
                <div className="text-[11px] text-[var(--color-text-muted)] mt-1 font-mono">
                  Ecosystem Apps
                </div>
              </div>
              <div className="clay-card p-4 rounded-2xl border border-[var(--color-border)] text-center">
                <div className="text-2xl sm:text-3xl font-black text-white">
                  100%
                </div>
                <div className="text-[11px] text-[var(--color-text-muted)] mt-1 font-mono">
                  Full-Stack Autonomy
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
