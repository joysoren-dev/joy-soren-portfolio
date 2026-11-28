"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GitBranch, Flame, ExternalLink } from "lucide-react";
import { personalInfo } from "@/data/portfolio-data";

const generateContributionData = () => {
  const weeks = [];
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  for (let w = 0; w < 48; w++) {
    const days = [];
    for (let d = 0; d < 7; d++) {
      const pseudoRandom = Math.sin(w * 7 + d + 42) * 10000;
      const seed = pseudoRandom - Math.floor(pseudoRandom);

      let level = 0;
      let count = 0;
      if (seed > 0.8) {
        level = 4;
        count = Math.floor(seed * 10) + 5;
      } else if (seed > 0.6) {
        level = 3;
        count = Math.floor(seed * 6) + 3;
      } else if (seed > 0.35) {
        level = 2;
        count = Math.floor(seed * 4) + 1;
      } else if (seed > 0.15) {
        level = 1;
        count = 1;
      }

      days.push({
        dayIndex: d,
        level,
        count,
        date: `Week ${w + 1}, ${daysOfWeek[d]}`,
      });
    }
    weeks.push(days);
  }
  return weeks;
};

const contributionWeeks = generateContributionData();

export default function GithubGraph() {
  const [hoveredCell, setHoveredCell] = useState<{
    count: number;
    date: string;
  } | null>(null);

  const getLevelColor = (level: number) => {
    switch (level) {
      case 1:
        return "bg-emerald-500/25 dark:bg-emerald-500/25 border border-emerald-500/20";
      case 2:
        return "bg-emerald-500/50 dark:bg-emerald-500/50 border border-emerald-500/35";
      case 3:
        return "bg-emerald-600/80 dark:bg-emerald-400/80 border border-emerald-500/60";
      case 4:
        return "bg-emerald-500 dark:bg-emerald-400 border border-emerald-300 shadow-[0_0_8px_rgba(16,185,129,0.45)]";
      default:
        return "bg-slate-200/90 dark:bg-slate-800/90 border border-transparent";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.5 }}
      className="gloss-card mt-12 p-6 sm:p-8 rounded-3xl bg-white/90 dark:bg-slate-900/75 border border-slate-200/85 dark:border-slate-700/70 backdrop-blur-xl shadow-lg dark:shadow-2xl"
    >
      {/* Top Header & Stats */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200/80 dark:border-slate-700/80">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-emerald-500/10 dark:bg-emerald-400/15 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400">
            <GitBranch className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
                GitHub Contribution Activity
              </h4>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 dark:bg-emerald-400/15 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-500/25">
                2026 Commit Velocity
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              Continuous daily push cadence across Next.js, APIs, and client
              architectures
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Total Commits
            </div>
            <div className="text-base font-bold font-mono text-slate-900 dark:text-slate-100">
              1,248+ in 2026
            </div>
          </div>
          <div className="text-right hidden sm:block">
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Current Streak
            </div>
            <div className="text-base font-bold font-mono text-emerald-700 dark:text-emerald-400 flex items-center gap-1 justify-end">
              <Flame className="w-4 h-4 fill-emerald-500 text-emerald-500" />
              <span>48 Days</span>
            </div>
          </div>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="gloss-sheen-sweep inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white dark:bg-emerald-400 dark:text-slate-950 hover:bg-emerald-500 dark:hover:bg-emerald-300 transition-colors shadow-md shadow-emerald-500/20"
          >
            <span>GitHub Profile</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Contribution Grid Container */}
      <div className="pt-6 overflow-x-auto pb-2">
        <div className="min-w-[680px]">
          <div className="flex gap-1.5">
            {contributionWeeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-1.5">
                {week.map((day, dIdx) => (
                  <div
                    key={dIdx}
                    onMouseEnter={() =>
                      setHoveredCell({ count: day.count, date: day.date })
                    }
                    onMouseLeave={() => setHoveredCell(null)}
                    className={`w-3 h-3 rounded-[3px] transition-transform duration-150 hover:scale-125 cursor-pointer ${getLevelColor(
                      day.level,
                    )}`}
                  />
                ))}
              </div>
            ))}
          </div>

          {/* Bottom Legend & Tooltip Status */}
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 pt-4 mt-2 border-t border-slate-200/70 dark:border-slate-700/70">
            <div className="font-mono text-[11px]">
              {hoveredCell ? (
                <span className="text-slate-900 dark:text-slate-100 font-bold">
                  {hoveredCell.count === 0
                    ? "No contributions"
                    : `${hoveredCell.count} contribution${
                        hoveredCell.count > 1 ? "s" : ""
                      }`}{" "}
                  on {hoveredCell.date}
                </span>
              ) : (
                <span>Hover any cell to inspect daily commit density</span>
              )}
            </div>

            <div className="flex items-center gap-1.5 text-[11px]">
              <span>Less</span>
              <div className="w-2.5 h-2.5 rounded-[2px] bg-slate-200 dark:bg-slate-800" />
              <div className="w-2.5 h-2.5 rounded-[2px] bg-emerald-500/25" />
              <div className="w-2.5 h-2.5 rounded-[2px] bg-emerald-500/50" />
              <div className="w-2.5 h-2.5 rounded-[2px] bg-emerald-600/80 dark:bg-emerald-400/80" />
              <div className="w-2.5 h-2.5 rounded-[2px] bg-emerald-500 dark:bg-emerald-400" />
              <span>More</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
