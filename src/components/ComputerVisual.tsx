import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Monitor, Code2, Sparkles, Terminal, Cpu, ShieldCheck } from 'lucide-react';

interface ComputerVisualProps {
  className?: string;
}

export const ComputerVisual: React.FC<ComputerVisualProps> = ({ className = '' }) => {
  const [activeTab, setActiveTab] = useState<'editor' | 'terminal' | 'analytics'>('editor');
  const [screenGlowColor, setScreenGlowColor] = useState<string>('#7B4F91');

  return (
    <div className={`relative flex flex-col items-center justify-center p-2 sm:p-6 text-zinc-100 ${className}`}>
      {/* Main Wide Container matching Reference Composition: wider than tall, e.g. ~850px wide x ~520px tall */}
      <div className="relative w-full max-w-[880px] h-[480px] sm:h-[540px] md:h-[580px] flex items-center justify-center overflow-hidden rounded-2xl bg-[#08070a] border border-zinc-800/80 shadow-2xl shadow-violet-950/20 group">
        
        {/* 1. WALL PANEL TEXTURE (Opacity increased to 0.06 for faint visibility) */}
        <div 
          className="absolute inset-0 opacity-[0.06] pointer-events-none z-0"
          style={{
            backgroundImage: `repeating-linear-gradient(90deg, #ffffff 0px, #ffffff 1px, transparent 1px, transparent 28px)`
          }}
        />

        {/* 2. NOISE OVERLAY (Visible on desktop at opacity-[0.03], subtle on mobile) */}
        <div 
          className="absolute inset-0 pointer-events-none z-10 opacity-[0.02] md:opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
          }}
        />

        {/* 3. WALL ART PANEL (Opacity 40 with inner glow increased to opacity-[0.15]) */}
        <div className="absolute top-6 right-8 md:right-16 w-32 sm:w-44 h-24 sm:h-32 rounded-lg border border-zinc-700/50 bg-zinc-900/40 opacity-40 overflow-hidden pointer-events-none z-0 shadow-lg">
          {/* Inner Glow increased to 0.15 */}
          <div 
            className="absolute inset-0 opacity-[0.15] blur-md pointer-events-none"
            style={{
              background: `radial-gradient(circle at 50% 50%, ${screenGlowColor} 0%, transparent 80%)`
            }}
          />
          <div className="absolute inset-2 border border-dashed border-zinc-600/30 rounded flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border border-violet-400/30 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-violet-300/50" />
            </div>
          </div>
        </div>

        {/* 4. PRIMARY AMBIENT GLOW BEHIND MONITOR (rgba(123,79,145,0.35) at center for strong purple backlight) */}
        <div 
          className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[550px] sm:w-[650px] h-[350px] rounded-full pointer-events-none z-0 blur-3xl transition-all duration-700"
          style={{
            background: `radial-gradient(circle, rgba(123,79,145,0.35) 0%, rgba(123,79,145,0.18) 45%, transparent 75%)`
          }}
        />

        {/* 5. FULL-WIDTH CONTINUOUS LED GLOW STRIP ALONG BACK WALL (Opacity-40, extended across FULL width) */}
        <div className="absolute bottom-[160px] sm:bottom-[180px] -left-[10%] -right-[10%] w-[120%] h-12 pointer-events-none z-0">
          {/* Main LED strip light line */}
          <div className="w-full h-1 bg-[#7B4F91] opacity-70 shadow-[0_0_15px_#7B4F91]" />
          {/* Ambient blur spreading across back wall */}
          <div 
            className="w-full h-20 -mt-10 opacity-40 blur-2xl pointer-events-none"
            style={{
              background: `linear-gradient(90deg, transparent 0%, #7B4F91 20%, #9b51e0 50%, #7B4F91 80%, transparent 100%)`
            }}
          />
        </div>

        {/* 6. SCENE WRAPPER (Scale boosted to 0.75 - 0.95 so 3D depth & details read clearly) */}
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center transform scale-[0.75] sm:scale-[0.85] md:scale-[0.95] transition-transform duration-500">

          {/* MONITOR SETUP */}
          <div className="relative flex flex-col items-center">

            {/* MONITOR BEZEL & SHELL (Upgraded to border-2 border-[#3F3F46] for sharp contrast) */}
            <motion.div 
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="relative w-[340px] sm:w-[460px] md:w-[540px] h-[210px] sm:h-[280px] md:h-[320px] rounded-xl bg-[#0d0c10] border-2 border-[#3F3F46] p-2.5 sm:p-3 shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_30px_rgba(123,79,145,0.25)] flex flex-col justify-between overflow-hidden"
            >
              {/* Top Bezel Webcam & Status Indicator */}
              <div className="absolute top-1 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-30">
                <div className="w-1.5 h-1.5 rounded-full bg-zinc-800 border border-zinc-700" />
                <div className="w-1 h-1 rounded-full bg-violet-500/80 animate-pulse" />
              </div>

              {/* SCREEN DISPLAY CONTAINER */}
              <div className="relative w-full h-full rounded-lg bg-[#110f18] border border-zinc-800/80 overflow-hidden flex flex-col font-mono text-xs text-zinc-300 shadow-inner">
                
                {/* Screen Header / Window Bar */}
                <div className="h-7 bg-[#171422] border-b border-zinc-800/80 px-3 flex items-center justify-between select-none z-10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-violet-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-violet-500/80 inline-block" />
                    <span className="text-[10px] text-zinc-400 font-sans font-medium ml-2 flex items-center gap-1">
                      <Code2 className="w-3 h-3 text-violet-400" /> workspace.tsx
                    </span>
                  </div>

                  {/* Window Action Tabs */}
                  <div className="flex items-center gap-1 bg-zinc-900/60 p-0.5 rounded border border-zinc-800 text-[10px]">
                    <button 
                      onClick={() => setActiveTab('editor')} 
                      className={`px-2 py-0.5 rounded transition ${activeTab === 'editor' ? 'bg-violet-600/30 text-violet-200 border border-violet-500/30' : 'text-zinc-500 hover:text-zinc-300'}`}
                    >
                      Editor
                    </button>
                    <button 
                      onClick={() => setActiveTab('terminal')} 
                      className={`px-2 py-0.5 rounded transition ${activeTab === 'terminal' ? 'bg-violet-600/30 text-violet-200 border border-violet-500/30' : 'text-zinc-500 hover:text-zinc-300'}`}
                    >
                      Terminal
                    </button>
                  </div>
                </div>

                {/* Screen Interactive Content */}
                <div className="relative flex-1 p-3 sm:p-4 overflow-hidden flex flex-col justify-between bg-gradient-to-b from-[#13111c] to-[#0f0d16]">
                  
                  {activeTab === 'editor' ? (
                    <div className="space-y-1.5 text-[10px] sm:text-[11px] leading-relaxed">
                      <div className="flex items-center gap-2 text-zinc-500">
                        <span className="text-violet-400">import</span> &#123; <span className="text-violet-300">GoogleGenAI</span> &#125; <span className="text-violet-400">from</span> <span className="text-violet-300">'@google/genai'</span>;
                      </div>
                      <div className="text-zinc-500">// Initialize Studio Engine with ambient GPU acceleration</div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-violet-400">const</span> <span className="text-white">ai</span> = <span className="text-violet-400">new</span> <span className="text-violet-300">GoogleGenAI</span>();
                      </div>
                      <div className="pl-4 border-l border-violet-500/20 space-y-1 py-1">
                        <div className="text-zinc-400">
                          <span className="text-violet-400">const</span> response = <span className="text-violet-400">await</span> ai.models.<span className="text-violet-300">generateContent</span>(&#123;
                        </div>
                        <div className="pl-4 text-zinc-300">
                          model: <span className="text-violet-300">'gemini-2.5-flash'</span>,
                        </div>
                        <div className="pl-4 text-zinc-300">
                          contents: <span className="text-violet-300">'Render ultra-realistic 3D workspace studio'</span>
                        </div>
                        <div className="text-zinc-400">&#125;);</div>
                      </div>

                      {/* Animated Glow Code Line */}
                      <motion.div 
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="inline-flex items-center gap-2 px-2 py-1 rounded bg-violet-950/40 border border-violet-500/30 text-violet-300 font-semibold text-[10px]"
                      >
                        <Cpu className="w-3 h-3 text-violet-400 animate-spin" style={{ animationDuration: '6s' }} />
                        <span>Status: 3D Render Active • 60 FPS</span>
                      </motion.div>
                    </div>
                  ) : (
                    <div className="space-y-1 text-[11px]">
                      <div className="text-violet-400 font-semibold">$ studio-cli init --gpu-render</div>
                      <div className="text-zinc-400">[INFO] Loading shader cache... Done (12ms)</div>
                      <div className="text-zinc-400">[INFO] Calibrating monitor bezel & LED backlight ambient layers...</div>
                      <div className="text-violet-300">[SUCCESS] Surface reflection matrix initialized at 40% opacity.</div>
                      <div className="flex items-center gap-1 text-zinc-300 pt-2">
                        <span className="text-violet-400">❯</span>
                        <span className="w-2 h-4 bg-violet-400 animate-pulse inline-block" />
                      </div>
                    </div>
                  )}

                  {/* Bottom Screen Bar */}
                  <div className="pt-2 border-t border-zinc-800/60 flex items-center justify-between text-[9px] text-zinc-500 font-sans">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 text-violet-400/90">
                        <ShieldCheck className="w-3 h-3" /> System Ready
                      </span>
                      <span>UTF-8</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-violet-300 font-medium">RGB LED: 100%</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Monitor Frame Branding */}
              <div className="h-3 flex items-center justify-center">
                <div className="w-12 h-0.5 bg-zinc-700/60 rounded-full" />
              </div>
            </motion.div>

            {/* MONITOR STAND (Solid dark aluminum stem and grounded base) */}
            <div className="relative flex flex-col items-center z-10">
              {/* Stand Neck */}
              <div className="w-10 sm:w-14 h-10 sm:h-14 bg-gradient-to-b from-[#22202a] via-[#1a1822] to-[#121118] border-x border-zinc-700/60 shadow-inner" />
              {/* Stand Base */}
              <div className="w-36 sm:w-48 h-2.5 sm:h-3 rounded-t-md bg-gradient-to-r from-zinc-800 via-zinc-700 to-zinc-800 border-t border-zinc-600/70 shadow-lg" />
            </div>
          </div>

          {/* 7. DESK SURFACE & LIGHT POOLING (Extends visibly wide w-[160%] to look like a full desk) */}
          <div className="relative -mt-1 w-[160%] h-[220px] sm:h-[260px] flex flex-col items-center">
            
            {/* A. SECOND WIDER AMBIENT GLOW BAND WHERE DESK MEETS BACK WALL (LED strip glow line above desk) */}
            <div className="absolute top-0 left-0 right-0 w-full h-8 bg-gradient-to-b from-[#7B4F91]/50 via-[#7B4F91]/25 to-transparent blur-md pointer-events-none z-10" />

            {/* B. MAIN DESK SURFACE SLAB */}
            <div className="relative w-full h-full bg-gradient-to-b from-[#13111a] via-[#0d0b12] to-[#08070b] border-t border-zinc-700/60 shadow-2xl overflow-hidden flex flex-col items-center">
              
              {/* C. DESK REFLECTION BLUR (Increased from /20 to /40 opacity for visible glossy monitor glow) */}
              <div 
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[420px] sm:w-[580px] h-[140px] pointer-events-none z-10 blur-xl opacity-40 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(ellipse at top, #7B4F91 0%, rgba(123,79,145,0.4) 40%, transparent 80%)`
                }}
              />

              {/* Subtle desk wood/matte texture grain lines */}
              <div 
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                  backgroundImage: `repeating-linear-gradient(0deg, #ffffff 0px, #ffffff 1px, transparent 1px, transparent 12px)`
                }}
              />

              {/* PERIPHERALS ON DESK */}
              <div className="relative z-20 top-4 sm:top-6 flex flex-col items-center gap-3">
                
                {/* Desk Mat / Desk Pad */}
                <div className="w-[320px] sm:w-[480px] md:w-[540px] h-[90px] sm:h-[120px] rounded-xl bg-[#14121b]/90 border border-zinc-800/90 shadow-2xl flex items-center justify-between px-6 sm:px-10 relative overflow-hidden">
                  {/* Desk Pad Subtle Glow Accent */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />

                  {/* Sleek Mechanical Keyboard */}
                  <div className="w-[180px] sm:w-[260px] h-[48px] sm:h-[62px] rounded-lg bg-[#0e0c13] border border-zinc-700/70 shadow-lg p-1.5 flex flex-col justify-between relative group/kb">
                    {/* Key rows grid representation */}
                    <div className="grid grid-cols-12 gap-0.5 w-full h-full">
                      {Array.from({ length: 36 }).map((_, i) => (
                        <div 
                          key={i} 
                          className={`rounded-[2px] bg-zinc-800/80 border border-zinc-700/40 transition-colors ${i === 14 || i === 15 ? 'bg-violet-900/60 border-violet-500/50' : 'hover:bg-zinc-700'}`} 
                        />
                      ))}
                    </div>
                    {/* Spacebar */}
                    <div className="w-1/2 h-2 mx-auto rounded-sm bg-violet-900/40 border border-violet-500/40 mt-0.5" />
                  </div>

                  {/* Mouse Pad & Ergonomic Mouse */}
                  <div className="relative flex items-center justify-center">
                    <div className="w-10 sm:w-14 h-16 sm:h-20 rounded-md border border-zinc-800/60 bg-zinc-900/30 flex items-center justify-center">
                      {/* Ergonomic Wireless Mouse */}
                      <div className="w-7 sm:w-9 h-11 sm:h-13 rounded-t-full rounded-b-lg bg-gradient-to-b from-zinc-700 via-zinc-800 to-zinc-900 border border-zinc-600/60 shadow-md relative flex flex-col items-center pt-1.5">
                        {/* Scroll Wheel */}
                        <div className="w-1.5 h-3 rounded-full bg-violet-500/80 border border-violet-400/50 animate-pulse" />
                      </div>
                    </div>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* 8. VIGNETTE OVERLAY */}
        <div 
          className="absolute inset-0 pointer-events-none z-30"
          style={{
            background: `radial-gradient(ellipse at center, transparent 40%, rgba(5,4,8,0.85) 100%)`
          }}
        />

      </div>
    </div>
  );
};

export default ComputerVisual;