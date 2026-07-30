import React from "react";
import { EXPERIENCES } from "../data/portfolioData";
import {
  Briefcase,
  Calendar,
  MapPin,
  Building2,
  CheckCircle2,
  ChevronRight,
  Sparkles,
} from "lucide-react";

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-24 relative overflow-hidden bg-[var(--color-bg-base)] transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-surface-start)] border border-[var(--color-border)] text-[var(--color-primary-hover)] text-xs font-mono uppercase tracking-wider mb-3 shadow-inner clay-btn">
            <Briefcase className="w-3.5 h-3.5 text-[var(--color-primary-hover)]" />{" "}
            Career Journey
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-text-heading)]">
            Work Experience &{" "}
            <span className="text-[var(--color-primary)]">
              Production Track Record
            </span>
          </h2>
          <p className="text-sm text-[var(--color-text-muted)] max-w-xl mt-3">
            Full-stack engineering experience building production web
            applications, multi-portal platforms, and real-time medical
            logistics.
          </p>
          <div className="w-20 h-1 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] rounded-full mt-4 transition-colors" />
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-[var(--color-border)] space-y-12 ml-2 sm:ml-6">
          {EXPERIENCES.map((exp) => (
            <div key={exp.id} className="relative group">
              {/* Timeline Indicator Node */}
              <div
                className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  exp.current
                    ? "bg-[var(--color-primary-hover)] border-[var(--color-primary-hover)] shadow-sm glow-indigo"
                    : "bg-[var(--color-surface-start)] border-[var(--color-border)] group-hover:border-[var(--color-primary-hover)]"
                }`}
              >
                {exp.current ? (
                  <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-[var(--color-text-muted)] group-hover:bg-[var(--color-primary-hover)]" />
                )}
              </div>

              {/* Experience Card */}
              <div className="clay-card p-6 sm:p-8 rounded-2xl border border-[var(--color-border)] relative hover:border-[var(--color-primary)] transition-all duration-300">
                {/* Header Info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 border-b border-[var(--color-border)] pb-4">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-xl font-bold text-[var(--color-text-heading)]">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider rounded-full bg-[var(--color-surface-start)] text-[var(--color-primary)] border border-violet-500/40 clay-btn">
                          Present Role
                        </span>
                      )}
                      <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-[var(--color-surface-start)] text-[var(--color-text-muted)] border border-[var(--color-border)] clay-btn">
                        {exp.type}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-[var(--color-primary-hover)] mt-1 font-semibold">
                      <span className="flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5" /> {exp.company}
                      </span>
                      <span className="text-[var(--color-text-muted)]">•</span>
                      <span className="flex items-center gap-1 text-[var(--color-text-muted)] font-normal">
                        <MapPin className="w-3.5 h-3.5 text-[var(--color-primary-hover)]" />{" "}
                        {exp.location}
                      </span>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-surface-start)] border border-[var(--color-border)] text-xs font-mono text-[var(--color-text-heading)] self-start sm:self-center font-medium clay-btn">
                    <Calendar className="w-3.5 h-3.5 text-violet-400" />{" "}
                    {exp.period}
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-[var(--color-text-body)] mb-6 leading-relaxed">
                  {exp.description}
                </p>

                {/* Key Achievements Bullet List */}
                <div className="space-y-2.5 mb-6">
                  <h4 className="text-xs font-mono uppercase text-[var(--color-primary-hover)] font-semibold tracking-wider">
                    Key Deliverables & System Achievements:
                  </h4>
                  {exp.achievements.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-xs text-[var(--color-text-heading)]"
                    >
                      <ChevronRight className="w-4 h-4 text-[var(--color-primary-hover)] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="pt-4 border-t border-[var(--color-border)] flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono text-[var(--color-primary-hover)] font-semibold mr-1">
                    Stack:
                  </span>
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-[11px] font-mono font-semibold rounded-lg bg-[var(--color-surface-start)] text-[var(--color-primary)] border border-[var(--color-border)] clay-btn transition-colors hover:text-[var(--color-primary-hover)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
