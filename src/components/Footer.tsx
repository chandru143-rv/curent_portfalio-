import React from "react";
import { PERSONAL_INFO } from "../data/portfolioData";
import { Github, Linkedin, Mail, ArrowUp, Code2 } from "lucide-react";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[var(--color-bg-base)] border-t border-[var(--color-border)] py-12 relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        {/* Brand & Copyright */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] flex items-center justify-center text-white shadow-sm clay-btn transition-colors">
            <Code2 className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-bold text-[var(--color-text-heading)] font-heading">
              V Chandru
            </div>
            <div className="text-xs text-[var(--color-text-muted)]">
              © {new Date().getFullYear()} Java Full Stack Developer. Built with
              React & Tailwind CSS.
            </div>
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-3">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-[var(--color-surface-start)] hover:bg-[var(--color-bg-base)] text-[var(--color-text-muted)] hover:text-[var(--color-text-heading)] border border-[var(--color-border)] transition-all cursor-pointer clay-btn"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-[var(--color-surface-start)] hover:bg-[var(--color-bg-base)] text-[var(--color-text-muted)] hover:text-[var(--color-text-heading)] border border-[var(--color-border)] transition-all cursor-pointer clay-btn"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="p-2.5 rounded-xl bg-[var(--color-surface-start)] hover:bg-[var(--color-bg-base)] text-[var(--color-text-muted)] hover:text-[var(--color-text-heading)] border border-[var(--color-border)] transition-all cursor-pointer clay-btn"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Back to Top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-text-heading)] bg-[var(--color-surface-start)] hover:bg-[var(--color-bg-base)] border border-[var(--color-border)] rounded-xl transition-all cursor-pointer group clay-btn"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5 text-[var(--color-primary-hover)] group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </footer>
  );
};
