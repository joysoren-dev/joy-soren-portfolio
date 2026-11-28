"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Code,
  TrendingUp,
  Building2,
  Compass,
  Zap,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { journeyMilestones } from "@/data/portfolio-data";

export default function AboutJourney() {
  const [selectedMilestone, setSelectedMilestone] = useState<number>(0);

  return (
    <section id="journey" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Ambient Emerald Glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center mb-16"
        >
          <div className="gloss-card inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 dark:bg-emerald-400/15 border border-emerald-500/25 dark:border-emerald-400/30 text-emerald-800 dark:text-emerald-300 text-xs font-mono uppercase tracking-wider mb-3 font-bold">
            <Compass className="w-3.5 h-3.5" />
            <span>The Evolution</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            About &amp; Career Trajectory
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl font-medium">
            From managing high-stakes construction and operations in real
            estate, to leading performance digital marketing campaigns, to
            engineering scalable full-stack applications.
          </p>
        </motion.div>

        {/* Top 3 Core Metrics Bento Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.05 }}
            whileHover={{ y: -5, scale: 1.01 }}
            className="gloss-card p-6 rounded-3xl bg-white/90 dark:bg-slate-900/75 border border-slate-200/85 dark:border-slate-700/70 shadow-lg dark:shadow-2xl backdrop-blur-xl relative overflow-hidden group"
          >
            <div className="p-3 rounded-2xl bg-emerald-500/10 dark:bg-emerald-400/15 text-emerald-700 dark:text-emerald-400 w-fit mb-4 group-hover:scale-105 transition-transform">
              <Zap className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black font-mono text-slate-900 dark:text-slate-50 mb-1">
              100%
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-2">
              Commitment to Performance
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Sub-second initial paint times, zero layout shifts, and clean
              modular code architectures that withstand heavy real-world usage.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.12 }}
            whileHover={{ y: -5, scale: 1.01 }}
            className="gloss-card p-6 rounded-3xl bg-white/90 dark:bg-slate-900/75 border border-emerald-500/40 dark:border-emerald-400/35 shadow-lg dark:shadow-2xl backdrop-blur-xl relative overflow-hidden group"
          >
            <div className="p-3 rounded-2xl bg-emerald-500/15 dark:bg-emerald-400/15 text-emerald-700 dark:text-emerald-400 w-fit mb-4 group-hover:scale-105 transition-transform">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black font-mono text-emerald-700 dark:text-emerald-400 mb-1">
              SEO-First
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-2">
              Code &amp; Search Structure
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Every route is structured for indexability, rich metadata cards,
              JSON-LD microdata, and Core Web Vitals optimization out of the
              box.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.18 }}
            whileHover={{ y: -5, scale: 1.01 }}
            className="gloss-card p-6 rounded-3xl bg-white/90 dark:bg-slate-900/75 border border-slate-200/85 dark:border-slate-700/70 shadow-lg dark:shadow-2xl backdrop-blur-xl relative overflow-hidden group"
          >
            <div className="p-3 rounded-2xl bg-teal-500/10 dark:bg-teal-400/15 text-teal-700 dark:text-teal-400 w-fit mb-4 group-hover:scale-105 transition-transform">
              <Code className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black font-mono text-teal-700 dark:text-teal-400 mb-1">
              Scalable
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-2">
              Database Architecture
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              MongoDB schemas backed by Mongoose validation, Better Auth RBAC
              sessions, and RESTful contract design for resilient data
              pipelines.
            </p>
          </motion.div>
        </div>

        {/* Interactive Bento Timeline & Deep-Dive */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Timeline Nodes Selector (Left 5 Cols) */}
          <div className="lg:col-span-5 flex flex-col space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 px-1 mb-1 font-bold">
              Career Evolution Steps:
            </h3>

            {journeyMilestones.map((m, idx) => {
              const isActive = selectedMilestone === idx;
              return (
                <motion.button
                  key={m.year}
                  type="button"
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setSelectedMilestone(idx)}
                  className={`text-left p-4 rounded-2xl transition-all duration-300 border flex items-start gap-4 cursor-pointer w-full ${
                    isActive
                      ? "bg-white dark:bg-slate-800/95 border-emerald-500/60 dark:border-emerald-400/60 shadow-lg shadow-emerald-500/10"
                      : "bg-white/70 dark:bg-slate-900/50 border-slate-200/80 dark:border-slate-800/70 hover:bg-white dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  <div
                    className={`p-2.5 rounded-xl shrink-0 mt-0.5 transition-colors ${
                      isActive
                        ? "bg-emerald-600 dark:bg-emerald-400 text-white dark:text-slate-950 shadow-md shadow-emerald-500/25"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    {m.category === "engineering" ? (
                      <Code className="w-4 h-4" />
                    ) : m.category === "growth" ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <Building2 className="w-4 h-4" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                        {m.year}
                      </span>
                      {m.metrics && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 dark:bg-emerald-400/15 text-emerald-800 dark:text-emerald-300">
                          {m.metrics}
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate mt-0.5">
                      {m.role}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 truncate">
                      {m.organization}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Deep-Dive Active Card (Right 7 Cols) */}
          <div className="lg:col-span-7">
            <motion.div
              key={selectedMilestone}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="gloss-card p-8 rounded-3xl bg-white/90 dark:bg-slate-900/80 border border-slate-200/85 dark:border-slate-700/70 shadow-xl dark:shadow-2xl backdrop-blur-xl relative overflow-hidden"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-slate-200/80 dark:border-slate-700/80">
                <div>
                  <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                    Milestone Year: {journeyMilestones[selectedMilestone].year}
                  </span>
                  <h4 className="text-2xl font-bold text-slate-900 dark:text-slate-50 mt-1">
                    {journeyMilestones[selectedMilestone].role}
                  </h4>
                  <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 mt-0.5">
                    {journeyMilestones[selectedMilestone].organization}
                  </p>
                </div>
              </div>

              <div className="py-6 space-y-4">
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  {journeyMilestones[selectedMilestone].description}
                </p>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2.5 font-bold">
                    Core Skills &amp; Systems Deployed:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {journeyMilestones[selectedMilestone].skillsLearned.map(
                      (skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-sm"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span>{skill}</span>
                        </span>
                      ),
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/80 dark:border-slate-700/80 flex items-center justify-between">
                <span className="text-xs text-slate-600 dark:text-slate-400 italic font-medium">
                  &ldquo;Engineering code with commercial business
                  context.&rdquo;
                </span>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
                >
                  <span>Discuss a project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
