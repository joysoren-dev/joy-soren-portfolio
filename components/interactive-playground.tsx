"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Palette, Sparkles, RotateCcw, Sliders, Atom, Zap } from "lucide-react";

type AmbientTheme = "emerald" | "aurora" | "forest";

const themes: {
  id: AmbientTheme;
  label: string;
  dotColor: string;
  puckClass: string;
}[] = [
  {
    id: "emerald",
    label: "Neon Emerald",
    dotColor: "bg-emerald-600 dark:bg-emerald-400",
    puckClass:
      "bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 text-white border-emerald-400/35 shadow-emerald-500/25",
  },
  {
    id: "aurora",
    label: "Teal Aurora",
    dotColor: "bg-teal-600 dark:bg-teal-400",
    puckClass:
      "bg-gradient-to-br from-teal-600 via-cyan-700 to-emerald-800 text-white border-teal-400/35 shadow-teal-500/25",
  },
  {
    id: "forest",
    label: "Deep Forest",
    dotColor: "bg-green-700 dark:bg-green-400",
    puckClass:
      "bg-gradient-to-br from-emerald-800 via-slate-800 to-slate-900 text-white border-emerald-400/30 shadow-emerald-900/30",
  },
];

export default function InteractivePlayground() {
  const [ambient, setAmbient] = useState<AmbientTheme>("emerald");
  const [bounces, setBounces] = useState(0);
  const [stiffness, setStiffness] = useState(250);
  const [damping, setDamping] = useState(15);
  const containerRef = useRef<HTMLDivElement>(null);

  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const springX = useSpring(dragX, { stiffness, damping });
  const springY = useSpring(dragY, { stiffness, damping });

  const scale = useTransform(springX, [-150, 0, 150], [0.88, 1, 0.88]);
  const rotate = useTransform(springX, [-150, 0, 150], [-22, 0, 22]);

  const handleSelectTheme = (themeId: AmbientTheme) => {
    setAmbient(themeId);
    if (typeof document !== "undefined") {
      if (themeId === "emerald") {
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
    handleSelectTheme("emerald");
  };

  const activeTheme = themes.find((t) => t.id === ambient) ?? themes[0];

  return (
    <section className="py-12 sm:py-16 relative">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center mb-10"
        >
          <div className="gloss-card inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 dark:bg-emerald-400/15 border border-emerald-500/25 dark:border-emerald-400/30 text-emerald-800 dark:text-emerald-300 text-xs font-mono uppercase tracking-wider mb-3 font-bold">
            <Atom className="w-3.5 h-3.5" />
            <span>Interactive UI Lab</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            Ambient Themes &amp; Motion Physics
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl font-medium">
            Test real-time spring physics, tactile gesture reactions, and switch
            ambient lighting schemes in this interactive live playground.
          </p>
        </motion.div>

        {/* Playground Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5 }}
          className="gloss-card relative rounded-3xl p-6 sm:p-8 bg-white/90 dark:bg-slate-900/75 border border-slate-200/85 dark:border-slate-700/70 backdrop-blur-xl shadow-xl dark:shadow-2xl overflow-hidden"
        >
          {/* Ambient Light Glow */}
          <div
            className={`absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none -z-10 transition-colors duration-700 ${
              ambient === "emerald"
                ? "bg-emerald-500/15"
                : ambient === "aurora"
                  ? "bg-teal-500/15"
                  : "bg-green-600/15"
            }`}
          />

          {/* Top Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200/80 dark:border-slate-700/80">
            <div className="flex flex-wrap items-center gap-2">
              <Palette className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Ambient Mood:
              </span>
              <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-slate-100/90 dark:bg-slate-800/85 border border-slate-200 dark:border-slate-700/70">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleSelectTheme(t.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      ambient === t.id
                        ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm border border-emerald-500/35"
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
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl transition-colors cursor-pointer border border-slate-200 dark:border-slate-700"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Canvas</span>
            </button>
          </div>

          {/* Playground Body Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-center">
            {/* Interactive Physics Stage */}
            <div
              ref={containerRef}
              className="lg:col-span-7 relative h-72 sm:h-80 rounded-2xl bg-slate-100/85 dark:bg-slate-950/75 border border-slate-200/90 dark:border-slate-800 flex flex-col items-center justify-center overflow-hidden p-6 select-none"
            >
              <div className="absolute inset-0 bg-dot-pattern opacity-60 pointer-events-none" />

              <div className="absolute top-3 left-4 text-[11px] font-mono text-slate-600 dark:text-slate-400 flex items-center gap-2 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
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
                className={`w-36 h-36 sm:w-44 sm:h-44 rounded-3xl p-4 flex flex-col items-center justify-center text-center cursor-grab shadow-2xl relative z-10 border transition-colors ${activeTheme.puckClass}`}
              >
                <Sparkles className="w-6 h-6 mb-1 text-white/90 animate-pulse" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-white/85">
                  Drag &amp; Release
                </span>
                <span className="text-xl sm:text-2xl font-black text-white mt-0.5">
                  Framer Motion
                </span>
                <span className="text-[10px] text-white/75 font-mono mt-1">
                  Elastic Spring
                </span>
              </motion.div>

              <div className="absolute bottom-3 right-4 text-[11px] font-mono text-slate-600 dark:text-slate-400 font-semibold">
                Releases:{" "}
                <strong className="text-emerald-700 dark:text-emerald-400">
                  {bounces}
                </strong>
              </div>
            </div>

            {/* Controls & Diagnostics */}
            <div className="lg:col-span-5 flex flex-col space-y-5">
              <div className="p-5 rounded-2xl bg-slate-50/90 dark:bg-slate-800/65 border border-slate-200/80 dark:border-slate-700/70 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
                    <Sliders className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                    <span>Spring Tension &amp; Damping</span>
                  </div>
                  <span className="text-[10px] font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                    Live Reactive
                  </span>
                </div>

                {/* Stiffness Control */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono text-slate-600 dark:text-slate-300">
                    <span>Stiffness (Bounciness)</span>
                    <span className="font-bold text-slate-900 dark:text-slate-100">
                      {stiffness}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="600"
                    step="25"
                    value={stiffness}
                    onChange={(e) => setStiffness(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-600 dark:accent-emerald-400"
                  />
                </div>

                {/* Damping Control */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono text-slate-600 dark:text-slate-300">
                    <span>Damping (Friction)</span>
                    <span className="font-bold text-slate-900 dark:text-slate-100">
                      {damping}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="40"
                    step="1"
                    value={damping}
                    onChange={(e) => setDamping(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-600 dark:accent-emerald-400"
                  />
                </div>
              </div>

              {/* Design Engineering Note */}
              <div className="p-4 rounded-2xl bg-emerald-500/10 dark:bg-emerald-400/10 border border-emerald-500/25 flex items-start gap-3">
                <Zap className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  <strong className="block text-slate-900 dark:text-slate-100 font-bold mb-0.5">
                    Engineering Principle: Fluid Micro-Interactions
                  </strong>
                  Physics-based animation gives users visceral tactile feedback.
                  Rather than abrupt transitions, resilient spring curves
                  elevate conversion rates by keeping users engaged and
                  oriented.
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
