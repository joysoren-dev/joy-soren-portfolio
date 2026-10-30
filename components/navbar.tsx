"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, MessageSquare, Download } from "lucide-react";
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
        className={`w-full max-w-6xl transition-all duration-300 rounded-2xl ${
          scrolled
            ? "glass-nav shadow-lg shadow-black/5 dark:shadow-sky-950/30 py-2.5 px-4 sm:px-6"
            : "bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800/80 py-3 px-4 sm:px-6 shadow-sm"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Brand Signature Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Joy Soren - Home"
          >
            <div className="flex items-center overflow-hidden transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo.png"
                alt="Joy Soren Signature Logo"
                width={140}
                height={48}
                priority
                className="h-11 md:h-12 w-auto object-contain filter drop-shadow-sm dark:drop-shadow-[0_0_8px_rgba(244,63,94,0.35)]"
              />
            </div>
            <span className="hidden lg:inline-block font-mono text-xs text-slate-500 dark:text-slate-400 border-l border-slate-200 dark:border-slate-800 pl-3">
              Full-Stack &bull; CRO &bull; SEO
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-1.5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 py-1.5 text-xs lg:text-sm font-semibold text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-slate-50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Dedicated High-Contrast Smooth Theme Toggle */}
            <ThemeToggle />

            {/* Glowing Action Buttons */}
            <div className="hidden sm:flex items-center gap-2">
              <a
                href="/resume.pdf"
                download="Joy-Soren-Resume.pdf"
                onClick={handleDownloadCV}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-slate-800 dark:text-slate-200 bg-white/80 hover:bg-white dark:bg-slate-800/80 dark:hover:bg-slate-700/80 border border-slate-200/90 dark:border-slate-700/80 rounded-xl shadow-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                <span>Download CV</span>
              </a>

              <a
                href={personalInfo.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-sky-600 hover:bg-sky-500 border border-sky-500/30 rounded-xl transition-all duration-200 shadow-md shadow-sky-500/25 hover:-translate-y-0.5"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Let&apos;s Talk</span>
              </a>
            </div>

            {/* Mobile Menu Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 md:hidden text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/50"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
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
                    className="px-3 py-2 text-sm font-semibold text-slate-800 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors"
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
                  <Download className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                  <span>Download CV</span>
                </a>
                <a
                  href={personalInfo.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2 text-sm font-bold text-white bg-sky-600 hover:bg-sky-500 rounded-xl shadow-md shadow-sky-500/25"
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
