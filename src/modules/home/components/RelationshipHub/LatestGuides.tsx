'use client';

import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { getLatestArticles } from '@/modules/relationship/data';
import { HUB_BASE_PATH } from '@/modules/relationship/constants';

export function LatestGuides() {
  const articles = getLatestArticles(8);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showSwipeHint, setShowSwipeHint] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (showSwipeHint) setShowSwipeHint(false);
    };
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', handleScroll, { once: true });
      return () => el.removeEventListener('scroll', handleScroll);
    }
  }, [showSwipeHint]);

  return (
    <section className="py-12 md:py-20">
      <div className="max-w-6xl mx-auto">
        {/* Section Header + View All */}
        <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 mb-8">
          <div>
            <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl font-bold text-gray-900">
              Latest Articles
            </h2>
            <p className="text-sm text-gray-400 mt-1">Fresh relationship advice, updated regularly</p>
          </div>
          <Link
            href={HUB_BASE_PATH}
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-rose-500 hover:text-rose-600 transition-colors"
          >
            View All
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Desktop: 3-column grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 px-4 sm:px-6 lg:px-8">
          {articles.slice(0, 3).map((article) => (
            <DesktopCard key={article.slug} article={article} />
          ))}
        </div>

        {/* Mobile: iOS-style carousel */}
        <div className="md:hidden relative">
          {/* Swipe indicator */}
          {showSwipeHint && (
            <div className="absolute right-6 top-1/2 -translate-y-1/2 z-10 animate-pulse">
              <div className="flex items-center gap-1.5 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 shadow-lg border border-gray-100">
                <span className="text-[10px] font-medium text-gray-400">Swipe</span>
                <svg className="w-3.5 h-3.5 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          )}

          <div
            ref={scrollRef}
            className="overflow-x-auto scrollbar-hide px-4 py-2"
            style={{ scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' }}
          >
            <div className="flex gap-5" style={{ paddingRight: '24px' }}>
              {articles.slice(0, 8).map((article, i) => (
                <MobileCard key={article.slug} article={article} index={i} />
              ))}
              {/* View All card */}
              <Link
                href={HUB_BASE_PATH}
                className="snap-end shrink-0 w-[72px] flex flex-col items-center justify-center gap-2 group"
                aria-label="View all articles"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-rose-100 to-purple-100 border border-gray-200 flex items-center justify-center group-hover:bg-rose-200/50 transition-colors">
                  <svg className="w-5 h-5 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <span className="text-[10px] font-medium text-gray-400 whitespace-nowrap">View All</span>
              </Link>
            </div>
          </div>

          {/* Dot indicators */}
          <div className="flex items-center justify-center gap-1.5 mt-3">
            {articles.slice(0, 6).map((_, i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-rose-300/60"
                aria-hidden="true"
              />
            ))}
            <div className="w-1.5 h-1.5 rounded-full bg-rose-400/40" aria-hidden="true" />
            <div className="w-1.5 h-1.5 rounded-full bg-rose-300/30" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Desktop Card                                                       */
/* ------------------------------------------------------------------ */
function DesktopCard({ article }: { article: ReturnType<typeof getLatestArticles>[0] }) {
  return (
    <Link
      href={`${HUB_BASE_PATH}/${article.category.slug}/${article.slug}`}
      className="group relative overflow-hidden rounded-2xl bg-white border border-gray-100 hover:border-rose-200/50 transition-all duration-300 hover:shadow-xl hover:shadow-rose-500/5"
    >
      <div className="h-48 bg-gradient-to-br from-rose-100 to-purple-100 flex items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-white/60 backdrop-blur-sm flex items-center justify-center">
          <svg className="w-8 h-8 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
          </svg>
        </div>
      </div>
      <div className="p-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-600 text-xs font-medium mb-3">
          {article.category.name}
        </div>
        <h3 className="font-semibold text-gray-900 group-hover:text-rose-600 transition-colors mb-2 line-clamp-2">
          {article.title}
        </h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-4">{article.excerpt}</p>
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span>{article.readingTime} min read</span>
          <span>{new Date(article.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
        </div>
      </div>
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile iOS-style Card                                              */
/* ------------------------------------------------------------------ */
function MobileCard({ article, index }: { article: ReturnType<typeof getLatestArticles>[0]; index: number }) {
  const GRADIENTS = [
    'from-rose-200 via-pink-200 to-purple-200',
    'from-sky-200 via-indigo-200 to-purple-200',
    'from-emerald-200 via-teal-200 to-cyan-200',
    'from-amber-200 via-orange-200 to-rose-200',
    'from-purple-200 via-fuchsia-200 to-pink-200',
    'from-teal-200 via-cyan-200 to-sky-200',
    'from-rose-200 via-pink-200 to-amber-200',
    'from-indigo-200 via-purple-200 to-fuchsia-200',
  ];

  return (
    <Link
      href={`${HUB_BASE_PATH}/${article.category.slug}/${article.slug}`}
      className="snap-start shrink-0 group outline-none"
      style={{ width: 'min(88vw, 360px)' }}
      aria-label={`Read ${article.title}`}
    >
      <div className="relative overflow-hidden rounded-3xl bg-white shadow-sm border border-gray-100/80 active:scale-[0.98] transition-transform duration-200">
        {/* Hero Image Area */}
        <div className={`relative h-52 bg-gradient-to-br ${GRADIENTS[index % GRADIENTS.length]} flex items-center justify-center overflow-hidden`}>
          {/* Decorative circles */}
          <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/20" />
          <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-white/15" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-white/40 backdrop-blur-sm flex items-center justify-center shadow-inner">
            <svg className="w-10 h-10 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
            </svg>
          </div>

          {/* Floating Category Badge */}
          <div className="absolute top-4 left-4 z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-md text-xs font-semibold text-rose-600 shadow-sm border border-white/50">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
              {article.category.name}
            </span>
          </div>

          {/* Reading Time Chip */}
          <div className="absolute top-4 right-4 z-10">
            <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-black/20 backdrop-blur-md text-[10px] font-medium text-white/90">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {article.readingTime} min
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Title */}
          <h3 className="font-['Playfair_Display'] text-lg font-bold text-gray-900 leading-snug mb-2 line-clamp-2 group-hover:text-rose-600 transition-colors">
            {article.title}
          </h3>

          {/* Excerpt - 3 lines */}
          <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 mb-4">
            {article.excerpt}
          </p>

          {/* Metadata + Read Guide */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[11px] text-gray-400">
              <span className="font-medium">{new Date(article.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
              <span className="text-gray-300">·</span>
              <span>{article.readingTime} min read</span>
            </div>

            {/* Read Guide Pill */}
            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-rose-50 to-purple-50 text-[11px] font-semibold text-rose-600 border border-rose-200/50 group-hover:from-rose-100 group-hover:to-purple-100 group-hover:border-rose-300/50 transition-all duration-200">
              Read Guide
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}