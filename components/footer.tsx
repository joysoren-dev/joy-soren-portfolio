"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { personalInfo, socialLinks } from "@/data/portfolio-data";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/80 backdrop-blur-xl transition-colors">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-12 border-b border-slate-200/80 dark:border-slate-800/80">
          
          {/* Brand & Value statement (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <div className="flex items-center">
                <Image
                  src="/logo.png"
                  alt="Joy Soren Signature Logo"
                  width={140}
                  height={48}
                  className="h-11 md:h-12 w-auto object-contain filter drop-shadow-sm dark:drop-shadow-[0_0_8px_rgba(244,63,94,0.35)]"
                />
              </div>
            </Link>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed">
              Full-Stack Developer &amp; Digital Marketer bridging resilient Next.js engineering with Digital Marketing, Technical SEO, and Conversion Rate Optimization.
            </p>
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
              {personalInfo.location} &bull; UTC+6
            </div>
          </div>

          {/* Quick Nav Links (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-900 dark:text-slate-100 font-bold">
              Navigation
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a href="#about" className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors">
                  About Joy
                </a>
              </li>
              <li>
                <a href="#journey" className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors">
                  Career Trajectory
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors">
                  Skills Matrix
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors">
                  Featured Projects
                </a>
              </li>
              <li>
                <a href="#terminal" className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors">
                  Interactive CLI
                </a>
              </li>
              <li>
                <a href="#blogs" className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors">
                  Case Studies
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors">
                  Contact Coordinates
                </a>
              </li>
            </ul>
          </div>

          {/* Social Connect & Back to top (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-900 dark:text-slate-100 font-bold">
              Direct Channels
            </div>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map((item) => {
                const Icon = item.Icon;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80 transition-colors"
                    aria-label={item.label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-200/80 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Static Copyright notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400 font-mono">
          <div>
            &copy; 2026 Joy Soren. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            <span>Built with Next.js, TypeScript, Tailwind CSS &amp; Framer Motion</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
