"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { 
  FolderGit2, 
  Lock, 
  CheckCircle2, 
  Cpu, 
  ArrowUpRight, 
  ExternalLink,
  Globe
} from "lucide-react";
import { projectsData } from "@/data/portfolio-data";

export default function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-28 relative">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 dark:bg-sky-500/15 border border-sky-500/20 dark:border-sky-500/30 text-sky-700 dark:text-sky-300 text-xs font-mono uppercase tracking-wider mb-3 font-bold">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Case Studies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            Engineered For Impact
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl font-medium">
            Real-world full-stack web applications designed for scale, search engine discovery, and immediate user conversion.
          </p>
        </div>

        {/* Projects Showcase Column */}
        <div className="space-y-16">
          {projectsData.map((project, index) => {
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="rounded-3xl p-6 sm:p-8 lg:p-10 bg-white/85 dark:bg-slate-800/65 border border-slate-200/80 dark:border-slate-700/60 backdrop-blur-xl shadow-xl dark:shadow-2xl overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  
                  {/* Left Column: Project Deep Dive (6 Cols) */}
                  <div className="lg:col-span-6 flex flex-col space-y-4">
                    
                    {/* Badge Category */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono px-3 py-1 rounded-full bg-sky-500/10 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/20 dark:border-sky-500/30 font-bold">
                        {project.category}
                      </span>
                      {project.bengaliName && (
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20 font-serif">
                          {project.bengaliName}
                        </span>
                      )}
                    </div>

                    {/* Name & Tagline */}
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
                        {project.name}
                      </h3>
                      <p className="text-sm font-semibold text-sky-700 dark:text-sky-400 mt-1">
                        {project.tagline}
                      </p>
                    </div>

                    {/* Overview description */}
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                      {project.overview}
                    </p>

                    {/* Key Feature Bullets */}
                    <div className="space-y-2 py-1">
                      {project.highlights.map((bullet, bIdx) => (
                        <div key={bIdx} className="flex items-start gap-2.5 text-xs text-slate-800 dark:text-slate-300 font-medium">
                          <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </div>
                      ))}
                    </div>

                    {/* Architecture Notes */}
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-700/80">
                      <div className="text-[11px] font-mono text-sky-700 dark:text-sky-400 uppercase tracking-wider font-bold mb-1 flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5" />
                        <span>Architectural Highlights</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {project.architectureNotes}
                      </p>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-600/60"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action Links & Stats */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200/80 dark:border-slate-700/80">
                      <div className="flex items-center gap-3">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 hover:opacity-90 transition-opacity shadow-sm"
                        >
                          <FolderGit2 className="w-4 h-4" />
                          <span>View Source Code</span>
                        </a>

                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-sky-600 hover:bg-sky-500 shadow-md shadow-sky-500/25 transition-all"
                        >
                          <span>Live Preview</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </div>

                      {/* Stat chips */}
                      <div className="flex items-center gap-3">
                        {project.stats.map((s, idx) => (
                          <div key={idx} className="text-right">
                            <span className="block text-[10px] text-slate-500 dark:text-slate-400 uppercase font-mono font-medium">
                              {s.label}
                            </span>
                            <span className="text-xs font-bold text-slate-900 dark:text-slate-200 font-mono">
                              {s.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Right Column: High-Fidelity Browser Mock Window Frame with Real Screenshot (6 Cols) */}
                  <div className="lg:col-span-6">
                    <div className="group/frame relative rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700/80 bg-slate-950 text-slate-100 shadow-2xl transition-all duration-300 hover:shadow-sky-500/20">
                      
                      {/* Browser Titlebar with Traffic Lights & Glass Address Bar */}
                      <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-1.5">
                          <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
                          <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
                          <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
                        </div>

                        {/* Glassmorphism Address Bar */}
                        <div className="flex-1 flex items-center justify-center">
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-900/90 border border-slate-800 text-[11px] font-mono text-slate-300 hover:text-white w-full max-w-xs justify-center transition-colors"
                          >
                            <Lock className="w-3 h-3 text-sky-400" />
                            <span className="truncate">{project.previewUrl}</span>
                          </a>
                        </div>

                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Open Live Site"
                          className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      {/* Genuine Project Preview Screenshot Frame */}
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/img relative block overflow-hidden bg-slate-900 aspect-[16/10] cursor-pointer"
                      >
                        <Image
                          src={project.image}
                          alt={`${project.name} Real Application Preview`}
                          width={1280}
                          height={800}
                          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover/img:scale-105"
                          priority={index === 0}
                        />

                        {/* Hover Overlay with Quick Launch Badge */}
                        <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/img:opacity-100 backdrop-blur-[2px] transition-opacity duration-300 flex items-center justify-center">
                          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold shadow-xl shadow-sky-600/30 transform translate-y-2 group-hover/img:translate-y-0 transition-transform duration-300">
                            <Globe className="w-4 h-4" />
                            <span>Launch Live Application</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </div>
                        </div>

                        {/* Bottom Live Ping Badge */}
                        <div className="absolute bottom-3 left-3 z-10">
                          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-950/80 border border-white/10 backdrop-blur-md text-[10px] font-mono text-slate-300">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                            </span>
                            <span>Live on Vercel</span>
                          </div>
                        </div>
                      </a>

                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
