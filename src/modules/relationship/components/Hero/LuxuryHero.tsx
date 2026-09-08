"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  BookOpen,
  Brain,
  CalendarDays,
  CheckCircle2,
  Clock,
  FileText,
  ShieldCheck,
  Star,
} from "lucide-react";
import type { Article } from "@/modules/relationship/types";
import { countWords, estimateReadingTime, formatDate, isoDate } from "@/modules/relationship/utils";
import { SmartImage } from "@/components/ui/SmartImage";

interface LuxuryHeroProps {
  article: Article;
}

export function LuxuryHero({ article }: LuxuryHeroProps) {
  const readingTime = article.readingTime || estimateReadingTime(article.content);
  const wordCount = countWords(article.content);

  const item = {
    hidden: { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } },
  };

  return (
      <motion.header
        className="relative mb-4 rounded-[0.75rem] border border-white/10 bg-white/[0.045] p-1.5 shadow-[0_28px_90px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:mb-6 sm:p-2 md:p-3 lg:p-4"
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.07 } } }}
    >
      <motion.div className="mb-3 flex max-w-full flex-wrap items-center gap-1.5 overflow-hidden" variants={item}>
        <Link
          href={`/relationship-advice/${article.category.slug}`}
          className="inline-flex min-h-8 max-w-full items-center rounded-full border border-rose-200/20 bg-rose-200/[0.08] px-3 text-[10px] font-bold uppercase tracking-[0.1em] text-rose-100 transition-colors hover:border-rose-200/40 sm:min-h-9 sm:px-4 sm:text-xs sm:tracking-[0.14em]"
        >
          {article.category.name}
        </Link>
        <TrustBadge icon={<Star className="h-3.5 w-3.5" fill="currentColor" />} label="editorially reviewed" />
        <TrustBadge icon={<Brain className="h-3.5 w-3.5" />} label="Psychology Based" />
        <TrustBadge icon={<ShieldCheck className="h-3.5 w-3.5" />} label="Fact Checked" />
      </motion.div>

      <div className="grid gap-4 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.78fr)] lg:items-end">
        <div>
          <motion.p
            className="mb-2 max-w-full whitespace-normal break-words text-[10px] font-semibold uppercase leading-5 tracking-[0.14em] text-amber-100/70 sm:mb-4 sm:text-xs sm:tracking-[0.22em]"
            variants={item}
          >
            LoveVerse Relationship Advice Hub
          </motion.p>
          <motion.h1
            className="max-w-full whitespace-normal break-words text-lg font-black leading-tight tracking-normal text-white [overflow-wrap:anywhere] sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl"
            variants={item}
          >
            {article.title}
          </motion.h1>
          {article.subtitle ? (
            <motion.p
              className="mt-2 max-w-3xl whitespace-normal break-words text-sm leading-6 text-slate-300 [overflow-wrap:anywhere] sm:text-base sm:leading-7 md:text-lg md:leading-8"
              variants={item}
            >
              {article.subtitle}
            </motion.p>
          ) : null}

          <motion.div className="mt-3 flex min-w-0 flex-wrap items-center gap-2 text-xs text-slate-400 sm:mt-4 sm:gap-3 sm:text-sm" variants={item}>
            <div className="flex min-w-0 flex-1 items-center gap-2 sm:flex-none sm:gap-3">
              <div className="flex h-5 w-5 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-rose-300 to-purple-300 text-[8px] font-black text-slate-950 sm:h-6 sm:w-6 sm:text-[10px]">
                {article.author.name.charAt(0)}
              </div>
              <div className="min-w-0">
                <p className="break-words font-semibold text-white">{article.author.name}</p>
                {article.author.title ? <p className="break-words text-xs leading-5 text-slate-500">{article.author.title}</p> : null}
              </div>
            </div>
            <time dateTime={isoDate(article.updatedAt)} className="inline-flex w-full items-center gap-2 text-slate-400 sm:w-auto">
              <CalendarDays className="h-4 w-4 shrink-0 text-rose-200" />
              Updated {formatDate(article.updatedAt)}
            </time>
          </motion.div>
        </div>

        <motion.div className="relative" variants={item}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1rem] border border-white/10 bg-slate-950 shadow-[0_24px_70px_rgba(244,63,94,0.12)] sm:min-h-[300px] sm:rounded-[1.45rem]">
            {article.featuredImage ? (
              <SmartImage
                src={article.featuredImage}
                alt={article.title}
                fill
                priority
                variant="hero"
                sizes="(min-width: 1280px) 560px, (min-width: 768px) 90vw, 100vw"
                className="object-cover"
              />
            ) : null}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/86 via-slate-950/8 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 grid grid-cols-2 gap-2 sm:bottom-4 sm:left-4 sm:right-4">
              <HeroMetric icon={<Clock className="h-4 w-4" />} label="Reading Time" value={`${readingTime} min`} />
              <HeroMetric icon={<FileText className="h-4 w-4" />} label="Word Count" value={wordCount.toLocaleString()} />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4" variants={item}>
        <StatPill icon={<BookOpen className="h-4 w-4" />} label="Reading Time" value={`${readingTime} minutes`} />
        <StatPill icon={<FileText className="h-4 w-4" />} label="Word Count" value={wordCount.toLocaleString()} />
        <StatPill icon={<BadgeCheck className="h-4 w-4" />} label="Reviewed By" value={article.reviewedBy || article.factCheckedBy || "Editorial Team"} />
        <StatPill icon={<CheckCircle2 className="h-4 w-4" />} label="Reading Level" value={article.readingLevel || "Intermediate"} />
      </motion.div>

      <motion.div
        className="mt-4 rounded-xl border border-rose-200/18 bg-gradient-to-br from-rose-200/[0.09] via-white/[0.045] to-purple-200/[0.07] p-3 sm:p-4"
        variants={item}
      >
        <div className="mb-2 flex items-center gap-2 text-rose-100">
          <FileText className="h-4 w-4" />
          <p className="text-[11px] font-bold uppercase tracking-[0.18em]">Luxury Summary</p>
        </div>
        <p className="text-base leading-8 text-slate-200 sm:text-lg">{article.excerpt}</p>
      </motion.div>
    </motion.header>
  );
}

function TrustBadge({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <span className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.055] px-2.5 text-[10px] font-semibold text-slate-200 sm:min-h-9 sm:px-3 sm:text-xs">
      <span className="text-amber-200">{icon}</span>
      {label}
    </span>
  );
}

function StatPill({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/38 p-4">
      <div className="mb-2 flex items-center gap-2 text-rose-100">
        {icon}
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">{label}</p>
      </div>
      <p className="truncate text-sm font-semibold text-white">{value}</p>
    </div>
  );
}

function HeroMetric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/12 bg-slate-950/72 p-3 backdrop-blur-xl">
      <div className="mb-1 flex items-center gap-2 text-rose-100">
        {icon}
        <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-slate-500">{label}</span>
      </div>
      <p className="text-sm font-bold text-white">{value}</p>
    </div>
  );
}
