"use client";

import { motion } from "framer-motion";
import { 
  Code2, 
  Database, 
  TrendingUp, 
  Wrench, 
  Sparkles, 
  CheckCircle2, 
  ArrowUpRight 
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
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 dark:bg-sky-500/15 border border-sky-500/20 dark:border-sky-500/30 text-sky-700 dark:text-sky-300 text-xs font-mono uppercase tracking-wider mb-3 font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            Skills &amp; Engineering Matrix
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl font-medium">
            A balanced spectrum combining modern full-stack development with technical search engine optimization and user conversion architecture.
          </p>
        </div>

        {/* 4 Categorized Bento Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {skillCategoriesData.map((category) => {
            const Icon = iconMap[category.iconName] || Code2;
            const isSpecial = category.isGrowthSpecial;

            return (
              <motion.div
                key={category.title}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.25 }}
                className={`relative rounded-3xl p-7 flex flex-col justify-between transition-all duration-300 backdrop-blur-xl ${
                  isSpecial
                    ? "bg-white/95 dark:bg-slate-800/80 border-2 border-cyan-500/50 dark:border-cyan-500/40 shadow-xl shadow-cyan-500/10 dark:shadow-cyan-950/20"
                    : "bg-white/85 dark:bg-slate-800/65 border border-slate-200/80 dark:border-slate-700/60 shadow-lg dark:shadow-2xl hover:shadow-xl hover:border-sky-500/30 dark:hover:border-sky-400/30"
                }`}
              >
                {/* Special Unfair Advantage Corner Ribbon for Growth card */}
                {isSpecial && (
                  <div className="absolute top-0 right-0 overflow-hidden w-36 h-36 rounded-tr-3xl pointer-events-none">
                    <div className="absolute top-6 right-[-32px] w-36 transform rotate-45 bg-cyan-600 dark:bg-cyan-500 text-white text-[10px] font-bold font-mono py-1 text-center shadow-md">
                      GROWTH &bull; CRO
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
                            ? "bg-cyan-500/15 text-cyan-700 dark:text-cyan-400"
                            : "bg-sky-500/10 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400"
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

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed font-normal">
                    {category.description}
                  </p>

                  {/* Skills List with Level Bars */}
                  <div className="space-y-3.5">
                    {category.skills.map((item) => (
                      <div key={item.name} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-slate-900 dark:text-slate-200 flex items-center gap-1.5">
                            <CheckCircle2
                              className={`w-3.5 h-3.5 ${
                                isSpecial ? "text-cyan-600 dark:text-cyan-400" : "text-sky-600 dark:text-sky-400"
                              }`}
                            />
                            {item.name}
                          </span>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono font-medium">
                            {item.note}
                          </span>
                        </div>

                        {/* Visual Progress Bar */}
                        <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                          <div
                            style={{ width: `${item.level}%` }}
                            className={`h-full rounded-full transition-all duration-500 ${
                              isSpecial
                                ? "bg-gradient-to-r from-cyan-500 to-sky-400"
                                : "bg-gradient-to-r from-sky-600 to-indigo-500 dark:from-sky-500 dark:to-indigo-400"
                            }`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer Metric Highlight */}
                <div className="pt-6 mt-6 border-t border-slate-200/80 dark:border-slate-700/80 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono text-[11px] font-semibold">Production Validated</span>
                  <span
                    className={`font-bold ${
                      isSpecial
                        ? "text-cyan-700 dark:text-cyan-400"
                        : "text-sky-600 dark:text-sky-400"
                    }`}
                  >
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
