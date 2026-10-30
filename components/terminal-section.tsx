"use client";

import { useState, useRef, useEffect } from "react";
import { 
  Terminal as TerminalIcon, 
  CornerDownLeft, 
  RotateCcw, 
  Copy, 
  Check, 
  ExternalLink,
  Sparkles,
  Command,
  Maximize2
} from "lucide-react";
import { personalInfo, journeyMilestones, skillCategoriesData, socialLinks, projectsData } from "@/data/portfolio-data";

interface TerminalEntry {
  command: string;
  type: "skills" | "contact" | "journey" | "projects" | "help" | "error" | "clear" | "system";
  data?: any;
  timestamp: string;
}

export default function TerminalSection() {
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      command: "welcome",
      type: "system",
      timestamp: "18:50:00",
    },
  ]);
  const [copiedItem, setCopiedItem] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const runCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase();
    const now = "18:52:10";

    if (!trimmed) return;

    if (trimmed === "clear") {
      setHistory([]);
      setInputVal("");
      return;
    }

    let type: TerminalEntry["type"] = "error";
    let data: any = null;

    if (trimmed === "joy --skills" || trimmed === "skills") {
      type = "skills";
      data = skillCategoriesData;
    } else if (trimmed === "joy --contact" || trimmed === "contact") {
      type = "contact";
      data = socialLinks;
    } else if (trimmed === "joy --journey" || trimmed === "journey") {
      type = "journey";
      data = journeyMilestones;
    } else if (trimmed === "joy --projects" || trimmed === "projects") {
      type = "projects";
      data = projectsData;
    } else if (trimmed === "help" || trimmed === "joy --help" || trimmed === "joy") {
      type = "help";
    } else {
      type = "error";
      data = `Command not recognized: '${trimmed}'. Available: joy --skills, joy --contact, joy --journey, joy --projects, clear`;
    }

    setHistory((prev) => [
      ...prev,
      {
        command: cmdStr,
        type,
        data,
        timestamp: now,
      },
    ]);
    setInputVal("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(inputVal);
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(id);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  return (
    <section id="terminal" className="py-16 sm:py-24 relative">
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 dark:bg-sky-500/15 border border-sky-500/20 dark:border-sky-500/30 text-sky-700 dark:text-sky-300 text-xs font-mono uppercase tracking-wider mb-3 font-bold">
            <TerminalIcon className="w-3.5 h-3.5" />
            <span>Developer Console</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            Meet Joy in CLI
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-lg font-medium">
            Prefer the command line? Run interactive commands or click quick action tags below to query Joy&apos;s stack, background, and contact endpoints.
          </p>

          {/* Quick Click Command Tags */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-5">
            {[
              { label: "joy --projects", desc: "Live Demos" },
              { label: "joy --skills", desc: "Tech Stack" },
              { label: "joy --contact", desc: "Coordinates" },
              { label: "joy --journey", desc: "Milestones" },
              { label: "clear", desc: "Clear Screen" },
            ].map((btn) => (
              <button
                key={btn.label}
                type="button"
                onClick={() => runCommand(btn.label)}
                className="group flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-mono text-xs bg-white dark:bg-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200/90 dark:border-slate-700 transition-all cursor-pointer shadow-sm hover:scale-[1.02]"
              >
                <span className="text-sky-600 dark:text-sky-400 font-bold">$ {btn.label}</span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 hidden sm:inline">({btn.desc})</span>
              </button>
            ))}
          </div>
        </div>

        {/* macOS Style Terminal Window */}
        <div className="rounded-2xl overflow-hidden border border-slate-300/80 dark:border-slate-700/90 bg-slate-950 text-slate-100 shadow-2xl font-mono text-xs sm:text-sm">
          
          {/* Top Titlebar */}
          <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/90 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/90 inline-block" />
              <span className="w-3 h-3 rounded-full bg-sky-400/90 inline-block" />
              <span className="ml-2 text-xs text-slate-400 font-sans hidden sm:inline">
                joy@macbook-pro: ~ (zsh)
              </span>
            </div>
            <div className="flex items-center gap-3 text-slate-400 text-xs">
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                session-active
              </span>
              <button
                type="button"
                onClick={() => runCommand("clear")}
                title="Clear screen"
                className="hover:text-slate-200"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Terminal Output Area */}
          <div 
            onClick={() => inputRef.current?.focus()}
            className="p-4 sm:p-6 min-h-[340px] max-h-[480px] overflow-y-auto space-y-4 bg-slate-950/95"
          >
            {history.map((entry, idx) => (
              <div key={idx} className="space-y-2">
                {entry.command !== "welcome" && (
                  <div className="flex items-center gap-2 text-slate-400">
                    <span className="text-sky-400 font-bold">joy@portfolio:~$</span>
                    <span className="text-slate-100 font-semibold">{entry.command}</span>
                  </div>
                )}

                {/* System Welcome Message */}
                {entry.type === "system" && (
                  <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 leading-relaxed">
                    <p className="text-sky-400 font-bold text-sm">
                      🚀 Welcome to Joy Soren&apos;s Interactive Terminal v2.6.4
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Type <code className="text-amber-300">joy --projects</code>,{" "}
                      <code className="text-amber-300">joy --skills</code>, or{" "}
                      <code className="text-amber-300">joy --contact</code>. Or click the buttons above!
                    </p>
                  </div>
                )}

                {/* Skills Output */}
                {entry.type === "skills" && entry.data && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                    {entry.data.map((cat: any) => (
                      <div key={cat.title} className="p-3 rounded-lg bg-slate-900/90 border border-slate-800">
                        <div className="text-sky-400 font-bold text-xs uppercase tracking-wider mb-2 flex items-center justify-between">
                          <span>{cat.title}</span>
                          <span className="text-[10px] text-slate-500">{cat.badge}</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {cat.skills.map((s: any) => (
                            <span
                              key={s.name}
                              className="px-2 py-0.5 rounded text-[11px] bg-slate-800/80 text-slate-200 border border-slate-700/60"
                            >
                              {s.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Contact Output */}
                {entry.type === "contact" && entry.data && (
                  <div className="space-y-2 p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                    <p className="text-xs text-sky-400 font-bold uppercase tracking-wider">
                      Direct Communication Coordinates:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {entry.data.map((s: any) => (
                        <div
                          key={s.id}
                          className="flex items-center justify-between p-2 rounded bg-slate-800/50 border border-slate-700/50"
                        >
                          <span className="text-slate-400 text-xs font-semibold">{s.label}:</span>
                          <div className="flex items-center gap-2">
                            <span className="text-slate-200 text-xs">{s.display}</span>
                            <button
                              type="button"
                              onClick={() => handleCopy(s.display, s.id)}
                              className="text-slate-400 hover:text-white"
                              title="Copy value"
                            >
                              {copiedItem === s.id ? (
                                <Check className="w-3.5 h-3.5 text-sky-400" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                            {s.href && !s.href.startsWith("mailto:") && (
                              <a
                                href={s.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-slate-400 hover:text-white"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Journey Output */}
                {entry.type === "journey" && entry.data && (
                  <div className="space-y-2.5 p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                    <p className="text-xs text-sky-400 font-bold uppercase tracking-wider">
                      Career Trajectory &amp; Growth Milestones:
                    </p>
                    <div className="space-y-2 pt-1">
                      {entry.data.map((m: any) => (
                        <div key={m.year} className="p-2 rounded bg-slate-800/40 border-l-2 border-sky-500 pl-3">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-slate-100">{m.role}</span>
                            <span className="font-mono text-slate-400">{m.year}</span>
                          </div>
                          <p className="text-[11px] text-slate-400 mt-0.5">{m.organization}</p>
                          <p className="text-[11px] text-slate-300 mt-1">{m.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Projects Output */}
                {entry.type === "projects" && entry.data && (
                  <div className="space-y-2.5 p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                    <p className="text-xs text-sky-400 font-bold uppercase tracking-wider">
                      Featured Engineering Repositories &amp; Live Demos:
                    </p>
                    <div className="space-y-2 pt-1">
                      {entry.data.map((p: any) => (
                        <div
                          key={p.id}
                          className="p-2.5 rounded bg-slate-800/50 border border-slate-700/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-slate-100 text-xs">{p.name}</span>
                              {p.bengaliName && (
                                <span className="text-[10px] text-cyan-400 font-serif">({p.bengaliName})</span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-400 mt-0.5">{p.tagline}</p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <a
                              href={p.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[11px] font-bold text-slate-300 hover:text-white px-2 py-1 rounded bg-slate-700/60 hover:bg-slate-700 transition-colors inline-flex items-center gap-1"
                            >
                              <span>Repo</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                            <a
                              href={p.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[11px] font-bold text-white px-2.5 py-1 rounded bg-sky-600 hover:bg-sky-500 transition-colors inline-flex items-center gap-1"
                            >
                              <span>Live Demo</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Error Output */}
                {entry.type === "error" && (
                  <div className="text-rose-400 text-xs pl-2 border-l border-rose-500/50">
                    {entry.data}
                  </div>
                )}

                {/* Help Output */}
                {entry.type === "help" && (
                  <div className="text-slate-300 text-xs p-2 rounded bg-slate-900 border border-slate-800 space-y-1">
                    <p className="font-bold text-amber-300">Available commands:</p>
                    <p><code className="text-sky-400">joy --projects</code> : Displays Live Demos &amp; GitHub Repositories</p>
                    <p><code className="text-sky-400">joy --skills</code> : Displays Full-Stack &amp; Growth Tech Stack</p>
                    <p><code className="text-sky-400">joy --contact</code> : WhatsApp, Email, Discord, GitHub</p>
                    <p><code className="text-sky-400">joy --journey</code> : Career trajectory from PM to Full-Stack</p>
                    <p><code className="text-sky-400">clear</code> : Clear terminal</p>
                  </div>
                )}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Interactive Input Line */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center px-4 py-3 bg-slate-950 border-t border-slate-800"
          >
            <span className="text-sky-400 font-bold mr-2">joy@portfolio:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Try: joy --skills (or click tags above)..."
              className="flex-1 bg-transparent border-none text-slate-100 placeholder-slate-600 focus:outline-none font-mono text-xs sm:text-sm"
              autoCapitalize="off"
              autoComplete="off"
              spellCheck="false"
            />
            <button
              type="submit"
              className="p-1 rounded text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <CornerDownLeft className="w-4 h-4" />
            </button>
          </form>

        </div>

      </div>
    </section>
  );
}

