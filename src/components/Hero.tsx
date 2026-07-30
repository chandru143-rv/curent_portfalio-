import React from "react";
import { Sparkles } from "lucide-react";

interface HeroProps {
  onOpenResume: () => void;
  onOpenAIChat: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden"
    >
      {/* Parallax Blobs Background */}
      <div
        className="blob-glow w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] top-10 -left-[100px] sm:left-10 animate-pulse"
        style={{ animationDuration: "4s" }}
      ></div>
      <div
        className="blob-glow w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] bottom-10 -right-[50px] sm:right-20 animate-pulse"
        style={{ animationDuration: "6s" }}
      ></div>

      <div className="relative  z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
        {/* Left Content Column */}
        <div className="lg:col-span-7 flex flex-col items-start w-full">
          {/* Meta Line */}
          <div className="flex items-center gap-3 mb-6 sm:mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            <div className="h-[1px] w-8 sm:w-12 bg-white/20"></div>
            <span className="font-logo text-xs sm:text-sm tracking-[0.2em] uppercase text-[var(--color-text-muted)] font-semibold">
              Available For Hire — Chennai, India
            </span>
          </div>

          {/* Big Statement Headline */}
          <h1 className="font-poster text-left text-[clamp(2.5rem,8vw,7rem)] leading-[0.95] text-white tracking-normal animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 uppercase w-full">
            Building <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7c3aed] to-[#c084fc]">
              Scalable
            </span>{" "}
            <br className="hidden sm:block" />
            Full Stack <br className="hidden sm:block" />
            Applications
          </h1>

          {/* Sub-description */}
          <p className="mt-8 sm:mt-12 max-w-2xl font-body text-base sm:text-lg text-[var(--color-text-body)] leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            Passionate Java Full Stack Developer crafting microservices,
            multi-portal platforms, and high-performance React user interfaces
            from end to end.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mt-12 w-full sm:w-auto animate-in fade-in slide-in-from-bottom-8 duration-700 delay-500">
            <a
              href="#projects"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 sm:py-4 btn-primary text-sm sm:text-base"
            >
              <Sparkles className="w-5 h-5 text-white animate-pulse" />
              <span>View Projects</span>
            </a>
            <button
              onClick={onOpenResume}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 sm:py-4 btn-primary text-sm sm:text-base"
            >
              <Sparkles className="w-5 h-5 text-white animate-pulse" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>

        {/* Right Avatar Column */}
<div className="lg:col-span-5 flex justify-center lg:justify-end mt-8 lg:mt-0">
  <div className="relative w-full max-w-[320px] lg:-top-[100px] sm:max-w-[400px] aspect-square rounded-3xl overflow-hidden">
   <img
  src="/avatar-bust.png"
  alt="3D Avatar Bust"
  className="w-full h-full object-contain lg:mt-0 scale-110"
/>
  </div>
</div>
      </div>
    </section>
  );
};
