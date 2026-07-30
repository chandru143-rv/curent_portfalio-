import React from "react";
import { Sparkles } from "lucide-react";

interface AIFloatingButtonProps {
  onClick: () => void;
}

export const AIFloatingButton: React.FC<AIFloatingButtonProps> = ({
  onClick,
}) => {
  return (
    <div className="fixed bottom-6 right-6 z-[90]">
      <button
        onClick={onClick}
        className="group flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#6D4AFF] to-[#7C3AED] hover:from-[#7C3AED] hover:to-[#8B5CF6] transition-all duration-300 text-white font-bold text-sm shadow-lg shadow-violet-500/30 hover:scale-105 cursor-pointer"
        aria-label="Open AI Assistant"
      >
        <Sparkles className="w-4 h-4 text-[#E9D5FF] group-hover:rotate-12 transition-transform" />
        <span className="tracking-wide">Ask AI</span>
      </button>
    </div>
  );
};