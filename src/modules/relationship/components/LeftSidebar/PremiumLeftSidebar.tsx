"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Clock, Heart, MessageSquareQuote, Timer } from "lucide-react";
import { EnhancedTOC } from "../FloatingTOC/EnhancedTOC";
import type { TableOfContents } from "@/modules/relationship/types";

interface PremiumLeftSidebarProps {
  toc: TableOfContents[];
  readingProgress: number;
  readingTime: number;
  wordCount: number;
  articleSlug: string;
  categorySlug: string;
}

const quotes = [
  {
    text: "Connection grows where attention lingers.",
    author: "LoveVerse Editors",
  },
  {
    text: "Repair is not weakness. It is devotion with structure.",
    author: "LoveVerse Psychology Desk",
  },
  {
    text: "Healthy love feels steady enough for honesty.",
    author: "LoveVerse Companion",
  },
];

export function PremiumLeftSidebar({
  toc,
  readingProgress,
  readingTime,
  wordCount,
  articleSlug,
  categorySlug,
}: PremiumLeftSidebarProps) {
  const [finishTime, setFinishTime] = useState("");
  const quote = useMemo(() => {
    const seed = `${categorySlug}-${articleSlug}`.length;
    return quotes[seed % quotes.length];
  }, [articleSlug, categorySlug]);

  const remainingMinutes = Math.max(
    0,
    Math.ceil(readingTime * (1 - Math.min(readingProgress, 100) / 100))
  );

  useEffect(() => {
    const finish = new Date(Date.now() + remainingMinutes * 60_000);
    setFinishTime(
      finish.toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
      })
    );
  }, [remainingMinutes]);

  return (
    <aside className="h-full w-[280px] shrink-0">
      <div className="grid h-full grid-rows-[auto_minmax(0,1fr)_auto] gap-3">
        <motion.section
          className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/55 shadow-[0_22px_70px_rgba(0,0,0,0.28)] backdrop-blur-xl"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="border-b border-white/8 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-rose-300 via-fuchsia-300 to-amber-200 text-sm font-black text-slate-950">
                LV
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold leading-tight text-white">LoveVerse</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-rose-100/65">
                  Editorial Guide
                </p>
              </div>
            </div>
          </div>

          <div className="p-4">
            <div className="flex items-center gap-4">
              <ProgressRing value={readingProgress} />
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">Reading</p>
                <p className="mt-1 text-3xl font-black text-white">{Math.round(readingProgress)}%</p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 text-[11px] text-slate-400">
              <span className="flex items-center gap-1.5 rounded-xl border border-white/8 bg-white/[0.035] px-3 py-2">
                <Timer className="h-3.5 w-3.5 text-rose-200" />
                {remainingMinutes} min left
              </span>
              <span className="flex items-center gap-1.5 rounded-xl border border-white/8 bg-white/[0.035] px-3 py-2">
                <Clock className="h-3.5 w-3.5 text-amber-100" />
                {finishTime || "--"}
              </span>
            </div>
            <p className="mt-3 text-[10px] leading-5 text-slate-500">
              {wordCount.toLocaleString()} words, paced for focused reading.
            </p>
          </div>
        </motion.section>

        <motion.section
          className="min-h-0 overflow-y-auto rounded-2xl border border-white/10 bg-slate-950/42 p-4 shadow-[0_22px_70px_rgba(0,0,0,0.2)] backdrop-blur-xl scrollbar-hide"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
        >
          <div className="mb-4 flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-rose-100" />
            <h3 className="text-[10px] font-bold uppercase tracking-[0.18em] text-white">Article Map</h3>
          </div>
          <EnhancedTOC items={toc} compact />
        </motion.section>

        <motion.section
          className="rounded-2xl border border-white/10 bg-white/[0.035] p-4"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
        >
          <div className="mb-2 flex items-center gap-2 text-amber-100">
            <MessageSquareQuote className="h-4 w-4" />
            <p className="text-[10px] font-bold uppercase tracking-[0.16em]">Editor Note</p>
          </div>
          <p className="text-xs italic leading-5 text-slate-300">"{quote.text}"</p>
          <p className="mt-2 text-[10px] font-medium text-slate-500">{quote.author}</p>
        </motion.section>
      </div>
    </aside>
  );
}

function ProgressRing({ value }: { value: number }) {
  const pct = Math.min(Math.max(value, 0), 100);
  const circumference = 2 * Math.PI * 28;
  const dashOffset = circumference - (circumference * pct) / 100;

  return (
    <div className="relative h-20 w-20 shrink-0">
      <svg className="h-20 w-20 -rotate-90" viewBox="0 0 72 72" aria-hidden>
        <circle cx="36" cy="36" r="28" stroke="rgba(255,255,255,.09)" strokeWidth="7" fill="none" />
        <motion.circle
          cx="36"
          cy="36"
          r="28"
          stroke="url(#loveverseProgress)"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
          animate={{ strokeDashoffset: dashOffset }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        />
        <defs>
          <linearGradient id="loveverseProgress" x1="0" x2="1">
            <stop offset="0%" stopColor="#fda4af" />
            <stop offset="55%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#d8b4fe" />
          </linearGradient>
        </defs>
      </svg>
      <Heart className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 text-rose-100" />
    </div>
  );
}
