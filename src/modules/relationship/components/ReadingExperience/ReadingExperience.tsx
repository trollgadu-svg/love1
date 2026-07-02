"use client";

import React from "react";
import { ReadingProgress } from "../ReadingProgress/ReadingProgress";
import { FloatingTOC } from "../FloatingTOC/FloatingTOC";
import { ReadingTime } from "../ReadingTime/ReadingTime";
import { ShareBar } from "../ShareBar/ShareBar";
import { AuthorCard } from "../AuthorCard/AuthorCard";
import { TableOfContents } from "@/modules/relationship/types";

interface ReadingExperienceProps {
  articleId: string;
  title: string;
  authorName: string;
  authorCredentials: string;
  authorAvatar: string;
  readingTime: number;
  tableOfContents: TableOfContents[];
  publishedAt: string;
  updatedAt: string;
  children: React.ReactNode;
}

export function ReadingExperience({
  articleId,
  title,
  authorName,
  authorCredentials,
  authorAvatar,
  readingTime,
  tableOfContents,
  publishedAt,
  updatedAt,
  children,
}: ReadingExperienceProps) {
  const [showBackToTop, setShowBackToTop] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState<string | null>(null);

  React.useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="reading-experience">
      <ReadingProgress />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          {/* Main content */}
          <div className="lg:col-span-9">
            {/* Article header */}
            <header className="mb-8">
              <h1 className="text-sm font-bold text-white mb-2 leading-snug sm:text-base md:text-lg lg:text-xl">
                {title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-slate-400">
                <ReadingTime wordCount={readingTime * 200} />
                <span>•</span>
                <time dateTime={publishedAt}>
                  Published {new Date(publishedAt).toLocaleDateString()}
                </time>
                {updatedAt !== publishedAt && (
                  <>
                    <span>•</span>
                    <time dateTime={updatedAt}>
                      Updated {new Date(updatedAt).toLocaleDateString()}
                    </time>
                  </>
                )}
              </div>
            </header>

            {/* Quick answer summary for GEO/AEO */}
            <section className="mb-8 rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6 md:p-8">
              <h2 className="text-lg font-semibold text-white mb-3">Quick Answer</h2>
              <p className="text-slate-300 leading-relaxed">
                Relationship advice encompasses guidance, tips, and strategies to help individuals and couples
                build healthier, more fulfilling relationships. This includes improving communication, building
                trust, resolving conflicts, and creating emotional intimacy.
              </p>
            </section>

            {/* Article content */}
            <article className="prose prose-lg prose-invert max-w-none">
              {children}
            </article>

            {/* Key takeaways */}
            <section className="mt-10 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 sm:p-6 md:p-8">
              <h2 className="text-lg font-semibold text-emerald-400 mb-4">Key Takeaways</h2>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-slate-300">
                  <svg className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75" />
                  </svg>
                  Effective communication is the foundation of healthy relationships
                </li>
                <li className="flex items-start gap-2 text-slate-300">
                  <svg className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75" />
                  </svg>
                  Trust and respect are built through consistent actions
                </li>
                <li className="flex items-start gap-2 text-slate-300">
                  <svg className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75" />
                  </svg>
                  Every relationship requires ongoing effort and commitment
                </li>
              </ul>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 space-y-8">
              {/* Table of contents */}
              {tableOfContents.length > 0 && (
                <FloatingTOC items={tableOfContents} />
              )}

              {/* Share */}
              <ShareBar title={title} slug={articleId} />

              {/* Author card */}
              <AuthorCard
                author={{
                  name: authorName,
                  credentials: authorCredentials,
                  image: authorAvatar,
                }}
              />
            </div>
          </aside>
        </div>
      </div>

      {/* Back to top button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 rounded-full bg-rose-500 p-3 text-white shadow-lg transition-all hover:bg-rose-600"
          aria-label="Back to top"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
          </svg>
        </button>
      )}
    </div>
  );
}