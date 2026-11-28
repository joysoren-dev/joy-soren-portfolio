"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Database,
  TrendingUp,
  Wrench,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { skillCategoriesData } from "@/data/portfolio-data";
import GithubGraph from "./github-graph";

const iconMap = {
  Code2: Code2,
  Database: Database,
  TrendingUp: TrendingUp,
  Wrench: Wrench,
};

export default function SkillsMatrix() {
  return (
    <section id="skills" className="py-20 sm:py-28 relative">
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
            <Sparkles className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            Skills &amp; Engineering Matrix
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl font-medium">
            A balanced spectrum combining modern full-stack development with
            technical search engine optimization and user conversion
            architecture.
          </p>
        </motion.div>

        {/* 4 Categorized Bento Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {skillCategoriesData.map((category, idx) => {
            const Icon = iconMap[category.iconName] || Code2;
            const isSpecial = category.isGrowthSpecial;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className={`gloss-card relative rounded-3xl p-7 flex flex-col justify-between transition-all duration-300 backdrop-blur-xl ${
                  isSpecial
                    ? "bg-white/95 dark:bg-slate-900/85 border-2 border-emerald-500/50 dark:border-emerald-400/45 shadow-xl shadow-emerald-500/10"
                    : "bg-white/90 dark:bg-slate-900/75 border border-slate-200/85 dark:border-slate-700/70 shadow-lg dark:shadow-2xl hover:shadow-xl hover:border-emerald-500/35 dark:hover:border-emerald-400/35"
                }`}
              >
                {isSpecial && (
                  <div className="absolute top-0 right-0 overflow-hidden w-36 h-36 rounded-tr-3xl pointer-events-none">
                    <div className="absolute top-6 right-[-32px] w-36 transform rotate-45 bg-emerald-600 dark:bg-emerald-400 text-white dark:text-slate-950 text-[10px] font-bold font-mono py-1 text-center shadow-md">
                      GROWTH &bull; SEO
                    </div>
                  </div>
                )}

                <div>
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-3 rounded-2xl ${
                          isSpecial
                            ? "bg-emerald-500/15 dark:bg-emerald-400/15 text-emerald-700 dark:text-emerald-400"
                            : "bg-emerald-500/10 dark:bg-emerald-400/15 text-emerald-700 dark:text-emerald-400"
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-slate-50">
                          {category.title}
                        </h3>
                        <span className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
                          {category.badge}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                    {category.description}
                  </p>

                  {/* Skills List with Animated Level Bars */}
                  <div className="space-y-3.5">
                    {category.skills.map((item) => (
                      <div key={item.name} className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            <span>{item.name}</span>
                          </span>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono font-medium text-right">
                            {item.note}
                          </span>
                        </div>

                        <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${item.level}%` }}
                            viewport={{ once: true, amount: "some" }}
                            transition={{ duration: 0.7, ease: "easeOut" }}
                            className="h-full rounded-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-400 dark:from-emerald-400 dark:to-teal-300"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer Metric Highlight */}
                <div className="pt-6 mt-6 border-t border-slate-200/80 dark:border-slate-700/80 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono text-[11px] font-semibold">
                    Production Validated
                  </span>
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">
                    High Competency
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* GitHub Contribution Activity Grid */}
        <GithubGraph />
      </div>
    </section>
  );
}
