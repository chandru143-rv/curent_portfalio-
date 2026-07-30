import React, { useState, useEffect } from "react";
import { Project } from "../data/portfolioData";
import { ProjectScreenshotMockup } from "./ProjectScreenshotMockup";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Info,
  Sparkles,
  Layers,
  ShieldCheck,
  Check,
} from "lucide-react";

interface ProjectFannedDeckProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export const ProjectFannedDeck: React.FC<ProjectFannedDeckProps> = ({
  projects,
  onSelectProject,
}) => {
  const [position, setPosition] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const total = projects.length;
  const handlePrev = () => setPosition((p) => p - 1);
  const handleNext = () => setPosition((p) => p + 1);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const getRealIndex = (pos: number) => {
    return ((pos % total) + total) % total;
  };

  const activeIndex = getRealIndex(position);

  return (
    <div className="relative w-full py-12 flex flex-col items-center select-none overflow-hidden perspective-1000">
      {/* Dynamic Header Status Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-center gap-3 px-5 py-2 rounded-full bg-[var(--color-surface-start)] border border-[var(--color-border)] text-xs font-mono text-[var(--color-primary)] shadow-sm backdrop-blur-md clay-btn cursor-default"
      >
        <Sparkles className="w-4 h-4 text-[var(--color-primary-hover)] animate-pulse" />
        <span>
          Showing App{" "}
          <strong className="text-[var(--color-text-heading)] font-bold">
            {activeIndex + 1}
          </strong>{" "}
          of{" "}
          <strong className="text-[var(--color-text-heading)] font-bold">
            {total}
          </strong>{" "}
          — Interactive 3D Gallery
        </span>
      </motion.div>

      {/* Main 3D Fanned Stage Container */}
      <div className="relative w-full max-w-[1200px] h-[500px] sm:h-[600px] flex items-center justify-center px-4 my-8">
        {/* Navigation Buttons */}
        <button
          onClick={handlePrev}
          className="absolute left-2 sm:left-8 md:left-12 z-50 p-3 sm:p-4 rounded-full bg-[var(--color-surface-start)] hover:bg-[var(--color-bg-base)] border border-[var(--color-border)] text-[var(--color-primary-hover)] hover:text-[var(--color-primary)] transition-all cursor-pointer backdrop-blur-xl group clay-btn"
        >
          <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7 group-hover:-translate-x-1 transition-transform" />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-2 sm:right-8 md:right-12 z-50 p-3 sm:p-4 rounded-full bg-[var(--color-surface-start)] hover:bg-[var(--color-bg-base)] border border-[var(--color-border)] text-[var(--color-primary-hover)] hover:text-[var(--color-primary)] transition-all cursor-pointer backdrop-blur-xl group clay-btn"
        >
          <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7 group-hover:translate-x-1 transition-transform" />
        </button>

        {/* 3D Cards Stack Container */}
        <div className="relative w-full max-w-lg sm:max-w-2xl h-[480px] sm:h-[560px] flex items-center justify-center [perspective:1200px]">
          <AnimatePresence initial={false}>
            {projects.map((project, idx) => {
              let offset = idx - getRealIndex(position);
              if (offset > total / 2) offset -= total;
              if (offset < -total / 2) offset += total;

              const absOffset = Math.abs(offset);
              const isActive = offset === 0;
              const isHovered = hoveredIndex === idx;

              if (absOffset > 3) return null;

              let rotateY = offset * -25;
              let rotateZ = offset * 2;
              let translateX = offset * (window.innerWidth < 640 ? 110 : 180);
              let translateZ = absOffset * -150;
              let scale = 1;
              let zIndex = 100 - absOffset * 10;

              if (isActive && isHovered) {
                translateZ += 30;
                scale = 1.03;
              }

              return (
                <motion.div
                  key={project.id}
                  onClick={() => {
                    if (!isActive) {
                      setPosition(position + offset);
                    } else {
                      onSelectProject(project);
                    }
                  }}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{
                    x: translateX,
                    z: translateZ,
                    rotateY: rotateY,
                    rotateZ: rotateZ,
                    scale: scale,
                    opacity: isActive ? 1 : Math.max(0, 1 - absOffset * 0.3),
                    filter: isActive
                      ? "brightness(1)"
                      : `brightness(${1 - absOffset * 0.2}) blur(${absOffset * 1.5}px)`,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 25,
                    mass: 1,
                  }}
                  style={{
                    zIndex,
                    position: "absolute",
                    transformStyle: "preserve-3d",
                  }}
                  className={`w-[280px] sm:w-[420px] h-[400px] sm:h-[540px] rounded-2xl clay-card border cursor-pointer select-none overflow-hidden flex flex-col justify-between shadow-sm transition-colors duration-300 ${
                    isActive
                      ? "border-[var(--color-primary-hover)] tech-glow"
                      : "border-[var(--color-border)]"
                  }`}
                >
                  {/* Top Section: Screenshot & Badges */}
                  <div className="relative h-full flex flex-col">
                    <div className="relative overflow-hidden group shrink-0 h-40 sm:h-52 bg-slate-900">
                      <ProjectScreenshotMockup projectId={project.id} />
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-surface-start)] via-transparent to-transparent opacity-90 transition-opacity duration-500" />

                      {isActive && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute top-3 right-3 sm:top-4 sm:right-4 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full bg-[var(--color-primary-hover)] text-white font-extrabold text-[10px] uppercase font-mono tracking-wider shadow-sm flex items-center gap-1 sm:gap-1.5"
                        >
                          <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3]" />{" "}
                          Active
                        </motion.div>
                      )}
                    </div>

                    {/* SVG Wave Divider inside the card (similar to Grid view) */}
                    <div className="relative h-10 w-full overflow-hidden -mt-10 mb-0 pointer-events-none text-[var(--color-surface-start)] z-10 transition-colors">
                      <svg
                        viewBox="0 0 1200 120"
                        preserveAspectRatio="none"
                        className="absolute bottom-0 w-full h-full fill-current"
                      >
                        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,111.47,192.39,84.44,233.15,66.6,275.92,62.82,321.39,56.44Z"></path>
                      </svg>
                    </div>

                    <div className="p-4 sm:p-6 pt-0 flex flex-col grow relative z-20">
                      {/* Status & Category */}
                      <div className="flex items-center justify-between mb-2 sm:mb-3">
                        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-violet-950/80 border border-violet-500/40 text-[9px] sm:text-[10px] font-mono text-violet-400 font-bold">
                          <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-1.5 w-1.5 sm:h-2 sm:w-2 bg-violet-400" />
                          </span>
                          LIVE
                        </div>
                        <span className="text-[9px] sm:text-[10px] font-mono text-[var(--color-primary)] bg-[var(--color-surface-start)] px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md border border-[var(--color-border)] clay-btn">
                          {project.category}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-lg sm:text-2xl font-bold text-[var(--color-text-heading)] font-heading line-clamp-1 mb-1.5 sm:mb-2 group-hover:text-[var(--color-primary-hover)] transition-colors">
                        {project.name}
                      </h3>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-[var(--color-text-body)] line-clamp-2 sm:line-clamp-3 leading-relaxed mb-3 sm:mb-4">
                        {project.description}
                      </p>

                      {/* Tech Stack Pills */}
                      <div className="flex flex-wrap gap-1 sm:gap-1.5 mb-1 sm:mb-2 mt-auto">
                        {project.tech.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="px-2 sm:px-2.5 py-0.5 sm:py-1 text-[9px] sm:text-[10px] font-mono rounded-md bg-[var(--color-surface-start)] text-[var(--color-primary)] border border-[var(--color-border)] clay-btn"
                          >
                            {t}
                          </span>
                        ))}
                        {project.tech.length > 4 && (
                          <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 text-[9px] sm:text-[10px] font-mono text-[var(--color-text-muted)] flex items-center justify-center">
                            +{project.tech.length - 4}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Card Actions */}
                  <div className="p-3 sm:p-5 border-t border-[var(--color-border)] bg-[var(--color-surface-start)] flex items-center justify-between gap-2 sm:gap-3 shrink-0 rounded-b-2xl">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProject(project);
                      }}
                      className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-text-heading)] bg-[var(--color-surface-start)] border border-[var(--color-border)] rounded-lg sm:rounded-xl transition-all cursor-pointer clay-btn"
                    >
                      <Info className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--color-primary)]" />
                      <span>Details</span>
                    </button>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs font-bold text-white bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] rounded-lg sm:rounded-xl transition-all clay-btn tech-glow group/btn"
                    >
                      <span>Visit</span>
                      <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover/btn:rotate-12 transition-transform" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Pagination Dot/Pill Selector Bar */}
      <div className="mt-4 sm:mt-8 flex flex-wrap items-center justify-center gap-1.5 sm:gap-3 max-w-2xl px-4 z-20 relative">
        {projects.map((proj, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={proj.id}
              onClick={() => {
                let offset = idx - activeIndex;
                if (offset > total / 2) offset -= total;
                if (offset < -total / 2) offset += total;
                setPosition(position + offset);
              }}
              className={`px-2 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-[10px] sm:text-xs font-mono font-medium transition-all duration-300 flex items-center gap-1.5 sm:gap-2 cursor-pointer clay-btn ${
                isActive
                  ? "bg-[var(--color-primary)] text-white font-bold scale-110 tech-glow border border-transparent"
                  : "bg-[var(--color-surface-start)] text-[var(--color-text-muted)] hover:text-[var(--color-text-heading)] border border-[var(--color-border)]"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${
                  isActive
                    ? "bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                    : "bg-[var(--color-text-muted)]"
                }`}
              />
              <span className="hidden sm:inline">App {idx + 1}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
