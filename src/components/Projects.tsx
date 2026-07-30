import React, { useState } from "react";
import { PROJECTS, Project } from "../data/portfolioData";
import { ProjectModal } from "./ProjectModal";
import { ProjectScreenshotMockup } from "./ProjectScreenshotMockup";
import { ProjectFannedDeck } from "./ProjectFannedDeck";
import {
  FolderGit2,
  ExternalLink,
  Info,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
  Code2,
  Layers,
  LayoutGrid,
} from "lucide-react";

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [viewMode, setViewMode] = useState<"fanned" | "grid">("fanned");
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(
    null,
  );

  const categories = [
    "All",
    "E-Commerce",
    "Portals & Dashboards",
    "Healthcare & Services",
    "Business Systems",
  ];

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((proj) => proj.category === selectedCategory);

  return (
    <section
      id="projects"
      className="py-24 relative bg-[var(--color-bg-base)] border-t border-[var(--color-border)] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-surface-start)] border border-[var(--color-border)] text-[var(--color-primary)] text-xs font-mono uppercase tracking-wider mb-3 shadow-inner clay-btn">
            <FolderGit2 className="w-3.5 h-3.5 text-[var(--color-primary)]" /> 9
            Deployed Full-Stack Applications
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-text-heading)]">
            Featured{" "}
            <span className="text-[var(--color-primary)]">Live Portfolio</span>
          </h2>
          <p className="text-sm text-[var(--color-text-muted)] max-w-2xl mt-3">
            9+ full-stack production applications built with Java, Spring Boot,
            React.js, and MySQL. Hover or cycle through the interactive fanned
            card deck below.
          </p>
          <div className="w-20 h-1 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] rounded-full mt-4 transition-colors" />
        </div>

        {/* View Mode Toggle & Category Filters Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 bg-[var(--color-surface-start)] p-3 rounded-2xl border border-[var(--color-border)] clay-card transition-colors">
          {/* View Mode Switcher */}
          <div className="inline-flex items-center gap-1.5 bg-[var(--color-bg-base)] p-1.5 rounded-xl border border-[var(--color-border)] shadow-inner">
            <button
              onClick={() => setViewMode("fanned")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer clay-btn ${
                viewMode === "fanned"
                  ? "bg-[var(--color-primary)] text-white shadow-sm tech-glow"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-text-heading)]"
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-white" />
              <span>3D Fanned Deck</span>
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer clay-btn ${
                viewMode === "grid"
                  ? "bg-[var(--color-primary)] text-white shadow-sm tech-glow"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-text-heading)]"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Grid View (9 Apps)</span>
            </button>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer clay-btn ${
                  selectedCategory === cat
                    ? "font-mono bg-[var(--color-primary)] text-white border border-[var(--color-border)] shadow-sm tech-glow"
                    : "text-[var(--color-text-muted)] hover:text-[var(--color-text-heading)] bg-[var(--color-surface-start)] border border-[var(--color-border)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Display Mode */}
        {viewMode === "fanned" ? (
          <ProjectFannedDeck
            projects={filteredProjects}
            onSelectProject={(project) => setActiveModalProject(project)}
          />
        ) : (
          /* Projects Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="clay-card rounded-2xl border border-[var(--color-border)] flex flex-col justify-between relative group overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1"
              >
                <div>
                  {/* Visual Screenshot / UI Mockup Header */}
                  <div
                    onClick={() => setActiveModalProject(project)}
                    className="cursor-pointer relative overflow-hidden h-48 sm:h-56 bg-slate-900 flex items-center justify-center"
                  >
                    <ProjectScreenshotMockup projectId={project.id} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-surface-start)] via-transparent to-transparent opacity-90 transition-opacity" />
                  </div>

                  {/* Responsive SVG Wave Divider */}
                  <div className="relative h-10 w-full overflow-hidden -mt-10 mb-2 pointer-events-none text-[var(--color-surface-start)] z-10 transition-colors">
                    <svg
                      viewBox="0 0 1200 120"
                      preserveAspectRatio="none"
                      className="absolute bottom-0 w-full h-full fill-current"
                    >
                      <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,111.47,192.39,84.44,233.15,66.6,275.92,62.82,321.39,56.44Z"></path>
                    </svg>
                  </div>

                  <div className="p-6 pt-0 relative z-20">
                    {/* Live Status Header */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-violet-950/80 border border-violet-500/40 text-[10px] font-mono text-violet-400 font-bold shadow-sm">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-80" />
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-violet-400" />
                        </span>
                        LIVE PRODUCTION
                      </div>
                      <span className="text-[10px] font-mono text-[var(--color-primary)] bg-[var(--color-surface-start)] border border-[var(--color-border)] px-2 py-0.5 rounded-md font-semibold clay-btn">
                        {project.category}
                      </span>
                    </div>

                    {/* Project Title */}
                    <h3
                      onClick={() => setActiveModalProject(project)}
                      className="text-lg font-bold text-[var(--color-text-heading)] group-hover:text-[var(--color-primary-hover)] transition-colors mb-2 leading-snug cursor-pointer"
                    >
                      {project.name}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-[var(--color-text-body)] leading-relaxed mb-5 line-clamp-2">
                      {project.description}
                    </p>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 text-[10px] font-mono rounded-md bg-[var(--color-surface-start)] text-[var(--color-primary)] border border-[var(--color-border)] transition-colors group-hover:border-[var(--color-primary-hover)] clay-btn"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="p-4 border-t border-[var(--color-border)] flex items-center justify-between gap-2 bg-[var(--color-surface-start)] rounded-b-2xl mt-auto transition-colors">
                  <button
                    onClick={() => setActiveModalProject(project)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-primary-hover)] transition-colors py-1 cursor-pointer"
                  >
                    <Info className="w-3.5 h-3.5 text-[var(--color-primary)]" />{" "}
                    View Architecture
                  </button>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] rounded-xl transition-all shadow-sm clay-btn tech-glow"
                  >
                    <span>Visit Deployed Site</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Project Detail Breakdown Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};
