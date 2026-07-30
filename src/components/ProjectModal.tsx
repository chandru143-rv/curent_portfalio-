import React from "react";
import { Project } from "../data/portfolioData";
import { ProjectScreenshotMockup } from "./ProjectScreenshotMockup";
import {
  X,
  ExternalLink,
  ShieldCheck,
  Layers,
  Cpu,
  Server,
  CheckCircle2,
  Code2,
} from "lucide-react";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
}) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl clay-card rounded-2xl border border-[var(--color-border)] p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-sm">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-[var(--color-text-muted)] hover:text-[var(--color-text-heading)] bg-[var(--color-surface-start)] hover:bg-[var(--color-bg-base)] rounded-xl border border-[var(--color-border)] transition-colors cursor-pointer clay-btn"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* UI Mockup Header inside Modal */}
        <div className="mb-6 rounded-xl overflow-hidden border border-[var(--color-border)] shadow-sm bg-slate-900">
          <ProjectScreenshotMockup projectId={project.id} />
        </div>

        {/* Modal Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-violet-500" />
            </span>
            <span className="text-xs font-mono font-bold text-violet-400 uppercase tracking-wider">
              Live Production Application
            </span>
            <span className="text-[var(--color-text-muted)] hidden sm:inline">
              •
            </span>
            <span className="text-xs font-mono text-[var(--color-primary-hover)] bg-[var(--color-surface-start)] px-2.5 py-0.5 rounded-full border border-[var(--color-border)] clay-btn">
              {project.category}
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-heading)] mb-2">
            {project.name}
          </h3>
          <p className="text-sm text-[var(--color-text-muted)] mt-2 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Portals / Users served */}
        {project.portalTypes && (
          <div className="mb-6 p-4 rounded-xl bg-[var(--color-surface-start)] border border-[var(--color-border)] clay-card">
            <h4 className="text-xs font-mono uppercase text-[var(--color-text-muted)] mb-2.5 font-semibold">
              Ecosystem Portals & User Roles:
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.portalTypes.map((portal) => (
                <span
                  key={portal}
                  className="px-3 py-1 text-xs font-medium rounded-lg font-mono bg-[var(--color-surface-start)] text-[var(--color-primary-hover)] border border-[var(--color-border)] clay-btn"
                >
                  {portal}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Architectural Highlights */}
        <div className="mb-6 space-y-3">
          <h4 className="text-xs font-mono uppercase text-[var(--color-text-muted)] font-semibold tracking-wider">
            Key Engineering Highlights:
          </h4>
          {project.highlights.map((highlight, index) => (
            <div
              key={index}
              className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--color-text-body)]"
            >
              <CheckCircle2 className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
              <span>{highlight}</span>
            </div>
          ))}
        </div>

        {/* System Architecture summary */}
        {project.architecture && (
          <div className="mb-6 p-4 rounded-xl bg-[var(--color-surface-start)] border border-[var(--color-border)] clay-card">
            <div className="flex items-center gap-2 mb-1 text-xs font-mono text-[var(--color-primary)]">
              <Server className="w-4 h-4" />
              <span>System Stack Architecture</span>
            </div>
            <p className="text-xs text-[var(--color-text-muted)] font-mono leading-relaxed">
              {project.architecture}
            </p>
          </div>
        )}

        {/* Tech Badges */}
        <div className="mb-8 pt-4 border-t border-[var(--color-border)]">
          <h4 className="text-xs font-mono uppercase text-[var(--color-text-muted)] mb-2.5 font-semibold">
            Technologies Used:
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-3 py-1 text-xs rounded-lg font-mono bg-[var(--color-surface-start)] text-[var(--color-primary)] border border-[var(--color-border)] font-medium clay-btn"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--color-border)]">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-xs font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-text-heading)] bg-[var(--color-surface-start)] hover:bg-[var(--color-bg-base)] border border-[var(--color-border)] rounded-xl transition-colors cursor-pointer clay-btn"
          >
            Close Details
          </button>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-2.5 text-xs font-semibold text-white bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] rounded-xl transition-all clay-btn tech-glow"
          >
            <span>Visit Deployed Live Site</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
