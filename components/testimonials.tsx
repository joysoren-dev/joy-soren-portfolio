"use client";

import { motion } from "framer-motion";
import { MessageSquareQuote, Star, Quote } from "lucide-react";
import { testimonialsData } from "@/data/portfolio-data";

export default function Testimonials() {
  const marqueeItems = [...testimonialsData, ...testimonialsData];

  return (
    <section className="py-20 sm:py-28 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-12"
      >
        <div className="flex flex-col items-center text-center">
          <div className="gloss-card inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 dark:bg-emerald-400/15 border border-emerald-500/25 dark:border-emerald-400/30 text-emerald-800 dark:text-emerald-300 text-xs font-mono uppercase tracking-wider mb-3 font-bold">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>Client &amp; Peer Endorsements</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            Validated by Collaborators
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl font-medium">
            Feedback on proactive communication, problem-solving, delivery
            velocity, and the rare fusion of engineering + growth thinking.
          </p>
        </div>
      </motion.div>

      {/* Marquee Track with Fade Masks */}
      <div className="relative w-full overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee flex gap-6 py-4">
          {marqueeItems.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="gloss-card w-[340px] sm:w-[420px] shrink-0 p-6 sm:p-7 rounded-3xl bg-white/90 dark:bg-slate-900/75 border border-slate-200/85 dark:border-slate-700/70 shadow-lg dark:shadow-2xl backdrop-blur-xl flex flex-col justify-between hover:border-emerald-500/40 dark:hover:border-emerald-400/40 hover:shadow-xl transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-emerald-600 dark:text-emerald-400 opacity-60" />
                </div>

                <div className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-emerald-500/10 dark:bg-emerald-400/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/25 w-fit mb-3">
                  &ldquo;{item.highlight}&rdquo;
                </div>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-5 mt-5 border-t border-slate-200/80 dark:border-slate-700/80">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-tr ${item.gradient} flex items-center justify-center text-white font-bold text-xs shadow-md`}
                >
                  {item.avatarInitials}
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {item.name}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-mono font-medium">
                    {item.role} &bull; {item.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
