import React, { useState } from "react";
import { PERSONAL_INFO, EXPERIENCES, PROJECTS } from "../data/portfolioData";
import {
  X,
  Printer,
  Copy,
  Check,
  Download,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Briefcase,
  GraduationCap,
  Code,
} from "lucide-react";
interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}
export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);
  if (!isOpen) return null;
  const handlePrint = () => {
    window.print();
  };
  const handleCopyText = () => {
    const text = `
V CHANDRU - Java Full Stack Developer
Email: ${PERSONAL_INFO.email} | Phone: ${PERSONAL_INFO.phone}
Location: ${PERSONAL_INFO.location}
GitHub: ${PERSONAL_INFO.github} | LinkedIn: ${PERSONAL_INFO.linkedin} SUMMARY:
${PERSONAL_INFO.hook} EXPERIENCE:
${EXPERIENCES.map(
  (e) =>
    `\n* ${e.role} @ ${e.company} (${e.period})\n - ${e.description}\n - Key Achievements: ${e.achievements.join(" ")}`,
).join("\n")} TECHNICAL SKILLS:
- Languages & Frameworks: Java, Spring Boot, React.js, Node.js, JavaScript (ES6+), Tailwind CSS, Bootstrap, HTML5/CSS3
- Database & Auth: MySQL, Spring Data JPA, Hibernate, JWT, Google OAuth 2.0, OTP Verification
- Tools: Git, GitHub, Postman, Maven, VS Code, IntelliJ IDEA EDUCATION:
* ${PERSONAL_INFO.education.degree} ${PERSONAL_INFO.education.college}, ${PERSONAL_INFO.education.location} (${PERSONAL_INFO.education.period}) DEPLOYED PRODUCTION PROJECTS:
${PROJECTS.map((p) => `* ${p.name}: ${p.url} - ${p.description}`).join("\n")} `.trim();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 max-h-[92vh] overflow-y-auto shadow-[0_0_40px_rgba(124,58,237,0.15)] text-gray-900">
        {" "}
        {/* Top Header Control Buttons */}{" "}
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-gray-200 print:hidden">
          {" "}
          <div className="flex items-center gap-2">
            {" "}
            <span className="w-3 h-3 rounded-full bg-violet-500"></span>{" "}
            <span className="text-xs font-mono font-bold text-gray-500 uppercase tracking-wider">
              {" "}
              V Chandru Resume Preview{" "}
            </span>{" "}
          </div>{" "}
          <div className="flex items-center gap-2">
            {" "}
            <button
              onClick={handleCopyText}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-500 bg-white hover:bg-gray-50 rounded-lg border border-gray-200 transition-colors cursor-pointer"
            >
              {" "}
              {copied ? (
                <Check className="w-3.5 h-3.5 text-violet-400" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-violet-400" />
              )}{" "}
              {copied ? "Copied Text" : "Copy Resume Text"}{" "}
            </button>{" "}
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-violet-600 hover:bg-violet-500 rounded-lg transition-colors cursor-pointer shadow"
            >
              {" "}
              <Printer className="w-3.5 h-3.5" /> Print / Save PDF{" "}
            </button>{" "}
            <button
              onClick={onClose}
              className="p-1.5 text-gray-500 hover:text-gray-900 bg-white rounded-lg border border-gray-200 transition-colors cursor-pointer ml-2"
              aria-label="Close modal"
            >
              {" "}
              <X className="w-5 h-5" />{" "}
            </button>{" "}
          </div>{" "}
        </div>{" "}
        {/* Printable Resume Document */}{" "}
        <div className="space-y-6 text-sm font-sans">
          {" "}
          {/* Header */}{" "}
          <div className="border-b border-gray-200 pb-6 text-center sm:text-left flex flex-col sm:flex-row justify-between items-start gap-4">
            {" "}
            <div>
              {" "}
              <h1 className="text-3xl font-extrabold text-gray-900 font-heading tracking-tight">
                {" "}
                V CHANDRU{" "}
              </h1>{" "}
              <h2 className="text-base font-semibold text-violet-400 font-mono mt-1">
                {" "}
                Java Full Stack Developer{" "}
              </h2>{" "}
            </div>{" "}
            <div className="text-xs font-mono text-gray-500 space-y-1">
              {" "}
              <div className="flex items-center gap-1.5 justify-start sm:justify-end">
                {" "}
                <Mail className="w-3.5 h-3.5 text-violet-400" />{" "}
                <span>vchandrukadambur71@gmail.com</span>{" "}
              </div>{" "}
              <div className="flex items-center gap-1.5 justify-start sm:justify-end">
                {" "}
                <Phone className="w-3.5 h-3.5 text-violet-400" />{" "}
                <span>+91 7639175310</span>{" "}
              </div>{" "}
              <div className="flex items-center gap-1.5 justify-start sm:justify-end">
                {" "}
                <MapPin className="w-3.5 h-3.5 text-violet-400" />{" "}
                <span>Tambaram, Chennai, Tamil Nadu</span>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          {/* Executive Summary */}{" "}
          <div>
            {" "}
            <h3 className="text-xs font-mono uppercase font-bold text-violet-400 tracking-wider mb-2 flex items-center gap-1.5">
              {" "}
              <Code className="w-4 h-4" /> Professional Summary{" "}
            </h3>{" "}
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed bg-[#FAFAFA] p-4 rounded-xl border border-gray-200 ">
              {" "}
              {PERSONAL_INFO.hook} Proven expertise in building
              high-availability REST microservices with Spring Boot, optimizing
              relational MySQL query performance, and crafting responsive
              React.js web interfaces with Tailwind CSS. Comfortable taking full
              product ownership from concept to cloud deployment.{" "}
            </p>{" "}
          </div>{" "}
          {/* Technical Skills */}{" "}
          <div>
            {" "}
            <h3 className="text-xs font-mono uppercase font-bold text-violet-400 tracking-wider mb-3">
              {" "}
              Technical Skill Matrix{" "}
            </h3>{" "}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {" "}
              <div className="p-3 rounded-xl bg-[#FAFAFA] border border-gray-200 ">
                {" "}
                <span className="font-bold text-gray-900 block mb-1">
                  Frontend:
                </span>{" "}
                <span className="text-gray-500 ">
                  React.js, JavaScript (ES6+), Tailwind CSS, HTML5/CSS3,
                  Bootstrap
                </span>{" "}
              </div>{" "}
              <div className="p-3 rounded-xl bg-[#FAFAFA] border border-gray-200 ">
                {" "}
                <span className="font-bold text-gray-900 block mb-1">
                  Backend & Microservices:
                </span>{" "}
                <span className="text-gray-500 ">
                  Java, Spring Boot, Node.js, REST APIs, Spring Data JPA /
                  Hibernate, JWT
                </span>{" "}
              </div>{" "}
              <div className="p-3 rounded-xl bg-[#FAFAFA] border border-gray-200 ">
                {" "}
                <span className="font-bold text-gray-900 block mb-1">
                  Database & Authentication:
                </span>{" "}
                <span className="text-gray-500 ">
                  MySQL Database, Google OAuth 2.0, OTP Verification, Role-Based
                  Security
                </span>{" "}
              </div>{" "}
              <div className="p-3 rounded-xl bg-[#FAFAFA] border border-gray-200 ">
                {" "}
                <span className="font-bold text-gray-900 block mb-1">
                  Tooling & Workflows:
                </span>{" "}
                <span className="text-gray-500 ">
                  Git, GitHub, Postman, Maven, VS Code, IntelliJ IDEA
                </span>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          {/* Experience */}{" "}
          <div>
            {" "}
            <h3 className="text-xs font-mono uppercase font-bold text-violet-400 tracking-wider mb-4 flex items-center gap-1.5">
              {" "}
              <Briefcase className="w-4 h-4" /> Work Experience{" "}
            </h3>{" "}
            <div className="space-y-4">
              {" "}
              {EXPERIENCES.map((e) => (
                <div
                  key={e.id}
                  className="p-4 rounded-xl bg-[#FAFAFA] border border-gray-200 "
                >
                  {" "}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    {" "}
                    <h4 className="text-sm font-bold text-gray-900 ">
                      {" "}
                      {e.role}{" "}
                      <span className="text-violet-400">
                        @ {e.company}
                      </span>{" "}
                    </h4>{" "}
                    <span className="text-xs font-mono text-gray-500 ">
                      {e.period} | {e.location}
                    </span>{" "}
                  </div>{" "}
                  <p className="text-xs text-gray-500 mb-2">{e.description}</p>{" "}
                  <ul className="list-disc list-inside space-y-1 text-xs text-gray-500 pl-1">
                    {" "}
                    {e.achievements.map((ach, idx) => (
                      <li key={idx}>{ach}</li>
                    ))}{" "}
                  </ul>{" "}
                </div>
              ))}{" "}
            </div>{" "}
          </div>{" "}
          {/* Education */}{" "}
          <div>
            {" "}
            <h3 className="text-xs font-mono uppercase font-bold text-violet-400 tracking-wider mb-2 flex items-center gap-1.5">
              {" "}
              <GraduationCap className="w-4 h-4" /> Education{" "}
            </h3>{" "}
            <div className="p-4 rounded-xl bg-[#FAFAFA] border border-gray-200 flex justify-between items-center text-xs">
              {" "}
              <div>
                {" "}
                <h4 className="font-bold text-gray-900 ">
                  {PERSONAL_INFO.education.degree}
                </h4>{" "}
                <p className="text-gray-500 ">
                  {PERSONAL_INFO.education.college},{" "}
                  {PERSONAL_INFO.education.location}
                </p>{" "}
              </div>{" "}
              <span className="font-mono text-violet-300 font-semibold">
                {PERSONAL_INFO.education.period}
              </span>{" "}
            </div>{" "}
          </div>{" "}
          {/* Deployed Apps */}{" "}
          <div>
            {" "}
            <h3 className="text-xs font-mono uppercase font-bold text-violet-400 tracking-wider mb-2">
              {" "}
              Deployed Production Applications (9){" "}
            </h3>{" "}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] font-mono">
              {" "}
              {PROJECTS.map((p) => (
                <a
                  key={p.id}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded bg-[#FAFAFA] border border-gray-200 hover:border-violet-600 text-gray-500 hover:text-gray-900 flex items-center justify-between truncate"
                >
                  {" "}
                  <span className="truncate">{p.name}</span>{" "}
                  <ExternalLink className="w-3 h-3 text-violet-400 shrink-0 ml-1" />{" "}
                </a>
              ))}{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
};
