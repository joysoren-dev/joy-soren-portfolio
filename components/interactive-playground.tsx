"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { 
  Palette, 
  Sparkles, 
  RotateCcw, 
  Sliders, 
  Atom, 
  Zap
} from "lucide-react";

type AmbientTheme = "sky" | "cyan" | "indigo";

const themes: { id: AmbientTheme; label: string; dotColor: string; bgGradient: string; glow: string }[] = [
  {
    id: "sky",
    label: "Radiant Sky",
    dotColor: "bg-sky-600 dark:bg-sky-400",
    bgGradient: "from-sky-500/20 to-cyan-500/10",
    glow: "shadow-sky-500/30",
  },
  {
    id: "cyan",
    label: "Vibrant Cyan",
    dotColor: "bg-cyan-600 dark:bg-cyan-400",
    bgGradient: "from-cyan-500/20 to-teal-500/10",
    glow: "shadow-cyan-500/30",
  },
  {
    id: "indigo",
    label: "Deep Indigo",
    dotColor: "bg-indigo-600 dark:bg-indigo-400",
    bgGradient: "from-indigo-500/20 to-slate-800/10",
    glow: "shadow-indigo-500/30",
  },
];

export default function InteractivePlayground() {
  const [ambient, setAmbient] = useState<AmbientTheme>("sky");
  const [bounces, setBounces] = useState(0);
  const [stiffness, setStiffness] = useState(250);
  const [damping, setDamping] = useState(15);
  const containerRef = useRef<HTMLDivElement>(null);

  // Motion physics
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const springX = useSpring(dragX, { stiffness, damping });
  const springY = useSpring(dragY, { stiffness, damping });

  const scale = useTransform(springX, [-150, 0, 150], [0.85, 1, 0.85]);
  const rotate = useTransform(springX, [-150, 0, 150], [-25, 0, 25]);

  // Set ambient attribute on root
  const handleSelectTheme = (themeId: AmbientTheme) => {
    setAmbient(themeId);
    if (typeof document !== "undefined") {
      if (themeId === "sky") {
        document.documentElement.removeAttribute("data-ambient");
      } else {
        document.documentElement.setAttribute("data-ambient", themeId);
      }
    }
  };

  const handleDragEnd = () => {
    dragX.set(0);
    dragY.set(0);
    setBounces((prev) => prev + 1);
  };

  const handleReset = () => {
    dragX.set(0);
    dragY.set(0);
    setBounces(0);
    setStiffness(250);
    setDamping(15);
    handleSelectTheme("sky");
  };

  return (
    <section className="py-12 sm:py-16 relative">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 dark:bg-sky-500/15 border border-sky-500/20 dark:border-sky-500/30 text-sky-700 dark:text-sky-300 text-xs font-mono uppercase tracking-wider mb-3 font-bold">
            <Atom className="w-3.5 h-3.5" />
            <span>Interactive UI Lab</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            Ambient Themes &amp; Motion Physics
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl font-medium">
            Test real-time spring physics, tactile gesture reactions, and switch ambient lighting schemes in this interactive live playground.
          </p>
        </div>

        {/* Playground Card */}
        <div className="relative rounded-3xl p-6 sm:p-8 bg-white/85 dark:bg-slate-800/65 border border-slate-200/80 dark:border-slate-700/60 backdrop-blur-xl shadow-xl dark:shadow-2xl overflow-hidden">
          
          {/* Subtle ambient light indicator */}
          <div
            className={`absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none -z-10 transition-colors duration-700 ${
              ambient === "sky"
                ? "bg-sky-500/15"
                : ambient === "cyan"
                ? "bg-cyan-500/15"
                : "bg-indigo-500/15"
            }`}
          />

          {/* Top Control Bar: Ambient Switchers & Reset */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200/80 dark:border-slate-700/80">
            <div className="flex items-center gap-2">
              <Palette className="w-4 h-4 text-slate-500 dark:text-slate-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Ambient Mood:
              </span>
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-700/80 border border-slate-200 dark:border-slate-600/60">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleSelectTheme(t.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      ambient === t.id
                        ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm border border-slate-200 dark:border-slate-600"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100"
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${t.dotColor}`} />
                    <span>{t.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-slate-100 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700/80 dark:hover:bg-slate-600 rounded-xl transition-colors cursor-pointer border border-slate-200 dark:border-slate-600"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Canvas</span>
            </button>
          </div>

          {/* Playground Body Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-center">
            
            {/* Interactive Physics Stage (Left 7 cols) */}
            <div
              ref={containerRef}
              className="lg:col-span-7 relative h-72 sm:h-80 rounded-2xl bg-slate-100/90 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700/80 flex flex-col items-center justify-center overflow-hidden p-6 select-none"
            >
              <div className="absolute inset-0 bg-dot-pattern opacity-60 pointer-events-none" />
              
              <div className="absolute top-3 left-4 text-[11px] font-mono text-slate-500 dark:text-slate-400 flex items-center gap-2 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
                <span>Drag puck to test spring physics</span>
              </div>

              {/* Draggable Bouncy Puck */}
              <motion.div
                drag
                dragConstraints={containerRef}
                dragElastic={0.2}
                onDragEnd={handleDragEnd}
                style={{
                  x: springX,
                  y: springY,
                  scale,
                  rotate,
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.92, cursor: "grabbing" }}
                className={`w-36 h-36 sm:w-44 sm:h-44 rounded-3xl p-4 flex flex-col items-center justify-center text-center cursor-grab shadow-2xl relative z-10 border transition-colors ${
                  ambient === "sky"
                    ? "bg-gradient-to-br from-sky-600 via-sky-700 to-indigo-800 text-white border-sky-400/30 shadow-sky-500/25"
                    : ambient === "cyan"
                    ? "bg-gradient-to-br from-cyan-600 to-teal-700 text-white border-cyan-400/30 shadow-cyan-500/25"
                    : "bg-gradient-to-br from-indigo-600 to-slate-800 text-white border-indigo-400/30 shadow-indigo-500/25"
                }`}
              >
                <Sparkles className="w-6 h-6 mb-1 text-white/90 animate-pulse" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-white/80">
                  Drag &amp; Release
                </span>
                <span className="text-xl sm:text-2xl font-black text-white mt-0.5">
                  Framer Motion
                </span>
                <span className="text-[10px] text-white/70 font-mono mt-1">
                  Elastic Spring v14
                </span>
              </motion.div>

              <div className="absolute bottom-3 right-4 text-[11px] font-mono text-slate-600 dark:text-slate-400 font-semibold">
                Releases: <strong className="text-slate-900 dark:text-slate-100">{bounces}</strong>
              </div>
            </div>

            {/* Controls & Diagnostics (Right 5 cols) */}
            <div className="lg:col-span-5 flex flex-col space-y-5">
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-700/80 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-200">
                    <Sliders className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                    <span>Spring Tension &amp; Damping</span>
                  </div>
                  <span className="text-[10px] font-mono font-semibold text-slate-500 dark:text-slate-400">
                    Live Reactive
                  </span>
                </div>

                {/* Stiffness control */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono text-slate-600 dark:text-slate-400">
                    <span>Stiffness (Bounciness)</span>
                    <span className="font-bold text-slate-900 dark:text-slate-100">{stiffness}</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="600"
                    step="25"
                    value={stiffness}
                    onChange={(e) => setStiffness(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-600 dark:accent-sky-500"
                  />
                </div>

                {/* Damping control */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono text-slate-600 dark:text-slate-400">
                    <span>Damping (Friction)</span>
                    <span className="font-bold text-slate-900 dark:text-slate-100">{damping}</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="40"
                    step="1"
                    value={damping}
                    onChange={(e) => setDamping(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-600 dark:accent-sky-500"
                  />
                </div>
              </div>

              {/* Design Engineering Note */}
              <div className="p-4 rounded-2xl bg-sky-500/10 dark:bg-sky-950/20 border border-sky-500/20 dark:border-sky-500/30 flex items-start gap-3">
                <Zap className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                  <strong className="block text-slate-900 dark:text-slate-100 font-bold mb-0.5">
                    Engineering Principle: Fluid Micro-Interactions
                  </strong>
                  Physics-based animation gives users visceral tactile feedback. Rather than abrupt transitions, resilient spring curves elevate conversion rates by keeping users engaged and oriented.
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
