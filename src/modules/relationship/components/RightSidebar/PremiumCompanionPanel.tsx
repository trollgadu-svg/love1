"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  Bot,
  Check,
  Clipboard,
  HeartHandshake,
  Lightbulb,
  Share2,
} from "lucide-react";
import type { Article, TableOfContents } from "@/modules/relationship/types";
import { countWords, formatDate } from "@/modules/relationship/utils";

interface PremiumCompanionPanelProps {
  article: Article;
  toc: TableOfContents[];
  keyTakeaways?: string[];
  quote?: { text: string; author: string } | null;
}

export function PremiumCompanionPanel({
  article,
  toc,
  keyTakeaways,
  quote,
}: PremiumCompanionPanelProps) {
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("");
  const [saved, setSaved] = useState(false);

  const flatItems = useMemo(() => flattenTocItems(toc), [toc]);
  const wordCount = useMemo(() => countWords(article.content), [article.content]);
  const readingTime = article.readingTime || Math.max(1, Math.round(wordCount / 220));

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setProgress(Math.min(Math.max(pct, 0), 100));

      let current = flatItems[0]?.id || "";
      for (let i = flatItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(flatItems[i].id);
        if (el && el.getBoundingClientRect().top <= 128) {
          current = flatItems[i].id;
          break;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [flatItems]);

  const activeTitle = getTitleById(toc, activeSection) || "Introduction";
  const wordsRemaining = wordCount - Math.round(wordCount * (progress / 100));
  const estimatedTimeLeft = Math.max(0, Math.ceil(wordsRemaining / 220));
  const pct = Math.round(progress);

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: article.title,
        text: article.excerpt,
        url: window.location.href,
      });
      return;
    }
    await navigator.clipboard.writeText(window.location.href);
  };

  return (
    <aside className="h-full w-[340px] shrink-0">
      <div className="grid h-full grid-rows-[auto_auto_minmax(0,1fr)_auto] gap-3">
        <motion.section
          className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/55 shadow-[0_22px_70px_rgba(0,0,0,0.28)] backdrop-blur-xl"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="border-b border-white/8 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="mb-1.5 flex items-center gap-2">
                  <HeartHandshake className="h-4 w-4 text-rose-100" />
                  <h3 className="text-sm font-bold text-white">LoveVerse Companion</h3>
                </div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                  Reading progress
                </p>
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-semibold text-slate-400">
                {readingTime} min
              </span>
            </div>
          </div>

          <div className="p-4">
            <div className="mb-3 flex items-end justify-between gap-4">
              <p className="text-4xl font-black leading-none text-white">{pct}%</p>
              <p className="text-right text-[11px] leading-5 text-slate-400">
                {estimatedTimeLeft} min left
                <br />
                {wordCount.toLocaleString()} words
              </p>
            </div>

            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-rose-200 via-amber-100 to-purple-200"
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              />
            </div>

            <div className="mt-4 rounded-xl border border-white/8 bg-white/[0.035] p-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">Current Section</p>
              <p className="mt-1 line-clamp-2 text-xs font-semibold leading-5 text-white">{activeTitle}</p>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSaved((value) => !value)}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] text-xs font-semibold text-slate-200 transition-colors hover:bg-white/[0.06]"
              >
                <Bookmark className="h-3.5 w-3.5" fill={saved ? "currentColor" : "none"} />
                {saved ? "Saved" : "Save"}
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] text-xs font-semibold text-slate-200 transition-colors hover:bg-white/[0.06]"
              >
                <Share2 className="h-3.5 w-3.5" />
                Share
              </button>
            </div>
          </div>
        </motion.section>

        <motion.section
          className="rounded-2xl border border-amber-100/12 bg-amber-100/[0.035] p-4"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
        >
          <div className="mb-2 flex items-center gap-2 text-amber-100">
            <Lightbulb className="h-4 w-4" />
            <h4 className="text-[10px] font-bold uppercase tracking-[0.16em]">Psychology Insight</h4>
          </div>
          <p className="text-xs leading-5 text-slate-300">
            Secure relationships are built through repeated repair: notice the rupture, name the need, and return to
            connection.
          </p>
        </motion.section>

        <motion.section
          className="min-h-0 overflow-y-auto rounded-2xl border border-white/10 bg-white/[0.035] p-4 scrollbar-hide"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
        >
          {keyTakeaways?.length ? (
            <div>
              <div className="mb-3 flex items-center gap-2 text-emerald-100">
                <Clipboard className="h-4 w-4" />
                <h4 className="text-[10px] font-bold uppercase tracking-[0.16em]">Key Takeaways</h4>
              </div>
              <ul className="space-y-3">
                {keyTakeaways.slice(0, 3).map((takeaway, index) => (
                  <li key={`${takeaway}-${index}`} className="flex gap-2 text-xs leading-5 text-slate-300">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-200" />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {article.relatedArticles.length > 0 ? (
            <div className={keyTakeaways?.length ? "mt-5 border-t border-white/8 pt-5" : ""}>
              <div className="mb-3 flex items-center justify-between">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.16em] text-white">Related Reads</h4>
                <span className="text-[10px] text-slate-500">{article.category.name}</span>
              </div>
              <div className="space-y-2">
                {article.relatedArticles.slice(0, 3).map((related) => (
                  <Link
                    key={related}
                    href={`/relationship-advice/${article.category.slug}/${related}`}
                    className="group block rounded-xl border border-white/8 bg-slate-950/30 p-3 transition-colors hover:border-rose-100/25 hover:bg-white/[0.045]"
                  >
                    <p className="line-clamp-2 text-xs font-semibold leading-5 text-slate-200 group-hover:text-white">
                      {formatRelatedTitle(related)}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          {quote ? (
            <blockquote className="mt-5 border-t border-white/8 pt-4 text-[11px] italic leading-5 text-slate-400">
              "{quote.text.length > 120 ? `${quote.text.slice(0, 120)}...` : quote.text}"
            </blockquote>
          ) : null}
        </motion.section>

        <motion.section
          className="rounded-2xl border border-purple-200/15 bg-gradient-to-br from-purple-200/[0.08] via-rose-200/[0.05] to-white/[0.035] p-4"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.15 }}
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Bot className="h-4 w-4 text-purple-100" />
              <h4 className="text-[10px] font-bold uppercase tracking-[0.16em] text-white">Relationship Coach</h4>
            </div>
            <span className="text-[10px] text-slate-500">Updated {formatDate(article.updatedAt)}</span>
          </div>
          <p className="mb-3 text-[11px] leading-5 text-slate-400">
            Turn this guide into a script, repair phrase, or next step.
          </p>
          <Link
            href="/relationship-advice/coach"
            className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-white px-3 text-xs font-bold text-slate-950 transition-colors hover:bg-rose-100"
          >
            Start Coach
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </motion.section>
      </div>
    </aside>
  );
}

function flattenTocItems(items: TableOfContents[]): TableOfContents[] {
  return items.flatMap((item) => [item, ...(item.children ? flattenTocItems(item.children) : [])]);
}

function getTitleById(items: TableOfContents[], id: string): string {
  for (const item of items) {
    if (item.id === id) return item.title;
    if (item.children) {
      const found = getTitleById(item.children, id);
      if (found) return found;
    }
  }
  return "";
}

function formatRelatedTitle(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
