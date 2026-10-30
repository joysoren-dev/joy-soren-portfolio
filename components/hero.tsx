"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { 
  ArrowRight, 
  MessageCircle, 
  Sparkles, 
  CheckCircle2, 
  Code2, 
  TrendingUp, 
  Zap,
  Terminal as TerminalIcon,
  Copy,
  Check,
  ShieldCheck,
  Globe2,
  Cpu
} from "lucide-react";
import { personalInfo, socialLinks } from "@/data/portfolio-data";

export default function Hero() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [copiedDiscord, setCopiedDiscord] = useState(false);

  // ─── 3D Perspective Tilt Mechanics ─────────────────────────────────────────
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 180, damping: 18 });
  const mouseYSpring = useSpring(y, { stiffness: 180, damping: 18 });

  // Strictly maps between -12 to 12 degrees
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleCopyDiscord = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(personalInfo.discord);
    setCopiedDiscord(true);
    setTimeout(() => setCopiedDiscord(false), 2500);
  };

  // ─── Kinetic Typography Variants ──────────────────────────────────────────
  const headlineWords = ["Building", "Web", "Apps", "That", "Drive"];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.55,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <section className="relative min-h-[92vh] pt-32 pb-16 lg:pt-36 lg:pb-24 flex flex-col justify-center overflow-hidden">
      
      {/* ─── 1. Dynamic Ambient Background Mesh ────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none">
        {/* Subtle geometric pattern overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-30 dark:opacity-40" />

        {/* Liquid Sphere 1: Radiant Sky Blue */}
        <motion.div
          animate={{
            x: ["-10%", "15%", "-5%"],
            y: ["-5%", "20%", "-10%"],
            scale: [1, 1.15, 0.95],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
          style={{
            background: "rgba(2, 132, 199, 0.20)",
          }}
          className="absolute -top-24 -left-24 w-[550px] h-[550px] rounded-full blur-[120px] pointer-events-none"
        />

        {/* Liquid Sphere 2: Vibrant Cyan */}
        <motion.div
          animate={{
            x: ["15%", "-20%", "10%"],
            y: ["10%", "-15%", "20%"],
            scale: [1.1, 0.9, 1.2],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
          style={{
            background: "rgba(6, 182, 212, 0.18)",
          }}
          className="absolute top-1/4 -right-24 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none"
        />

        {/* Liquid Sphere 3: Deep Slate / Indigo */}
        <motion.div
          animate={{
            x: ["-15%", "10%", "-20%"],
            y: ["25%", "-10%", "15%"],
            scale: [0.95, 1.18, 1],
          }}
          transition={{
            duration: 26,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
          style={{
            background: "rgba(56, 189, 248, 0.15)",
          }}
          className="absolute -bottom-28 left-1/3 w-[600px] h-[500px] rounded-full blur-[130px] pointer-events-none"
        />
      </div>

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ─── Two-Column Main Stage ────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Kinetic Typography & High-Gloss CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
            
            {/* Live pulsating radar status pill */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: -10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-sky-500/10 dark:bg-sky-500/15 border border-sky-500/30 text-sky-700 dark:text-sky-300 text-xs sm:text-sm font-medium shadow-sm hover:border-sky-500/50 backdrop-blur-md transition-all"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-500" />
              </span>
              <span className="font-mono tracking-tight font-semibold">
                Available for high-impact roles &amp; builds
              </span>
            </motion.div>

            {/* Kinetic Staggered Headline */}
            <motion.h1
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 dark:text-slate-50 leading-[1.08]"
            >
              {headlineWords.map((word, i) => (
                <motion.span
                  key={i}
                  variants={wordVariants}
                  className="inline-block mr-2.5"
                >
                  {word}
                </motion.span>
              ))}
              <motion.span
                variants={wordVariants}
                className="inline-block"
              >
                <span className="bg-gradient-to-r from-sky-500 via-cyan-400 to-indigo-500 bg-[length:200%_auto] animate-shimmer bg-clip-text text-transparent font-black filter drop-shadow-sm">
                  Real Growth.
                </span>
              </motion.span>
            </motion.h1>

            {/* High-Impact Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed"
            >
              Full-Stack Next.js Developer with deep roots in{" "}
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Digital Marketing, Content Strategy, and Performance Growth
              </span>
              . I engineer web applications that don&apos;t just function flawlessly—they capture search demand, captivate users, and maximize conversion velocity.
            </motion.p>

            {/* High-Gloss CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="flex flex-wrap items-center gap-3.5 pt-2 w-full sm:w-auto"
            >
              {/* Explore Projects Button */}
              <a
                href="#projects"
                className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl font-bold text-white bg-sky-600 hover:bg-sky-500 shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 hover:-translate-y-0.5 border border-white/20 transition-all duration-300 text-sm overflow-hidden"
              >
                <span className="absolute inset-0 w-1/2 h-full bg-white/15 skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-out" />
                <span className="relative z-10">Explore Projects</span>
                <ArrowRight className="w-4 h-4 relative z-10 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              {/* Chat on WhatsApp Button */}
              <a
                href={personalInfo.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl font-bold text-slate-900 dark:text-slate-100 bg-white/80 dark:bg-slate-800/80 hover:bg-white dark:hover:bg-slate-700/80 border border-slate-200/80 dark:border-slate-700/80 shadow-md hover:shadow-sky-500/10 hover:-translate-y-0.5 backdrop-blur-xl transition-all duration-300 text-sm"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Chat on WhatsApp</span>
              </a>

              {/* Open CLI Shortcut */}
              <a
                href="#terminal"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl font-mono text-xs font-bold text-slate-800 dark:text-slate-200 bg-white/80 hover:bg-white dark:bg-slate-800/80 dark:hover:bg-slate-700 border border-slate-200/80 dark:border-slate-700/80 backdrop-blur-lg shadow-sm transition-all"
              >
                <TerminalIcon className="w-3.5 h-3.5 text-sky-500" />
                <span>joy --cli</span>
              </a>
            </motion.div>

            {/* Magnetic Frosted Social Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="flex flex-wrap items-center gap-2 pt-2"
            >
              <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 mr-1.5 font-bold">
                Connect:
              </span>
              {socialLinks.map((item) => {
                const Icon = item.Icon;
                const isDiscord = item.id === "discord";

                return isDiscord ? (
                  <motion.button
                    key={item.id}
                    onClick={handleCopyDiscord}
                    type="button"
                    whileHover={{ y: -3, scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                    title="Click to copy Discord handle"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/85 dark:bg-slate-800/65 hover:bg-white dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/60 shadow-sm backdrop-blur-md transition-colors cursor-pointer group"
                  >
                    <Icon className="w-3.5 h-3.5 text-sky-500" />
                    <span className="font-mono text-[11px]">{item.display}</span>
                    {copiedDiscord ? (
                      <Check className="w-3 h-3 text-emerald-500 ml-0.5" />
                    ) : (
                      <Copy className="w-3 h-3 text-slate-400 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200 ml-0.5" />
                    )}
                  </motion.button>
                ) : (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3, scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/85 dark:bg-slate-800/65 hover:bg-white dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/60 shadow-sm backdrop-blur-md transition-colors group"
                  >
                    <Icon className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 group-hover:text-sky-500" />
                    <span>{item.label}</span>
                  </motion.a>
                );
              })}
            </motion.div>

          </div>

          {/* Right Column: True 3D Perspective Photo Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="lg:col-span-5 flex justify-center items-center relative"
          >
            {/* Rotating Conic Gradient Glow Halo */}
            <div className="absolute w-[360px] h-[450px] -inset-1 rounded-3xl opacity-60 blur-xl pointer-events-none -z-10 animate-spin-slow bg-[conic-gradient(from_0deg,#0284c7,#06b6d4,#38bdf8,#0284c7)]" />

            <div
              style={{ perspective: 1100 }}
              className="relative w-full max-w-[340px] flex justify-center"
            >
              <motion.div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }}
                className="relative w-full max-w-[340px] aspect-[4/5] rounded-3xl p-2.5 bg-white/85 dark:bg-slate-800/65 shadow-2xl border border-slate-200/80 dark:border-slate-700/60 backdrop-blur-2xl transition-shadow duration-300 hover:shadow-sky-500/25 cursor-pointer"
              >
                {/* Dynamic Surface Glare Overlay */}
                <motion.div
                  style={{
                    background: useTransform(
                      [glareX, glareY],
                      ([gx, gy]) =>
                        `radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.25) 0%, transparent 60%)`
                    ),
                  }}
                  className="absolute inset-0 rounded-3xl pointer-events-none z-30"
                />

                {/* Inner Image Frame */}
                <div className="relative w-full h-full overflow-hidden rounded-2xl bg-slate-950 border border-slate-200/40 dark:border-slate-800">
                  <Image
                    src="/profile.jpeg"
                    alt="Joy Soren - Full-Stack Developer & Digital Marketer"
                    fill
                    priority
                    sizes="(max-width: 768px) 340px, 340px"
                    className="object-cover object-top w-full h-full transition-transform duration-700 hover:scale-105"
                  />

                  {/* High-Gloss Bottom Floating Pill */}
                  <div className="absolute inset-x-3 bottom-3 z-20">
                    <div className="px-3.5 py-2 rounded-2xl bg-slate-900/80 dark:bg-slate-950/80 border border-white/20 backdrop-blur-xl shadow-lg flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                        <span className="text-xs font-bold text-white tracking-tight">
                          Joy Soren
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-300">
                        Rajshahi, BD
                      </span>
                    </div>
                  </div>
                </div>

                {/* Orbiting Badge 1: Next.js & TypeScript (Top-Left) */}
                <motion.div
                  initial={{ y: 0 }}
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
                  style={{ transform: "translateZ(30px)" }}
                  className="absolute -top-4 -left-4 sm:-left-6 px-3.5 py-2 rounded-2xl bg-white/95 dark:bg-slate-800/95 border border-slate-200/80 dark:border-slate-700/80 shadow-xl backdrop-blur-xl flex items-center gap-2 z-30"
                >
                  <div className="p-1 rounded-lg bg-sky-500/15 text-sky-600 dark:text-sky-400">
                    <Code2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-extrabold text-slate-900 dark:text-slate-100">
                      Next.js &amp; TypeScript
                    </div>
                    <div className="text-[9px] text-slate-500 dark:text-slate-400 font-mono">
                      Modern Web Architecture
                    </div>
                  </div>
                </motion.div>

                {/* Orbiting Badge 2: CRO & Technical SEO (Bottom-Right) */}
                <motion.div
                  initial={{ y: 0 }}
                  animate={{ y: [5, -5, 5] }}
                  transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                  style={{ transform: "translateZ(30px)" }}
                  className="absolute -bottom-4 -right-4 sm:-right-6 px-3.5 py-2 rounded-2xl bg-white/95 dark:bg-slate-800/95 border border-slate-200/80 dark:border-slate-700/80 shadow-xl backdrop-blur-xl flex items-center gap-2 z-30"
                >
                  <div className="p-1 rounded-lg bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-extrabold text-slate-900 dark:text-slate-100">
                      CRO &amp; Technical SEO
                    </div>
                    <div className="text-[9px] text-slate-500 dark:text-slate-400 font-mono">
                      Organic Growth Systems
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

        </div>

        {/* ─── 4. Three High-Impact Value Badges (Bottom of Hero) ───────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mt-16 sm:mt-20 pt-8 border-t border-slate-200/80 dark:border-slate-800/80"
        >
          {/* Card 1 */}
          <motion.div
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="group p-5 rounded-3xl bg-white/85 dark:bg-slate-800/65 border border-slate-200/80 dark:border-slate-700/60 hover:border-sky-500/50 dark:hover:border-sky-500/50 shadow-md hover:shadow-xl hover:shadow-sky-500/10 backdrop-blur-xl transition-all duration-300 flex items-center gap-4 cursor-default"
          >
            <div className="p-3.5 rounded-2xl bg-sky-500/10 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400 group-hover:scale-110 transition-transform">
              <Code2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-slate-900 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                Next.js &amp; TypeScript
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                Modern Web Architecture
              </div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="group p-5 rounded-3xl bg-white/85 dark:bg-slate-800/65 border border-slate-200/80 dark:border-slate-700/60 hover:border-cyan-500/50 dark:hover:border-cyan-500/50 shadow-md hover:shadow-xl hover:shadow-cyan-500/10 backdrop-blur-xl transition-all duration-300 flex items-center gap-4 cursor-default"
          >
            <div className="p-3.5 rounded-2xl bg-cyan-500/10 dark:bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-slate-900 dark:text-slate-100 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                Digital Marketing
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                Content, CRO &amp; SEO
              </div>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="group p-5 rounded-3xl bg-white/85 dark:bg-slate-800/65 border border-slate-200/80 dark:border-slate-700/60 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 shadow-md hover:shadow-xl hover:shadow-indigo-500/10 backdrop-blur-xl transition-all duration-300 flex items-center gap-4 cursor-default"
          >
            <div className="p-3.5 rounded-2xl bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                Real-Time Systems
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                High Performance &amp; Speed
              </div>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
