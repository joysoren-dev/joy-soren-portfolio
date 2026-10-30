"use client";

import { motion } from "framer-motion";
import { BookOpen, Clock, ArrowUpRight } from "lucide-react";
import { blogPosts } from "@/data/portfolio-data";

export default function Blogs() {
  return (
    <section id="blogs" className="py-20 sm:py-28 relative">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 dark:bg-sky-500/15 border border-sky-500/20 dark:border-sky-500/30 text-sky-700 dark:text-sky-300 text-xs font-mono uppercase tracking-wider mb-3 font-bold">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Engineering &amp; Growth Insights</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            Case Studies &amp; Tech Articles
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl font-medium">
            In-depth breakdowns detailing real-world Next.js architectures, search engine optimization strategies, and conversion rate engineering.
          </p>
        </div>

        {/* Blog Post Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="flex flex-col justify-between p-7 rounded-3xl bg-white/85 dark:bg-slate-800/65 border border-slate-200/80 dark:border-slate-700/60 backdrop-blur-xl shadow-lg dark:shadow-2xl hover:shadow-xl hover:border-sky-500/30 dark:hover:border-sky-400/30 transition-all duration-300"
            >
              <div>
                {/* Status Badge */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 dark:bg-amber-500/15 text-amber-800 dark:text-amber-400 border border-amber-500/30 text-[11px] font-mono font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                    <span>{post.status}</span>
                  </span>
                  
                  <div className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 font-mono font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors leading-snug mb-3">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6 font-normal">
                  {post.excerpt}
                </p>
              </div>

              <div>
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-200/80 dark:border-slate-700/80">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-300 font-semibold"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Coming Soon Teaser */}
                <div className="mt-4 pt-3 flex items-center justify-between text-xs text-sky-600 dark:text-sky-400 font-bold font-mono">
                  <span>Releasing in {post.date}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-70" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
