"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Clock,
  ArrowUpRight,
  X,
  Calendar,
  UserCheck,
  Sparkles,
  Share2,
  Check,
  Code2,
  TrendingUp,
  Layers,
  Link2,
} from "lucide-react";
import {
  blogPosts,
  personalInfo,
  type BlogCategory,
  type BlogPost,
} from "@/data/portfolio-data";

type FilterOption = "All Insights" | BlogCategory;

const filterTabs: { label: FilterOption; icon: typeof Layers }[] = [
  { label: "All Insights", icon: Layers },
  { label: "Full-Stack Engineering", icon: Code2 },
  { label: "Digital Marketing & SEO", icon: TrendingUp },
];

export default function Blogs() {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterOption>("All Insights");
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const modalScrollRef = useRef<HTMLDivElement>(null);

  const filteredPosts = useMemo(() => {
    if (selectedCategory === "All Insights") return blogPosts;
    return blogPosts.filter((post) => post.category === selectedCategory);
  }, [selectedCategory]);

  const relatedPosts = useMemo(() => {
    if (!activePost) return [];
    return activePost.relatedSlugs
      .map((slug) => blogPosts.find((p) => p.slug === slug))
      .filter((p): p is BlogPost => Boolean(p));
  }, [activePost]);

  // Support direct social sharing links like /?post=slug#blogs
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const sharedSlug = params.get("post");
    if (sharedSlug) {
      const matched = blogPosts.find((p) => p.slug === sharedSlug);
      if (matched) {
        setActivePost(matched);
      }
    }
  }, []);

  // Scroll modal back to top when switching between internally linked posts
  useEffect(() => {
    if (activePost && modalScrollRef.current) {
      modalScrollRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [activePost]);

  // Lock body scroll and support Escape key when reader modal is open
  useEffect(() => {
    if (!activePost) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePost(null);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePost]);

  const handleCopyArticleLink = (post: BlogPost, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (typeof window === "undefined") return;
    const shareUrl = `${window.location.origin}/?post=${post.slug}#blogs`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedSlug(post.slug);
    setTimeout(() => setCopiedSlug(null), 2500);
  };

  return (
    <section id="blogs" className="py-20 sm:py-28 relative">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="gloss-card inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 dark:bg-emerald-400/15 border border-emerald-500/25 dark:border-emerald-400/30 text-emerald-800 dark:text-emerald-300 text-xs font-mono uppercase tracking-wider mb-3 font-bold">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Engineering &amp; Growth Insights</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            Field Notes &amp; Technical Articles
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl font-medium">
            Practical breakdowns from building full-stack web applications and
            scaling organic search growth—written from hands-on implementation
            experience.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {filterTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = selectedCategory === tab.label;
            const count =
              tab.label === "All Insights"
                ? blogPosts.length
                : blogPosts.filter((p) => p.category === tab.label).length;

            return (
              <button
                key={tab.label}
                type="button"
                onClick={() => setSelectedCategory(tab.label)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer border ${
                  isActive
                    ? "bg-emerald-600 text-white dark:bg-emerald-400 dark:text-slate-950 border-emerald-500/40 shadow-md shadow-emerald-500/20"
                    : "bg-white/85 dark:bg-slate-900/75 text-slate-700 dark:text-slate-300 border-slate-200/85 dark:border-slate-700/70 hover:border-emerald-500/40"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-mono ${
                    isActive
                      ? "bg-white/20 dark:bg-slate-950/15"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Blog Post Cards Grid (Medium/Large 2-Column) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPosts.map((post, index) => {
            const isEngineering = post.category === "Full-Stack Engineering";

            return (
              <motion.article
                key={post.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -5 }}
                onClick={() => setActivePost(post)}
                className="gloss-card group flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-white/90 dark:bg-slate-900/75 border border-slate-200/85 dark:border-slate-700/70 backdrop-blur-xl shadow-lg dark:shadow-2xl hover:shadow-xl hover:border-emerald-500/40 dark:hover:border-emerald-400/40 transition-all duration-300 cursor-pointer"
              >
                <div>
                  {/* Category & Read Time */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-mono font-bold ${
                        isEngineering
                          ? "bg-emerald-500/10 dark:bg-emerald-400/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/25"
                          : "bg-sky-500/10 dark:bg-sky-400/15 text-sky-800 dark:text-sky-300 border-sky-500/25"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isEngineering ? "bg-emerald-500" : "bg-sky-500"
                        }`}
                      />
                      <span>{post.category}</span>
                    </span>

                    <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400 font-mono font-medium">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-50 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug mb-3">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                </div>

                <div>
                  {/* Sub-Topic Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-200/80 dark:border-slate-700/80">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold border border-slate-200/70 dark:border-slate-700/70"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Footer: Published Date + Share + Read CTA */}
                  <div className="mt-4 pt-3 flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400 font-mono">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.publishedAt}
                    </span>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={(e) => handleCopyArticleLink(post, e)}
                        title="Copy direct link for LinkedIn, Facebook, or X"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        {copiedSlug === post.slug ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                            <span className="text-emerald-600 dark:text-emerald-400">
                              Copied
                            </span>
                          </>
                        ) : (
                          <>
                            <Share2 className="w-3.5 h-3.5" />
                            <span>Share</span>
                          </>
                        )}
                      </button>

                      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-bold font-mono group-hover:translate-x-0.5 transition-transform">
                        <span>Read Article</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Interactive Full Article Reader Modal */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePost(null)}
            className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              ref={modalScrollRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="blog-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl p-6 sm:p-10 text-left"
            >
              {/* Top Modal Bar */}
              <div className="flex items-center justify-between gap-3 pb-4 mb-6 border-b border-slate-200/80 dark:border-slate-800">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 dark:bg-emerald-400/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/25 text-xs font-mono font-bold">
                  {activePost.category}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyArticleLink(activePost)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
                  >
                    {copiedSlug === activePost.slug ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Link Copied</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Copy Share Link</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setActivePost(null)}
                    aria-label="Close article reader"
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Article Headline & E-E-A-T Author Byline */}
              <h2
                id="blog-modal-title"
                className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-50 leading-tight mb-4"
              >
                {activePost.title}
              </h2>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400 font-mono pb-6 mb-6 border-b border-slate-200/80 dark:border-slate-800">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200">
                  <UserCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  By {personalInfo.name} ({personalInfo.role})
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {activePost.publishedAt}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {activePost.readTime}
                </span>
              </div>

              {/* Lead Summary */}
              <p className="text-sm sm:text-base font-medium text-slate-700 dark:text-slate-200 leading-relaxed mb-7">
                {activePost.excerpt}
              </p>

              {/* Structured Sections */}
              <div className="space-y-6">
                {activePost.sections.map((sec, idx) => (
                  <div key={idx} className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100">
                      {sec.heading}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>

              {/* Practical Key Takeaway Callout */}
              <div className="mt-8 p-5 rounded-2xl bg-emerald-500/10 dark:bg-emerald-400/10 border border-emerald-500/25">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-bold text-emerald-800 dark:text-emerald-300 mb-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>Practical Takeaway</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                  {activePost.keyTakeaway}
                </p>
              </div>

              {/* Internal Link Building: Related Articles */}
              {relatedPosts.length > 0 && (
                <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-slate-800">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-bold text-slate-700 dark:text-slate-300 mb-3">
                    <Link2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Continue Reading &bull; Related Articles</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {relatedPosts.map((rel) => (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => setActivePost(rel)}
                        className="group/rel text-left p-4 rounded-2xl bg-slate-50 hover:bg-emerald-500/10 dark:bg-slate-800/70 dark:hover:bg-emerald-400/10 border border-slate-200/80 dark:border-slate-700/70 hover:border-emerald-500/40 transition-all cursor-pointer flex flex-col justify-between gap-2"
                      >
                        <span className="text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-400">
                          {rel.category} &bull; {rel.readTime}
                        </span>
                        <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 group-hover/rel:text-emerald-700 dark:group-hover/rel:text-emerald-300 line-clamp-2 leading-snug">
                          {rel.title}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400 group-hover/rel:text-emerald-600 dark:group-hover/rel:text-emerald-400">
                          <span>Read next</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Tags Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-6 mt-6 border-t border-slate-200/80 dark:border-slate-800">
                <div className="flex flex-wrap gap-1.5">
                  {activePost.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Close Article
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
