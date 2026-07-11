"use client";

import { ReactNode, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  BookOpen,
  ChevronDown,
  List,
  Sparkles,
  Share2,
  Wrench,
} from "lucide-react";
import { ReadingProgress } from "@/modules/relationship/components";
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

      <main className="premium-article-main relative z-10 mx-auto w-full max-w-[1500px] px-3 pb-28 pt-4 transition-[max-width] duration-300 sm:px-5 sm:pt-6 md:px-6 md:pb-36 lg:px-8 lg:pb-40 xl:px-10">
        <motion.article
          className="min-w-0"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <div className="premium-article-body mx-auto w-full">{children}</div>
        </motion.article>
        {sidebar}
      </main>

      <div className="pointer-events-none fixed inset-x-0 bottom-3 z-50 flex justify-center px-3 sm:px-5 md:bottom-8 lg:bottom-10">
        <div className="pointer-events-auto w-full max-w-[540px] rounded-[1.35rem] border border-white/15 bg-slate-950/88 p-2 shadow-[0_24px_80px_rgba(0,0,0,0.5)] backdrop-blur-2xl md:max-w-[840px] md:rounded-[1.5rem] md:p-2.5">
          <div className="mb-2 h-1.5 rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-rose-400 via-amber-300 to-purple-400"
              animate={{ width: `${readingProgress}%` }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            />
          </div>
          <div className="grid grid-cols-5 gap-1">
            <ToolbarLink label="Love Tools" icon={<Wrench className="h-4 w-4" />} href="/love-tools" />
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
            <ToolbarLink label="AI Advisor" icon={<Sparkles className="h-4 w-4" />} href="/relationship-advisor" />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {tocOpen && (
          <>
            <motion.button
              aria-label="Close table of contents"
              className="fixed inset-0 z-50 bg-black/55"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setTocOpen(false)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Article table of contents"
              className="fixed inset-x-0 bottom-0 z-50 max-h-[78vh] overflow-hidden rounded-t-[1.75rem] border border-white/12 bg-slate-950 p-5 shadow-[0_-24px_80px_rgba(0,0,0,0.55)] md:inset-x-5 md:bottom-8 md:mx-auto md:max-w-[840px] md:rounded-[1.75rem]"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              exit={{ y: "110%" }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
              <div className="mx-auto max-w-[840px]">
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
                <nav
                  className="grid max-h-[calc(78vh-8.5rem)] gap-1 overflow-y-auto overscroll-contain pb-6 pr-1 md:grid-cols-2"
                  aria-label="Table of contents"
                >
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

function ToolbarLink({ label, icon, href }: { label: string; icon: ReactNode; href: string }) {
  return (
    <Link
      href={href}
      className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl px-1 text-center text-[11px] font-semibold text-slate-200 transition-colors hover:bg-white/[0.06]"
    >
      {icon}
      <span className="leading-tight">{label}</span>
    </Link>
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
      className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl px-1 text-center text-[11px] font-semibold transition-colors disabled:cursor-not-allowed disabled:text-slate-600 ${
        active
          ? "bg-rose-200/12 text-rose-100 ring-1 ring-rose-200/25"
          : "text-slate-200 hover:bg-white/[0.06]"
      }`}
    >
      {icon}
      <span className="leading-tight">{label}</span>
    </button>
  );
}

function flattenToc(items: TableOfContents[]): TableOfContents[] {
  return items.flatMap((item) => [item, ...(item.children ? flattenToc(item.children) : [])]);
}
