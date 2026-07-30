import React, { useState, useEffect } from "react";
import { Menu, X, Code2, FileText, Send, Sparkles } from "lucide-react";

interface NavbarProps {
  activeSection: string;
  onOpenResume: () => void;
  onOpenAIChat: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onOpenResume,
  onOpenAIChat,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Achievements", href: "#achievements" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass-nav py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)] flex items-center justify-center shadow-sm transition-all">
            <Code2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-lg font-logo font-bold text-[var(--color-text-heading)] transition-colors">
              V Chandru
            </span>
            <span className="block text-[10px] font-mono text-[var(--color-primary-hover)] font-semibold tracking-widest uppercase">
              Full Stack Dev
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-[var(--color-surface-start)] p-1.5 rounded-full border border-[var(--color-border)] shadow-sm">
          {navLinks.map((link) => {
            const isActive = activeSection === link.name.toLowerCase();
            return (
              <a
                key={link.name}
                href={link.href}
                className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 ${
                  isActive
                    ? "bg-[var(--color-primary)] text-white shadow-sm"
                    : "text-[var(--color-text-muted)] hover:text-[var(--color-text-heading)]"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            onClick={onOpenAIChat}
            className="flex items-center gap-1.5 px-4 py-2 text-xs btn-primary cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-white animate-pulse" />
            <span>Ask AI</span>
          </button>

          <button
            onClick={onOpenResume}
            className="flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold text-[var(--color-text-heading)] bg-[var(--color-surface-start)] border border-[var(--color-border)] rounded-full transition-all cursor-pointer clay-btn"
          >
            <FileText className="w-3.5 h-3.5 text-[var(--color-primary-hover)]" />{" "}
            Resume
          </button>

          <a
            href="#contact"
            className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-[#000000] bg-[#ffffff] hover:bg-[var(--color-primary)] hover:text-[#ffffff] rounded-full transition-all font-logo uppercase tracking-wide"
          >
            <Send className="w-3.5 h-3.5" /> Contact
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-text-heading)] rounded-lg bg-[var(--color-surface-start)] border border-[var(--color-border)] clay-btn focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden clay-card border-b border-[var(--color-border)] py-4 px-6 mt-2 space-y-3 animate-in slide-in-from-top duration-200 mx-4">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  activeSection === link.name.toLowerCase()
                    ? "font-mono bg-[var(--color-primary)] text-white font-semibold shadow-sm"
                    : "text-[var(--color-text-muted)] hover:text-[var(--color-text-heading)]"
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="pt-3 border-t border-[var(--color-border)] flex flex-col gap-2">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenAIChat();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 text-sm btn-primary"
            >
              <Sparkles className="w-4 h-4 text-white animate-pulse" /> Ask
              AI Assistant
            </button>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-[var(--color-text-heading)] bg-[var(--color-surface-start)] rounded-xl border border-[var(--color-border)] clay-btn"
            >
              <FileText className="w-4 h-4 text-[var(--color-primary-hover)]" />{" "}
              View Resume
            </button>
            <a
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-bold text-[#000000] bg-[#ffffff] rounded-xl font-logo uppercase"
            >
              <Send className="w-4 h-4" /> Get In Touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
