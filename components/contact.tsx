"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Mail, 
  MessageCircle, 
  Hash, 
  Copy, 
  Check, 
  Send, 
  ExternalLink, 
  Sparkles, 
  MapPin, 
  Clock
} from "lucide-react";
import { personalInfo } from "@/data/portfolio-data";

export default function Contact() {
  const [copiedDiscord, setCopiedDiscord] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [customMsg, setCustomMsg] = useState("");
  const [customSubject, setCustomSubject] = useState("");

  const handleCopyDiscord = () => {
    navigator.clipboard.writeText(personalInfo.discord);
    setCopiedDiscord(true);
    setTimeout(() => setCopiedDiscord(false), 2500);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(customSubject || "Project Collaboration Inquiry");
    const body = encodeURIComponent(customMsg || "Hi Joy, I'd like to discuss a project with you.");
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const handleSendWhatsApp = () => {
    const text = encodeURIComponent(customMsg || "Hi Joy, let's talk about building a project!");
    window.open(`https://wa.me/8801850794723?text=${text}`, "_blank");
  };

  return (
    <section id="contact" className="py-20 sm:py-28 relative">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 dark:bg-sky-500/15 border border-sky-500/20 dark:border-sky-500/30 text-sky-700 dark:text-sky-300 text-xs font-mono uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Start a Conversation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            Let&apos;s Build Something Resilient
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl">
            Whether you need a high-converting web application, a full-stack Next.js rebuild, or a comprehensive technical SEO overhaul, I&apos;m ready.
          </p>
        </div>

        {/* Contact Hub Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct One-Click Channels (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* WhatsApp Card */}
            <a
              href={personalInfo.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 rounded-3xl bg-white/85 dark:bg-slate-800/65 backdrop-blur-xl border border-emerald-500/30 hover:border-emerald-500 shadow-lg dark:shadow-2xl hover:shadow-emerald-500/15 transition-all duration-300 flex items-center justify-between cursor-pointer block"
            >
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-bold">
                    Fastest Response
                  </div>
                  <div className="text-base font-bold text-slate-900 dark:text-slate-100">
                    WhatsApp Chat
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                    {personalInfo.whatsapp}
                  </div>
                </div>
              </div>
              <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <ExternalLink className="w-4 h-4" />
              </div>
            </a>

            {/* Email Card with 1-Click Copy & Mailto */}
            <div className="p-5 rounded-3xl bg-white/85 dark:bg-slate-800/65 backdrop-blur-xl border border-slate-200/80 dark:border-slate-700/60 shadow-lg dark:shadow-2xl flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-2xl bg-sky-500/15 text-sky-600 dark:text-sky-400">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400 dark:text-slate-400 font-semibold">
                    Direct Email
                  </div>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-base font-bold text-slate-900 dark:text-slate-100 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                  >
                    {personalInfo.email}
                  </a>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Typically replies within 2 hours
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                title="Copy Email"
                className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Discord Username Copier with Toast Feedback */}
            <div className="p-5 rounded-3xl bg-white/85 dark:bg-slate-800/65 backdrop-blur-xl border border-slate-200/80 dark:border-slate-700/60 shadow-lg dark:shadow-2xl flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-2xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400">
                  <Hash className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400 dark:text-slate-400 font-semibold">
                    Discord Handle
                  </div>
                  <div className="text-base font-bold text-slate-900 dark:text-slate-100 font-mono">
                    {personalInfo.discord}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {copiedDiscord ? (
                      <span className="text-emerald-500 font-semibold">✓ Copied to clipboard!</span>
                    ) : (
                      "Click button to copy username"
                    )}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyDiscord}
                title="Copy Discord Tag"
                className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
              >
                {copiedDiscord ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Location & Timezone info */}
            <div className="p-5 rounded-3xl bg-white/70 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-700/70 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-rose-500" />
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-2 font-mono">
                <Clock className="w-4 h-4 text-amber-500" />
                <span>GMT+6 (Ready for global remote)</span>
              </div>
            </div>

          </div>

          {/* Right Column: Instant Message Dispatch Form (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-8 rounded-3xl bg-white/85 dark:bg-slate-800/65 border border-slate-200/80 dark:border-slate-700/60 shadow-lg dark:shadow-2xl backdrop-blur-xl">
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-1">
                Drop Joy a Message
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-6">
                Fill in your project specs or ideas. You can dispatch via your email client or jump straight to WhatsApp with one click.
              </p>

              <form onSubmit={handleSendEmail} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 font-semibold">
                    Subject / Project Focus
                  </label>
                  <input
                    type="text"
                    value={customSubject}
                    onChange={(e) => setCustomSubject(e.target.value)}
                    placeholder="e.g. Next.js SaaS MVP or Technical SEO Overhaul"
                    className="w-full px-4 py-3 rounded-xl bg-white/90 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-sky-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 font-semibold">
                    Project Details &amp; Timeline
                  </label>
                  <textarea
                    rows={4}
                    value={customMsg}
                    onChange={(e) => setCustomMsg(e.target.value)}
                    placeholder="Tell me about your tech requirements, timeline, and goals..."
                    className="w-full px-4 py-3 rounded-xl bg-white/90 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-sky-500 resize-none transition-colors"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-sky-600 hover:bg-sky-500 shadow-lg shadow-sky-500/25 transition-all cursor-pointer text-sm"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send via Email</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSendWhatsApp}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-slate-900 dark:text-slate-100 bg-white/80 dark:bg-slate-700/80 hover:bg-white dark:hover:bg-slate-600 border border-slate-200 dark:border-slate-600 shadow-sm transition-all cursor-pointer text-sm"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-500" />
                    <span>Dispatch to WhatsApp</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

