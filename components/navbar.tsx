"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageSquare, Download } from "lucide-react";
import { personalInfo } from "@/data/portfolio-data";
import ThemeToggle from "@/components/theme-toggle";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Journey", href: "#journey" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Terminal", href: "#terminal" },
  { name: "Insights", href: "#blogs" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDownloadCV = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    try {
      const res = await fetch("/resume.pdf", { method: "HEAD" });
      if (!res.ok) {
        e.preventDefault();
        window.location.href = `mailto:${personalInfo.email}?subject=Request%20for%20Joy%20Soren%20CV%20/%20Resume`;
      }
    } catch {
      e.preventDefault();
      window.location.href = `mailto:${personalInfo.email}?subject=Request%20for%20Joy%20Soren%20CV%20/%20Resume`;
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-3 sm:pt-4 transition-all duration-300">
      <nav
        aria-label="Main Navigation"
        className={`w-full max-w-6xl overflow-hidden transition-all duration-300 rounded-2xl ${
          scrolled
            ? "glass-nav shadow-lg shadow-black/5 dark:shadow-emerald-950/30 py-2 px-3.5 sm:px-5"
            : "glass-nav py-2.5 px-3.5 sm:px-5 shadow-sm"
        }`}
      >
        <div className="flex items-center justify-between gap-2 lg:gap-4 min-w-0">
          {/* Prominent Logo + Vertical Divider + Stacked Roles */}
          <Link
            href="/"
            className="flex items-center gap-3 shrink-0 group focus:outline-none"
            aria-label="Joy Soren - Home"
          >
            <div className="flex items-center py-0.5 rounded-xl transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo.png"
                alt="Joy Soren Signature Logo"
                width={240}
                height={80}
                priority
                className="h-14 sm:h-16 md:h-[70px] w-auto max-w-[175px] sm:max-w-[205px] object-contain filter drop-shadow-sm dark:drop-shadow-[0_0_12px_rgba(16,185,129,0.32)]"
              />
            </div>

            <span
              aria-hidden="true"
              className="hidden lg:block h-8 w-[1.5px] rounded-full bg-emerald-600/45 dark:bg-emerald-400/45"
            />

            <div className="hidden lg:flex flex-col justify-center leading-tight whitespace-nowrap">
              <span className="text-[11px] font-bold tracking-tight text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                Full Stack Developer
              </span>
              <span className="text-[11px] font-medium tracking-tight text-slate-600 dark:text-slate-300">
                Digital Marketer
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-0.5 lg:gap-1 min-w-0">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-2.5 xl:px-3 py-1.5 text-xs lg:text-sm font-semibold text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-slate-50 rounded-lg hover:bg-white/70 dark:hover:bg-slate-800/70 transition-colors whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <ThemeToggle />

            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <a
                href="/resume.pdf"
                download="Joy-Soren-Resume.pdf"
                onClick={handleDownloadCV}
                className="gloss-sheen-sweep inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-800 dark:text-slate-100 bg-white/85 hover:bg-white dark:bg-slate-800/85 dark:hover:bg-slate-700/85 border border-slate-200/90 dark:border-slate-700/80 rounded-xl shadow-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Download CV</span>
              </a>

              <a
                href={personalInfo.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="gloss-sheen-sweep inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white dark:text-slate-950 bg-emerald-600 hover:bg-emerald-500 dark:bg-emerald-400 dark:hover:bg-emerald-300 border border-emerald-500/30 rounded-xl transition-all duration-200 shadow-md shadow-emerald-500/25 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                <span>Let&apos;s Talk</span>
              </a>
            </div>

            {/* Mobile Menu Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 md:hidden text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white rounded-xl bg-white/80 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/50"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden pt-4 pb-2 border-t border-slate-200/80 dark:border-slate-800/80 mt-3"
            >
              <div className="flex flex-col space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2 text-sm font-semibold text-slate-800 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-800/60 rounded-lg transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              <div className="flex flex-col gap-2 pt-3 mt-2 border-t border-slate-200/60 dark:border-slate-800/60">
                <a
                  href="/resume.pdf"
                  download="Joy-Soren-Resume.pdf"
                  onClick={handleDownloadCV}
                  className="flex items-center justify-center gap-2 py-2 text-sm font-bold text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                >
                  <Download className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Download CV</span>
                </a>
                <a
                  href={personalInfo.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2 text-sm font-bold text-white dark:text-slate-950 bg-emerald-600 hover:bg-emerald-500 dark:bg-emerald-400 dark:hover:bg-emerald-300 rounded-xl shadow-md shadow-emerald-500/25"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Joy</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
