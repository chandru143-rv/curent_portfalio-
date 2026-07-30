import React, { useState, useEffect, useRef } from "react";
import { PERSONAL_INFO } from "../data/portfolioData";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  Copy,
  Check,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { ComputerVisual } from "./ComputerVisual";

export const Contact: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"info" | "form">("form");
  const [containerHeight, setContainerHeight] = useState<number | "auto">(
    "auto",
  );

  const infoRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [showSparks, setShowSparks] = useState(false);

  // Measure content height and animate transition
  useEffect(() => {
    const currentRef = activeTab === "info" ? infoRef : formRef;
    if (currentRef.current) {
      setContainerHeight(currentRef.current.scrollHeight);
    }
  }, [activeTab, submitted]); // Re-run if submitted changes height of form tab

  // Handle window resize dynamically adjusting height
  useEffect(() => {
    const handleResize = () => {
      const currentRef = activeTab === "info" ? infoRef : formRef;
      if (currentRef.current) {
        setContainerHeight(currentRef.current.scrollHeight);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeTab]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setSubmitted(true);
      } else {
        alert(data.error || "Failed to send message. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert(
        "An error occurred while sending the message. Please check your connection.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleButtonClick = (e: React.MouseEvent) => {
    if (!isSubmitting) {
      setShowSparks(true);
      setTimeout(() => setShowSparks(false), 500);
    }
  };

  return (
    <section id="contact" className="relative w-full border-t border-[var(--color-border)] bg-[#000000] z-0">
      {/* Container ensures proper max-width and layout without edge drifting */}
      <div className="grid grid-cols-1 lg:grid-cols-12 w-full min-h-screen relative z-10">
        
        {/* LEFT PANEL: 3D Workspace Visual (45% ~ col-span-5) */}
        <div className="lg:col-span-6 bg-[#0A0A0A] relative flex flex-col items-center justify-start pt-12 lg:pt-20 pb-12 px-4 sm:px-8 z-10 border-r border-[#111] order-2 lg:order-1">
           
           <ComputerVisual className="lg:mt-32" />

           {/* Edge Vignette overlay for left panel specifically */}
           <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#000000_100%)] pointer-events-none z-20 hidden lg:block"></div>
        </div>

        {/* RIGHT PANEL: Tabbed Contact UI (55% ~ col-span-7) */}
        <div className="lg:col-span-6 relative flex flex-col justify-start pt-12 lg:pt-20 pb-16 lg:pb-32 px-4 sm:px-8 lg:px-16 xl:px-24 z-0 bg-[#000000] order-1 lg:order-2">
          
          <div className="w-full max-w-xl mx-auto flex flex-col">
            
            {/* Mobile Header */}
            <div className="mb-8 text-center w-full lg:hidden z-30">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A1A1A] border border-[#27272A] text-[#A855F7] text-[10px] font-mono uppercase tracking-wider mb-4 shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]">
                <MessageSquare className="w-3.5 h-3.5" /> Let's Connect
              </div>
              <h2 className="text-3xl font-bold text-white">
                Drop a <span className="text-[#A855F7]">Message</span>
              </h2>
            </div>

            {/* Desktop Header */}
            <div className="hidden lg:flex flex-col mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A0D2E] border border-[#4A1942] text-[var(--color-primary-hover)] text-[10px] font-mono uppercase tracking-wider mb-4 w-max shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]">
                <MessageSquare className="w-3.5 h-3.5" /> Let's Connect
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
                Let's Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#C084FC]">Production Software</span>
              </h2>
              <p className="text-sm text-[#A1A1AA] max-w-md mb-8">
                Open for Java Full Stack Developer roles, backend engineering opportunities, or technical inquiries.
              </p>
            </div>

            {/* TAB LIST */}
            <div 
              role="tablist" 
              aria-label="Contact Options"
              className="flex items-center gap-1 sm:gap-2 p-1.5 bg-[#0D0D0D] border border-[#27272A] rounded-2xl w-full sm:w-max mb-8"
            >
              <button
                role="tab"
                aria-selected={activeTab === "info"}
                aria-controls="panel-info"
                id="tab-info"
                onClick={() => setActiveTab("info")}
                className={`flex-1 flex justify-center px-2 sm:px-5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-300 ${
                  activeTab === "info"
                    ? "bg-gradient-to-r from-[#6D4AFF] to-[#7C3AED] text-white shadow-[0_4px_15px_rgba(109,90,230,0.4)]"
                    : "text-[#A1A1AA] hover:text-white hover:bg-[#1A1A1A]"
                }`}
              >
                Contact Info
              </button>
              <button
                role="tab"
                aria-selected={activeTab === "form"}
                aria-controls="panel-form"
                id="tab-form"
                onClick={() => setActiveTab("form")}
                className={`flex-1 flex justify-center px-2 sm:px-5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-300 ${
                  activeTab === "form"
                    ? "bg-gradient-to-r from-[#6D4AFF] to-[#7C3AED] text-white shadow-[0_4px_15px_rgba(109,90,230,0.4)]"
                    : "text-[#A1A1AA] hover:text-white hover:bg-[#1A1A1A]"
                }`}
              >
                Enquiry Form
              </button>
            </div>

            {/* TAB CONTENT CONTAINER with Smooth Height Transition */}
            <div
              className="w-full rounded-3xl bg-[#1A0D2E]/40 backdrop-blur-md border border-[#4A1942] shadow-[0_30px_60px_rgba(0,0,0,0.6),inset_2px_2px_20px_rgba(124,58,237,0.05)] overflow-hidden transition-[height] duration-300 ease-in-out relative"
              style={{
                height:
                  containerHeight === "auto" ? "auto" : `${containerHeight}px`,
              }}
            >
              {/* INFO PANEL */}
              <div
                ref={infoRef}
                role="tabpanel"
                id="panel-info"
                aria-labelledby="tab-info"
                className={`w-full p-6 sm:p-8 transition-all duration-300 absolute top-0 left-0 ${activeTab === "info" ? "opacity-100 translate-x-0 pointer-events-auto relative" : "opacity-0 -translate-x-4 pointer-events-none"}`}
              >
                <div className="space-y-4">
                  {/* Email Item */}
                  <div className="p-4 rounded-2xl bg-[#0D0D0D]/80 border border-[#27272A] flex items-center justify-between gap-3 group transition-all duration-300 hover:border-[#6D4AFF]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-3 rounded-full bg-[#1A1A1A] text-[#A855F7] shrink-0 group-hover:bg-[#A855F7]/10 transition-all">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono uppercase text-[#71717A] mb-0.5">
                          Email
                        </div>
                        <a
                          href={`mailto:${PERSONAL_INFO.email}`}
                          className="text-xs font-semibold text-white hover:text-[#A855F7] transition-colors truncate block"
                        >
                          {PERSONAL_INFO.email}
                        </a>
                      </div>
                    </div>
                    <button
                      onClick={() => handleCopy(PERSONAL_INFO.email, "email")}
                      className="p-2 text-[#71717A] hover:text-white rounded-xl hover:bg-[#1A1A1A] transition-all shrink-0 cursor-pointer"
                    >
                      {copiedField === "email" ? (
                        <Check className="w-4 h-4 text-violet-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* Phone Item */}
                  <div className="p-4 rounded-2xl bg-[#0D0D0D]/80 border border-[#27272A] flex items-center justify-between gap-3 group transition-all duration-300 hover:border-[#6D4AFF]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-3 rounded-full bg-[#1A1A1A] text-[#C084FC] shrink-0 group-hover:bg-[#C084FC]/10 transition-all">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono uppercase text-[#71717A] mb-0.5">
                          Phone
                        </div>
                        <a
                          href={`tel:${PERSONAL_INFO.phone}`}
                          className="text-xs font-semibold text-white hover:text-[#C084FC] transition-colors truncate block"
                        >
                          {PERSONAL_INFO.phone}
                        </a>
                      </div>
                    </div>
                    <button
                      onClick={() => handleCopy(PERSONAL_INFO.phone, "phone")}
                      className="p-2 text-[#71717A] hover:text-white rounded-xl hover:bg-[#1A1A1A] transition-all shrink-0 cursor-pointer"
                    >
                      {copiedField === "phone" ? (
                        <Check className="w-4 h-4 text-violet-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* Location Item */}
                  <div className="p-4 rounded-2xl bg-[#0D0D0D]/80 border border-[#27272A] flex items-center gap-3 group transition-all duration-300 hover:border-[#6D4AFF]">
                    <div className="p-3 rounded-full bg-[#1A1A1A] text-violet-400 shrink-0 group-hover:bg-violet-400/10 transition-all">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono uppercase text-[#71717A] mb-0.5">
                        Base
                      </div>
                      <div className="text-xs font-semibold text-white">
                        {PERSONAL_INFO.location}
                      </div>
                    </div>
                  </div>

                  {/* Social Profiles */}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <a
                      href={PERSONAL_INFO.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center p-3 rounded-xl bg-[#0D0D0D] hover:text-white text-[#A1A1AA] border border-[#27272A] transition-all hover:border-[#6D4AFF] text-[11px] font-medium"
                    >
                      <div className="flex items-center gap-2">
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </div>
                    </a>
                    <a
                      href={PERSONAL_INFO.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center p-3 rounded-xl bg-[#0D0D0D] hover:text-white text-[#A1A1AA] border border-[#27272A] transition-all hover:border-[#6D4AFF] text-[11px] font-medium"
                    >
                      <div className="flex items-center gap-2">
                        <Linkedin className="w-3.5 h-3.5 text-[#3b82f6]" />
                        <span>LinkedIn</span>
                      </div>
                    </a>
                  </div>
                </div>
              </div>

              {/* FORM PANEL */}
              <div
                ref={formRef}
                role="tabpanel"
                id="panel-form"
                aria-labelledby="tab-form"
                className={`w-full p-6 sm:p-8 transition-all duration-300 absolute top-0 left-0 ${activeTab === "form" ? "opacity-100 translate-x-0 pointer-events-auto relative" : "opacity-0 translate-x-4 pointer-events-none"}`}
              >
                {submitted ? (
                  <div className="p-8 rounded-2xl bg-[#0D0D0D] border border-violet-500/30 text-center space-y-4 shadow-[inset_0_2px_15px_rgba(0,0,0,0.6)]">
                    <div className="w-12 h-12 rounded-full bg-[#1A1A1A] text-violet-400 border border-violet-500/30 flex items-center justify-center mx-auto shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]">
                      <Check className="w-6 h-6" />
                    </div>
                    <h4 className="text-base font-bold text-white">
                      Message Sent!
                    </h4>
                    <p className="text-[11px] text-[#A1A1AA] max-w-xs mx-auto">
                      Thank you! I will respond to{" "}
                      <span className="text-white block mt-1">
                        {formData.email}
                      </span>
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: "",
                          email: "",
                          subject: "",
                          message: "",
                        });
                      }}
                      className="mt-2 px-5 py-2 text-[11px] font-semibold text-white bg-[#1A1A1A] rounded-xl border border-[#27272A] hover:border-[#6D4AFF] cursor-pointer transition-colors"
                    >
                      Send Another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[9px] font-mono uppercase text-[#71717A] mb-1.5">
                          Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder="John Doe"
                          className="w-full px-3 py-3 rounded-xl bg-[#0D0D0D] border border-[#27272A] text-xs text-white placeholder:text-[#3F3F46] outline-none focus:border-[#8B5CF6] transition-all shadow-[inset_0_2px_5px_rgba(0,0,0,0.5)]"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-mono uppercase text-[#71717A] mb-1.5">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="john@example.com"
                          className="w-full px-3 py-3 rounded-xl bg-[#0D0D0D] border border-[#27272A] text-xs text-white placeholder:text-[#3F3F46] outline-none focus:border-[#8B5CF6] transition-all shadow-[inset_0_2px_5px_rgba(0,0,0,0.5)]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[9px] font-mono uppercase text-[#71717A] mb-1.5">
                        Subject
                      </label>
                      <input
                        type="text"
                        value={formData.subject}
                        onChange={(e) =>
                          setFormData({ ...formData, subject: e.target.value })
                        }
                        placeholder="Java Developer Opportunity"
                        className="w-full px-3 py-3 rounded-xl bg-[#0D0D0D] border border-[#27272A] text-xs text-white placeholder:text-[#3F3F46] outline-none focus:border-[#8B5CF6] transition-all shadow-[inset_0_2px_5px_rgba(0,0,0,0.5)]"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-mono uppercase text-[#71717A] mb-1.5">
                        Message *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder="Share details about your project..."
                        className="w-full px-3 py-3 rounded-xl bg-[#0D0D0D] border border-[#27272A] text-xs text-white placeholder:text-[#3F3F46] outline-none focus:border-[#8B5CF6] transition-all resize-none shadow-[inset_0_2px_5px_rgba(0,0,0,0.5)]"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      onClick={handleButtonClick}
                      className="w-full flex items-center justify-center gap-2 py-3.5 px-6 bg-gradient-to-r from-[#6D4AFF] to-[#7C3AED] text-white rounded-xl font-bold text-xs shadow-[0_10px_20px_rgba(109,90,230,0.3)] hover:-translate-y-0.5 active:translate-y-0 transition-all relative overflow-hidden"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <span className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                          Sending...
                        </span>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Send Message</span>
                          {showSparks && (
                            <Sparkles className="absolute right-6 w-4 h-4 text-white animate-ping" />
                          )}
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
