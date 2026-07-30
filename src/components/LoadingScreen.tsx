import React, { useEffect, useState } from "react";
import { Terminal } from "lucide-react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [typedName, setTypedName] = useState("");
  const [phase, setPhase] = useState<"typing" | "completing" | "done">(
    "typing",
  );
  const [statusText, setStatusText] = useState(
    "BOOTING SYSTEM ARCHITECTURE...",
  );

  const fullName = "V CHANDRU";

  useEffect(() => {
    let currentIdx = 0;
    const typingInterval = setInterval(() => {
      if (currentIdx <= fullName.length) {
        setTypedName(fullName.slice(0, currentIdx));
        currentIdx++;
      } else {
        clearInterval(typingInterval);
      }
    }, 90);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        const increment = Math.random() * 1.5 + 0.5;
        const next = Math.min(prev + increment, 100);

        if (next < 25) {
          setStatusText("INITIALIZING SPRING BOOT ARCHITECTURE...");
        } else if (next < 50) {
          setStatusText("CONNECTING MYSQL DATABASE & JWT SECURITY...");
        } else if (next < 75) {
          setStatusText("MOUNTING REACT COMPONENT TREE & TAILWIND UI...");
        } else if (next < 95) {
          setStatusText("VERIFYING 9 LIVE PRODUCTION PLATFORMS...");
        } else if (next >= 100 && prev < 100) {
          setStatusText("SYSTEM ONLINE • WELCOME TO V CHANDRU PORTFOLIO");
          clearInterval(progressInterval);
          setTimeout(() => {
            setPhase("completing");
            setTimeout(() => {
              onComplete();
            }, 700);
          }, 1200);
        }
        return next;
      });
    }, 40);

    return () => {
      clearInterval(typingInterval);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[150] flex flex-col items-center justify-center bg-[#000000] transition-all duration-700 ${
        phase === "completing"
          ? "opacity-0 scale-105 pointer-events-none"
          : "opacity-100 scale-100"
      }`}
    >
      <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-2xl px-6 text-left">
        <div className="space-y-4 w-full bg-[#0D0D0D] border border-[#27272A] p-6 rounded-none">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-3 h-3 rounded-full bg-[#27272A]" />
            <div className="w-3 h-3 rounded-full bg-[#27272A]" />
            <div className="w-3 h-3 rounded-full bg-[#27272A]" />
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1A1A1A] border border-[#27272A] text-[10px] font-mono text-[var(--color-primary)] uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] animate-pulse" />
            Java Full Stack Developer
          </div>

          <h1 className="text-3xl sm:text-5xl font-logo uppercase font-bold text-white min-h-[56px] flex items-center tracking-wide">
            <span className="text-white">{typedName}</span>
            <span className="w-3 h-10 bg-[var(--color-primary)] inline-block ml-2 animate-pulse" />
          </h1>

          <div className="flex flex-wrap items-center gap-2 mt-6">
            {[
              "Java",
              "Spring Boot",
              "React",
              "MySQL",
              "REST APIs",
              "9 Live Apps",
            ].map((tech, idx) => (
              <span
                key={tech}
                className={`px-2 py-1 text-[10px] font-mono uppercase border border-[#27272A] text-[#A1A1AA] transition-all duration-300 ${
                  progress > idx * 15
                    ? "opacity-100 bg-[#1A1A1A] text-white"
                    : "opacity-30 bg-transparent"
                }`}
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="w-full mt-8 bg-[#1A1A1A] h-1 relative overflow-hidden">
            <div
              className="bg-[var(--color-primary)] h-full transition-all duration-150 relative"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <div className="w-full flex justify-between items-center mt-4 font-mono text-[#A1A1AA]">
            <span className="flex items-center gap-2 text-[10px] sm:text-xs uppercase">
              <Terminal className="w-4 h-4 text-[var(--color-primary)]" />
              <span className="truncate max-w-[220px] sm:max-w-full">
                {statusText}
              </span>
            </span>
            <span className="text-[var(--color-primary)] font-bold text-xs sm:text-sm">
              {Math.floor(progress)}%
            </span>
          </div>

          <div className="w-full flex justify-end mt-8">
            <button
              onClick={onComplete}
              className="px-4 py-2 text-[10px] text-[#A1A1AA] hover:text-white font-mono uppercase tracking-widest transition-colors"
            >
              [ Skip Sequence ]
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
