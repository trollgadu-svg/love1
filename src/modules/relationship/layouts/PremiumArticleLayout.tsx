"use client";

import { ReactNode, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bookmark,
  BookOpen,
  ChevronDown,
  List,
  Moon,
  Share2,
  Sun,
} from "lucide-react";
import { ReadingProgress } from "@/modules/relationship/components";
import { PremiumLeftSidebar } from "@/modules/relationship/components/LeftSidebar/PremiumLeftSidebar";
import { PremiumCompanionPanel } from "@/modules/relationship/components/RightSidebar/PremiumCompanionPanel";
import { countWords, estimateReadingTime } from "@/modules/relationship/utils";
import type { Article, TableOfContents } from "@/modules/relationship/types";

interface PremiumArticleLayoutProps {
  children: ReactNode;
  toc?: TableOfContents[];
  article?: Article;
  sidebar?: ReactNode;
}

export function PremiumArticleLayout({
  children,
  toc = [],
  article,
  sidebar,
}: PremiumArticleLayoutProps) {
  const [readingProgress, setReadingProgress] = useState(0);
  const [tocOpen, setTocOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [readerMode, setReaderMode] = useState(false);

  const readingTime = article?.readingTime || (article ? estimateReadingTime(article.content) : 0);
  const wordCount = article ? countWords(article.content) : 0;
  const hasToc = toc.length > 0;

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setReadingProgress(Math.min(Math.max(pct, 0), 100));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("loveverse-reader-mode", readerMode);
    return () => document.documentElement.classList.remove("loveverse-reader-mode");
  }, [readerMode]);

  const shareArticle = async () => {
    if (!article) return;
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title: article.title, text: article.excerpt, url });
      return;
    }
    await navigator.clipboard.writeText(url);
  };

  const flatToc = useMemo(() => flattenToc(toc), [toc]);

  return (
    <div className="relative min-h-screen bg-[#09090d] text-slate-100">
      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }

        html.loveverse-reader-mode {
          background: #07070a;
        }

        html.loveverse-reader-mode .premium-reader-ambient {
          opacity: 0 !important;
        }

        html.loveverse-reader-mode .premium-article-main {
          max-width: 980px;
        }

        html.loveverse-reader-mode .premium-article-body {
          margin-left: auto;
          margin-right: auto;
          max-width: 72ch;
          padding-top: 0.5rem;
        }

        html.loveverse-reader-mode .premium-article-body > :not(script):not(.article-content) {
          display: none !important;
        }

        html.loveverse-reader-mode .article-content {
          max-width: 72ch;
          color: #f1f5f9;
        }

        html.loveverse-reader-mode .article-content p,
        html.loveverse-reader-mode .article-content li {
          line-height: 2;
        }

        @media (max-width: 767px) {
          html.loveverse-reader-mode .premium-article-body {
            max-width: 100%;
            padding-top: 0;
          }

          html.loveverse-reader-mode .article-content {
            font-size: 1rem;
            line-height: 1.85;
          }
        }
      `}</style>

      <div
        aria-hidden
        className="premium-reader-ambient fixed inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          background:
            "linear-gradient(180deg, rgba(244,63,94,0.12) 0%, rgba(9,9,13,0.2) 24%, rgba(9,9,13,0.96) 62%), linear-gradient(115deg, rgba(255,255,255,0.07) 0%, transparent 18%, rgba(168,85,247,0.08) 44%, transparent 72%)",
        }}
      />
      <div
        aria-hidden
        className="premium-reader-ambient fixed inset-0 pointer-events-none opacity-[0.035] transition-opacity duration-300"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.55) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.55) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <ReadingProgress />

      <main className="premium-article-main relative z-10 mx-auto w-full max-w-[1800px] px-4 pb-28 pt-5 transition-[max-width] duration-300 sm:px-6 sm:pt-8 lg:px-8 xl:pb-12">
        <div className="xl:hidden">
          <article className="mx-auto max-w-[920px]">
            <div className="premium-article-body">{children}</div>
          </article>
        </div>

        <div className="hidden items-start gap-8 xl:flex">
          <div className="w-[280px] shrink-0 self-stretch">
            <div className="sticky top-[9.25rem] h-[calc(100vh-9.25rem)] overflow-y-auto overscroll-contain pr-1 scrollbar-hide">
              <PremiumLeftSidebar
                toc={toc}
                readingProgress={readingProgress}
                readingTime={readingTime}
                wordCount={wordCount}
                articleSlug={article?.slug || ""}
                categorySlug={article?.category.slug || ""}
              />
            </div>
          </div>

          <motion.article
            className="min-w-0 flex-1"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <div className="premium-article-body mx-auto max-w-[960px]">{children}</div>
          </motion.article>

          {article && (
            <div className="w-[340px] shrink-0 self-stretch">
              <div className="sticky top-[9.25rem] h-[calc(100vh-9.25rem)] overflow-y-auto overscroll-contain pr-1 scrollbar-hide">
                <PremiumCompanionPanel
                  article={article}
                  toc={toc}
                  keyTakeaways={article.content.keyTakeaways}
                  quote={
                    article.content.quotes?.[0]
                      ? {
                          text: article.content.quotes[0].text,
                          author: article.content.quotes[0].author,
                        }
                      : null
                  }
                />
              </div>
            </div>
          )}
          {sidebar}
        </div>
      </main>

      <div className="fixed inset-x-3 bottom-3 z-50 xl:hidden">
        <div className="mx-auto max-w-[540px] rounded-[1.35rem] border border-white/15 bg-slate-950/88 p-2 shadow-[0_24px_80px_rgba(0,0,0,0.5)] backdrop-blur-2xl">
          <div className="mb-2 h-1.5 rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-rose-400 via-amber-300 to-purple-400"
              animate={{ width: `${readingProgress}%` }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            />
          </div>
          <div className="grid grid-cols-5 gap-1">
            <ToolbarButton
              label={saved ? "Saved" : "Save"}
              icon={<Bookmark className="h-4 w-4" fill={saved ? "currentColor" : "none"} />}
              onClick={() => setSaved((value) => !value)}
            />
            <ToolbarButton label="Share" icon={<Share2 className="h-4 w-4" />} onClick={shareArticle} />
            <ToolbarButton
              label="TOC"
              icon={<List className="h-4 w-4" />}
              onClick={() => setTocOpen(true)}
              disabled={!hasToc}
            />
            <ToolbarButton
              label={`${Math.round(readingProgress)}%`}
              icon={<BookOpen className="h-4 w-4" />}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            />
            <ToolbarButton
              label={readerMode ? "Exit" : "Mode"}
              icon={readerMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              onClick={() => setReaderMode((value) => !value)}
              active={readerMode}
            />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {tocOpen && (
          <>
            <motion.button
              aria-label="Close table of contents"
              className="fixed inset-0 z-50 bg-black/55 xl:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setTocOpen(false)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Article table of contents"
              className="fixed inset-x-0 bottom-0 z-50 rounded-t-[1.75rem] border border-white/12 bg-slate-950 p-5 shadow-[0_-24px_80px_rgba(0,0,0,0.55)] xl:hidden"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
              <div className="mx-auto max-w-[540px]">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose-200">Contents</p>
                    <h2 className="mt-1 text-2xl font-bold text-white">Read with intention</h2>
                  </div>
                  <button
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-200"
                    onClick={() => setTocOpen(false)}
                    aria-label="Close table of contents"
                  >
                    <ChevronDown className="h-5 w-5" />
                  </button>
                </div>
                <nav className="space-y-1 pb-6" aria-label="Mobile table of contents">
                  {flatToc.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setTocOpen(false)}
                      className="flex min-h-11 items-center rounded-xl border border-white/8 bg-white/[0.035] px-4 py-2 text-sm font-medium text-slate-200"
                      style={{ paddingLeft: `${1 + Math.max(item.level - 2, 0) * 0.85}rem` }}
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function ToolbarButton({
  label,
  icon,
  onClick,
  disabled,
  active = false,
}: {
  label: string;
  icon: ReactNode;
  onClick: () => void;
  disabled?: boolean;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl text-[11px] font-semibold transition-colors disabled:cursor-not-allowed disabled:text-slate-600 ${
        active
          ? "bg-rose-200/12 text-rose-100 ring-1 ring-rose-200/25"
          : "text-slate-200 hover:bg-white/[0.06]"
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function flattenToc(items: TableOfContents[]): TableOfContents[] {
  return items.flatMap((item) => [item, ...(item.children ? flattenToc(item.children) : [])]);
}
