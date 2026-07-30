import React, { useState, useEffect, useRef } from "react";
import { X, Send, Bot, User, Sparkles } from "lucide-react";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

interface AIChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AIChatModal: React.FC<AIChatModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickQuestions = [
    "What is Chandru's tech stack?",
    "Tell me about his 9 live apps.",
    "Does he have experience with Spring Boot?",
    "How can I contact him for a role?",
  ];

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: "welcome",
          role: "assistant",
          content:
            "👋 Hello! I am **V Chandru's AI Career Assistant** powered by Gemini. Ask me anything about Chandru's experience as a Java Full Stack Developer, his 9 live production web applications, or how to reach him!",
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    }
  }, [isOpen, messages.length]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: query,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: query,
          history: messages
            .slice(-6)
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await response.json();
      const assistantReply =
        data.reply ||
        data.error ||
        "I'm Chandru's AI Assistant. How can I help you regarding his full stack skills?";

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: assistantReply,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error("Chat error:", err);
      const fallbackMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          "I am Chandru's AI Assistant. V Chandru is a Java Full Stack Developer skilled in Spring Boot, React.js, MySQL, REST APIs, and microservices with 9+ live production deployments!",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  const renderFormattedText = (text: string) => {
    return text.split("\n").map((line, idx) => {
      const parts = line.split(/(\*\*.*?\*\*)/g);
      const formattedParts = parts.map((part, pIdx) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={pIdx} className="text-white font-semibold">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return part;
      });

      return (
        <span key={idx} className="block mb-1">
          {line.startsWith("- ") ? (
            <span className="text-[var(--color-primary)] mr-1.5">•</span>
          ) : null}
          {formattedParts}
        </span>
      );
    });
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[120] flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="w-full sm:max-w-xl h-[80svh] max-h-[650px] bg-[#000000] border border-[#27272A] flex flex-col overflow-hidden relative">
        <div className="p-4 border-b border-[#27272A] bg-[#0D0D0D] flex items-center justify-between relative z-10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 border border-[#27272A] bg-[#1A1A1A] flex items-center justify-center text-[var(--color-primary)]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white font-logo tracking-wide">
                  Chandru's AI Assistant
                </h3>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 border border-[#27272A] bg-[#1A1A1A] text-[10px] font-mono text-[var(--color-primary)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] animate-pulse" />
                  Gemini
                </span>
              </div>
              <p className="text-xs text-[#A1A1AA] font-mono">
                Ask about 9 live apps, Spring Boot, React & hire info
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#A1A1AA] hover:text-white bg-[#1A1A1A] hover:bg-[#27272A] border border-[#27272A] transition-colors cursor-pointer shrink-0"
            aria-label="Close Assistant"
          >
            <span className="font-mono text-[11px] uppercase tracking-wider">
              Close
            </span>
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 relative z-10 scrollbar-thin scrollbar-thumb-[#27272A]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div
                className={`w-8 h-8 flex items-center justify-center shrink-0 text-xs font-bold border ${
                  msg.role === "user"
                    ? "bg-[var(--color-primary)] border-[var(--color-primary)] text-white"
                    : "bg-[#1A1A1A] border-[#27272A] text-[var(--color-primary)]"
                }`}
              >
                {msg.role === "user" ? (
                  <User className="w-4 h-4" />
                ) : (
                  <Bot className="w-4 h-4" />
                )}
              </div>
              <div
                className={`max-w-[82%] p-3.5 text-xs sm:text-sm leading-relaxed border ${
                  msg.role === "user"
                    ? "bg-[var(--color-primary)] border-[var(--color-primary)] text-white"
                    : "bg-[#0D0D0D] border-[#27272A] text-[#A1A1AA]"
                }`}
              >
                <div>{renderFormattedText(msg.content)}</div>
                <div
                  className={`text-[10px] mt-1.5 text-right font-mono ${
                    msg.role === "user" ? "text-violet-200" : "text-[#71717A]"
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-[#1A1A1A] border border-[#27272A] flex items-center justify-center text-[var(--color-primary)] shrink-0">
                <Bot className="w-4 h-4 animate-pulse" />
              </div>
              <div className="bg-[#0D0D0D] border border-[#27272A] p-3.5 text-xs text-[#A1A1AA] flex items-center gap-2">
                <span className="w-2 h-2 bg-[var(--color-primary)] animate-pulse" />
                <span className="w-2 h-2 bg-white animate-pulse" />
                <span className="w-2 h-2 bg-[#71717A] animate-pulse" />
                <span className="text-[11px] font-mono ml-1">
                  Analyzing portfolio knowledge base...
                </span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {messages.length < 4 && (
          <div className="px-4 py-3 border-t border-[#27272A] bg-[#0D0D0D] relative z-10">
            <p className="text-[10px] font-mono uppercase text-[#71717A] mb-2">
              Suggested Questions:
            </p>
            <div className="flex flex-wrap gap-2">
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  className="px-2.5 py-1.5 text-[11px] bg-[#1A1A1A] hover:bg-[#27272A] text-[#A1A1AA] hover:text-white border border-[#27272A] hover:border-[var(--color-primary)] transition-colors text-left cursor-pointer font-mono"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="p-3 sm:p-4 border-t border-[#27272A] bg-[#000000] relative z-10 shrink-0">
          <div className="flex items-center gap-2 bg-[#0D0D0D] border border-[#27272A] p-1.5 focus-within:border-[var(--color-primary)] transition-colors">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about Chandru's projects, tech stack..."
              className="flex-1 bg-transparent px-3 py-1.5 text-xs sm:text-sm text-white placeholder-[#71717A] outline-none font-mono"
              disabled={isLoading}
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || isLoading}
              className="p-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shrink-0"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
