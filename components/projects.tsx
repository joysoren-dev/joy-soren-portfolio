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
  Globe,
  Server,
} from "lucide-react";
import { projectsData } from "@/data/portfolio-data";

export default function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-28 relative">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="gloss-card inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 dark:bg-emerald-400/15 border border-emerald-500/25 dark:border-emerald-400/30 text-emerald-800 dark:text-emerald-300 text-xs font-mono uppercase tracking-wider mb-3 font-bold">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Case Studies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            Engineered For Impact
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl font-medium">
            Real-world full-stack web applications designed for scale, search
            engine discovery, and immediate user conversion.
          </p>
        </div>

        {/* Medium/Large 2-Column Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="gloss-card rounded-3xl p-5 sm:p-7 bg-white/90 dark:bg-slate-900/75 border border-slate-200/85 dark:border-slate-700/70 backdrop-blur-xl shadow-lg dark:shadow-2xl flex flex-col justify-between"
            >
              <div className="flex flex-col space-y-4">
                {/* Browser Preview Frame */}
                <div className="group/frame relative rounded-2xl overflow-hidden border border-slate-300/90 dark:border-slate-700/80 bg-slate-950 text-slate-100 shadow-lg transition-all duration-300 hover:shadow-emerald-500/20">
                  <div className="bg-slate-950 px-3.5 py-2.5 border-b border-slate-800 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
                    </div>

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/90 border border-slate-800 text-[11px] font-mono text-slate-300 hover:text-white max-w-[230px] truncate transition-colors"
                    >
                      <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
                      <span className="truncate">{project.previewUrl}</span>
                    </a>

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Open Live Site"
                      className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors shrink-0"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/img relative block overflow-hidden bg-slate-900 aspect-[16/10] cursor-pointer"
                  >
                    <Image
                      src={project.image}
                      alt={`${project.name} Application Preview`}
                      width={1280}
                      height={800}
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover/img:scale-105"
                      priority={index === 0}
                    />

                    <div className="absolute inset-0 bg-slate-950/45 opacity-0 group-hover/img:opacity-100 backdrop-blur-[2px] transition-opacity duration-300 flex items-center justify-center">
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 dark:bg-emerald-400 text-white dark:text-slate-950 text-xs font-bold shadow-xl transition-transform duration-300">
                        <Globe className="w-4 h-4" />
                        <span>Launch Live App</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="absolute bottom-2.5 left-2.5 z-10">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/85 border border-white/10 backdrop-blur-md text-[10px] font-mono text-slate-200">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                        </span>
                        <span>Live Preview</span>
                      </div>
                    </div>
                  </a>
                </div>

                {/* Category & Title */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 dark:bg-emerald-400/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/20 dark:border-emerald-400/25 font-semibold">
                      {project.category}
                    </span>
                    {project.bengaliName && (
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-teal-500/10 dark:bg-teal-400/15 text-teal-800 dark:text-teal-300 border border-teal-500/25">
                        {project.bengaliName}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
                    {project.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    {project.tagline}
                  </p>
                </div>

                {/* Overview */}
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {project.overview}
                </p>

                {/* Key Highlights */}
                <div className="space-y-1.5">
                  {project.highlights.map((bullet, bIdx) => (
                    <div
                      key={bIdx}
                      className="flex items-start gap-2 text-xs text-slate-800 dark:text-slate-200"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>

                {/* Architecture Note */}
                <div className="p-3.5 rounded-2xl bg-slate-100/80 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/70">
                  <div className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400 uppercase tracking-wider font-bold mb-1 flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5" />
                    <span>Architecture Notes</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.architectureNotes}
                  </p>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/70"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Links & Stats */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 mt-5 border-t border-slate-200/80 dark:border-slate-700/80">
                <div className="flex flex-wrap items-center gap-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 hover:opacity-90 transition-opacity shadow-sm"
                    >
                      <FolderGit2 className="w-3.5 h-3.5" />
                      <span>Client</span>
                    </a>
                  )}

                  {project.serverGithub && (
                    <a
                      href={project.serverGithub}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-800 text-slate-100 border border-slate-700 hover:opacity-90 transition-opacity shadow-sm"
                    >
                      <Server className="w-3.5 h-3.5" />
                      <span>Server</span>
                    </a>
                  )}

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gloss-sheen-sweep inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white dark:text-slate-950 bg-emerald-600 hover:bg-emerald-500 dark:bg-emerald-400 dark:hover:bg-emerald-300 shadow-md shadow-emerald-500/20 transition-all"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  {project.stats.map((s, idx) => (
                    <div key={idx} className="text-right">
                      <span className="block text-[9px] text-slate-500 dark:text-slate-400 uppercase font-mono">
                        {s.label}
                      </span>
                      <span className="text-xs font-bold text-slate-900 dark:text-slate-100 font-mono">
                        {s.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
