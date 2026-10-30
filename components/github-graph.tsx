"use client";

import { useState } from "react";
import { GitBranch, Flame, ExternalLink } from "lucide-react";
import { personalInfo } from "@/data/portfolio-data";

// Generate 48 weeks of mock daily contributions with realistic distribution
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
  const [hoveredCell, setHoveredCell] = useState<{ count: number; date: string } | null>(null);

  const getLevelColor = (level: number) => {
    switch (level) {
      case 1:
        return "bg-sky-500/30 border border-sky-500/20";
      case 2:
        return "bg-sky-500/60 border border-sky-500/40";
      case 3:
        return "bg-sky-500/85 border border-sky-500/70";
      case 4:
        return "bg-sky-400 border border-sky-300 shadow-[0_0_8px_rgba(56,189,248,0.5)]";
      default:
        return "bg-slate-200 dark:bg-slate-700/80 border border-transparent";
    }
  };

  return (
    <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-white/85 dark:bg-slate-800/65 border border-slate-200/80 dark:border-slate-700/60 backdrop-blur-xl shadow-lg dark:shadow-2xl">
      
      {/* Top Header & Stats */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200/80 dark:border-slate-700/80">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-sky-500/10 dark:bg-sky-500/15 border border-sky-500/20 text-sky-700 dark:text-sky-400">
            <GitBranch className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
                GitHub Contribution Activity
              </h4>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-700 dark:text-sky-400 font-bold border border-sky-500/20">
                2026 Commit Velocity
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Continuous daily push cadence across Next.js, APIs, and client architectures
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Total Commits</div>
            <div className="text-base font-bold font-mono text-slate-900 dark:text-slate-100">
              1,248+ in 2026
            </div>
          </div>
          <div className="text-right hidden sm:block">
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Current Streak</div>
            <div className="text-base font-bold font-mono text-sky-600 dark:text-sky-400 flex items-center gap-1 justify-end">
              <Flame className="w-4 h-4 fill-sky-500" />
              <span>48 Days</span>
            </div>
          </div>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950 hover:bg-sky-500 dark:hover:bg-sky-400 transition-colors shadow-sm"
          >
            <span>GitHub Profile</span>
            <ExternalLink className="w-3 h-3" />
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
                    onMouseEnter={() => setHoveredCell({ count: day.count, date: day.date })}
                    onMouseLeave={() => setHoveredCell(null)}
                    className={`w-3 h-3 rounded-[3px] transition-transform duration-150 hover:scale-125 cursor-pointer ${getLevelColor(
                      day.level
                    )}`}
                  />
                ))}
              </div>
            ))}
          </div>

          {/* Bottom legend & Tooltip Status */}
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 pt-4 mt-2 border-t border-slate-200/60 dark:border-slate-700/60">
            <div className="font-mono text-[11px]">
              {hoveredCell ? (
                <span className="text-slate-900 dark:text-slate-100 font-bold">
                  {hoveredCell.count === 0 ? "No contributions" : `${hoveredCell.count} contribution${hoveredCell.count > 1 ? "s" : ""}`} on {hoveredCell.date}
                </span>
              ) : (
                <span>Hover any cell to inspect daily commit density</span>
              )}
            </div>

            <div className="flex items-center gap-1.5 text-[11px]">
              <span>Less</span>
              <div className="w-2.5 h-2.5 rounded-[2px] bg-slate-200 dark:bg-slate-700" />
              <div className="w-2.5 h-2.5 rounded-[2px] bg-sky-500/30" />
              <div className="w-2.5 h-2.5 rounded-[2px] bg-sky-500/60" />
              <div className="w-2.5 h-2.5 rounded-[2px] bg-sky-500/85" />
              <div className="w-2.5 h-2.5 rounded-[2px] bg-sky-400" />
              <span>More</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
