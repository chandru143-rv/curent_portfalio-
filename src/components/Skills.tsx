import React, { useState } from "react";
import { SKILL_CATEGORIES } from "../data/portfolioData";
import {
  Code2,
  Atom,
  Palette,
  Layout,
  Box,
  Coffee,
  Server,
  Cpu,
  Network,
  DatabaseZap,
  ShieldCheck,
  Database,
  Key,
  Smartphone,
  Lock,
  GitBranch,
  Send,
  Wrench,
  Code,
  Terminal,
  CpuIcon,
  Sparkles,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Atom,
  Code2,
  Palette,
  Layout,
  Box,
  Coffee,
  Server,
  Cpu,
  Network,
  DatabaseZap,
  ShieldCheck,
  Database,
  Key,
  Smartphone,
  Lock,
  GitBranch,
  Send,
  Wrench,
  Code,
  Terminal,
};

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("All");

  const categories = ["All", ...SKILL_CATEGORIES.map((cat) => cat.title)];
  const filteredCategories =
    activeTab === "All"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.title === activeTab);

  return (
    <section
      id="skills"
      className="py-24 relative bg-[var(--color-bg-base)] border-y border-[var(--color-border)] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-surface-start)] border border-[var(--color-border)] text-[var(--color-primary)] text-xs font-mono uppercase tracking-wider mb-3 shadow-inner clay-btn">
            <CpuIcon className="w-3.5 h-3.5 text-[var(--color-primary)]" />{" "}
            Technical Expertise
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-text-heading)]">
            Skills &{" "}
            <span className="text-[var(--color-primary)]">
              Core Competencies
            </span>
          </h2>
          <p className="text-sm text-[var(--color-text-muted)] max-w-xl mt-3">
            Comprehensive full-stack toolset honed through building production
            web applications, backend microservices, and client user interfaces.
          </p>
          <div className="w-20 h-1 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] rounded-full mt-4 transition-colors" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer clay-btn ${
                activeTab === cat
                  ? "bg-[var(--color-primary)] text-white shadow-sm tech-glow"
                  : "bg-[var(--color-surface-start)] text-[var(--color-text-muted)] hover:text-[var(--color-text-heading)] border border-[var(--color-border)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid Grouped by Category */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredCategories.map((category) => (
            <div
              key={category.title}
              className="clay-card p-6 rounded-2xl border border-[var(--color-border)] space-y-5 transition-all duration-300"
            >
              <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
                <h3 className="text-lg font-bold text-[var(--color-text-heading)] flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-primary)] shadow-sm"></span>
                  {category.title}
                </h3>
                <span className="text-xs font-mono text-[var(--color-primary)] bg-[var(--color-surface-start)] px-2.5 py-1 rounded-full border border-[var(--color-border)] clay-btn">
                  {category.skills.length} Skills
                </span>
              </div>
              <div className="space-y-4">
                {category.skills.map((skill) => {
                  const IconComponent = iconMap[skill.icon] || Code2;
                  return (
                    <div key={skill.name} className="group">
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <div className="flex items-center gap-2.5">
                          {/* Clay-style icon container */}
                          <div className="p-1.5 rounded-lg bg-[var(--color-surface-start)] border border-[var(--color-border)] text-[var(--color-primary)] transition-colors clay-btn group-hover:text-[var(--color-primary-hover)]">
                            <IconComponent className="w-4 h-4" />
                          </div>
                          <span className="font-semibold text-[var(--color-text-heading)] transition-colors">
                            {skill.name}
                          </span>
                          {skill.popular && (
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-md bg-[var(--color-surface-start)] text-[var(--color-primary)] border border-[var(--color-border)] font-semibold clay-btn">
                              Core
                            </span>
                          )}
                        </div>
                        <span className="font-mono text-[var(--color-primary)] font-bold transition-colors">
                          {skill.level}%
                        </span>
                      </div>
                      {/* Skill Level Bar */}
                      <div className="w-full h-2.5 bg-[var(--color-surface-start)] rounded-full overflow-hidden p-0.5 border border-[var(--color-border)] clay-btn">
                        <div
                          className="h-full rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] transition-all duration-700 ease-out shadow-sm"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Badge Cloud Footer */}
        <div className="mt-12 p-6 clay-card rounded-2xl border border-[var(--color-border)] text-center">
          <p className="text-xs font-mono text-[var(--color-primary-hover)] uppercase tracking-widest mb-4 font-semibold">
            Full Development Ecosystem
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              "Java 17/21",
              "Spring Boot 3",
              "Spring Data JPA",
              "Spring Security",
              "React 18/19",
              "JavaScript ES6+",
              "Tailwind CSS v4",
              "MySQL 8.0",
              "JWT Tokens",
              "Google OAuth 2.0",
              "OTP Services",
              "REST APIs",
              "Maven",
              "Git",
              "Postman",
              "IntelliJ IDEA",
              "VS Code",
            ].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded-lg text-xs font-mono text-[var(--color-text-heading)] bg-[var(--color-surface-start)] border border-[var(--color-border)] hover:text-[var(--color-primary)] transition-all cursor-default hover:scale-105 clay-btn"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
