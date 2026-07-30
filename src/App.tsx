import React, { useState, useEffect } from "react";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Achievements } from "./components/Achievements";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { ResumeModal } from "./components/ResumeModal";
import { AIChatModal } from "./components/AIChatModal";
import { AIFloatingButton } from "./components/AIFloatingButton";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("about");
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);

  // ScrollSpy to update active nav section based on scroll position
  useEffect(() => {
    if (isLoading) return;
    const sections = [
      "about",
      "skills",
      "experience",
      "projects",
      "achievements",
      "contact",
    ];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 250;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isLoading]);

  return (
    <div className="min-h-screen relative selection:bg-violet-600 selection:text-white">
      {/* 1. First Impression Animated Loading Screen */}
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      {!isLoading && (
        <div className="animate-in fade-in duration-700">
          {/* 2. Navbar */}
          <Navbar
            activeSection={activeSection}
            onOpenResume={() => setIsResumeOpen(true)}
            onOpenAIChat={() => setIsAIChatOpen(true)}
          />

          {/* Main Content Sections */}
          <main>
            {/* 3. Hero Section */}
            <Hero
              onOpenResume={() => setIsResumeOpen(true)}
              onOpenAIChat={() => setIsAIChatOpen(true)}
            />
            {/* 4. About Section */}
            <About />
            {/* 5. Skills Section */}
            <Skills />
            {/* 6. Experience Section */}
            <Experience />
            {/* 7. Projects Section (9 Deployed Apps) */}
            <Projects />
            {/* 8. Achievements Strip */}
            <Achievements />
            {/* 9. Contact Section */}
            <Contact />
          </main>

          {/* 10. Footer */}
          <Footer />

          {/* 11. Floating AI Assistant Button */}
          <AIFloatingButton onClick={() => setIsAIChatOpen(true)} />

          {/* 12. Interactive Gemini AI Assistant Modal */}
          <AIChatModal
            isOpen={isAIChatOpen}
            onClose={() => setIsAIChatOpen(false)}
          />

          {/* 13. Interactive Printable Resume Modal */}
          <ResumeModal
            isOpen={isResumeOpen}
            onClose={() => setIsResumeOpen(false)}
          />
        </div>
      )}
    </div>
  );
}
