import React from "react";
import { ACHIEVEMENTS } from "../data/portfolioData";
import {
  Trophy,
  Rocket,
  ShieldCheck,
  MapPin,
  Layers,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Rocket,
  Layers,
  ShieldCheck,
  MapPin,
};

export const Achievements: React.FC = () => {
  return (
    <section
      id="achievements"
      className="py-20 relative overflow-hidden bg-[var(--color-bg-base)] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Banner Container with Gradient Border Glow */}
        <div className="relative p-8 sm:p-10 rounded-3xl clay-card border border-[var(--color-border)] overflow-hidden shadow-sm tech-glow">
          {/* Subtle Background Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-violet-500/15 via-violet-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 mb-10 pb-8 border-b border-[var(--color-border)]">
            <div className="flex items-start gap-4">
              <div className="p-3.5 rounded-2xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white shadow-sm clay-btn shrink-0 transition-colors">
                <Trophy className="w-8 h-8" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--color-primary)] font-semibold uppercase tracking-wider mb-1">
                  <Sparkles className="w-3.5 h-3.5" /> Engineering Highlights
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-heading)] font-heading">
                  Production Engineering Impact
                </h3>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[var(--color-text-body)] leading-relaxed max-w-2xl font-medium bg-[var(--color-surface-start)] p-4 rounded-xl border border-[var(--color-border)] clay-card">
              "Built and deployed{" "}
              <strong className="text-[var(--color-text-heading)] font-bold">
                9+ full-stack apps
              </strong>{" "}
              in production using{" "}
              <span className="text-[var(--color-primary-hover)]">
                Spring Boot
              </span>
              , <span className="text-[var(--color-primary-hover)]">React</span>
              , and{" "}
              <span className="text-[var(--color-primary-hover)]">Node.js</span>{" "}
              — implementing{" "}
              <span className="text-violet-400">JWT Authentication</span>,{" "}
              <span className="text-violet-400">OTP Verification</span>,{" "}
              <span className="text-violet-400">Google OAuth 2.0</span>, and{" "}
              <span className="text-violet-400">Live GPS tracking</span>."
            </p>
          </div>

          {/* Achievement Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ACHIEVEMENTS.map((item) => {
              const IconComp = iconMap[item.icon] || CheckCircle2;
              return (
                <div
                  key={item.title}
                  className="bg-[var(--color-surface-start)] p-5 rounded-2xl border border-[var(--color-border)] hover:border-[var(--color-primary-hover)] transition-all group clay-card"
                >
                  <div className="p-2.5 rounded-xl bg-[var(--color-bg-base)] border border-[var(--color-border)] text-[var(--color-primary)] group-hover:text-[var(--color-primary-hover)] w-fit mb-3 transition-colors clay-btn">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-[var(--color-text-heading)] font-heading mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
