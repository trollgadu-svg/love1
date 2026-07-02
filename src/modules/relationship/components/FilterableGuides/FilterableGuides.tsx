"use client";

import { useMemo } from "react";
import Link from "next/link";
import type { Article } from "@/modules/relationship/types";
import { useCategoryFilter, filterBySearch, sortArticles } from "@/modules/relationship/hooks/useCategoryFilter";
import { CategoryFilterBar } from "@/modules/relationship/components";

interface FilterableGuidesProps {
  articles: Article[];
  categorySlug: string;
}

export function FilterableGuides({ articles, categorySlug }: FilterableGuidesProps) {
  const { filters, debouncedSearch, updateFilter, reset } = useCategoryFilter();

  const suggestions = useMemo(() => articles.map((a) => a.title), [articles]);

  const filtered = useMemo(() => {
    const searched = filterBySearch(articles, debouncedSearch);
    return sortArticles(searched, filters.sort);
  }, [articles, debouncedSearch, filters.sort]);

  return (
    <section aria-label="Guides" className="mb-16 sm:mb-20">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-1 h-6 bg-gradient-to-b from-rose-400 to-purple-400 rounded-full" />
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Guides</h2>
      </div>

      <CategoryFilterBar
        filters={filters}
        onFilterChange={updateFilter}
        onReset={reset}
        resultCount={filtered.length}
        suggestions={suggestions}
      />

      {filtered.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <Link
              key={article.id}
              href={`/relationship-advice/${article.category.slug}/${article.slug}`}
              className="group block rounded-xl border border-white/5 bg-white/[0.02] overflow-hidden hover:border-rose-500/30 transition-all duration-300"
            >
              {article.featuredImage && (
                <div className="aspect-[16/9] overflow-hidden bg-slate-900">
                  <img
                    src={article.featuredImage}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
              )}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-white group-hover:text-rose-400 transition-colors mb-2 line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-sm text-white/40 line-clamp-2 mb-3">
                  {article.excerpt}
                </p>
                <div className="flex items-center gap-3 text-xs text-white/30">
                  <span>{article.readingTime} min read</span>
                  <span>•</span>
                  <span>{new Date(article.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="h-12 w-12 rounded-full bg-slate-800/50 border border-slate-700/50 flex items-center justify-center mb-4">
            <svg className="h-6 w-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">No guides found</h3>
          <p className="text-sm text-white/40 max-w-sm">Try adjusting your search or filter to find what you're looking for.</p>
        </div>
      )}
    </section>
  );
}
