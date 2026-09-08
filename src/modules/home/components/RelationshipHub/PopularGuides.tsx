'use client';

import Link from 'next/link';
import { getPopularArticles } from '@/modules/relationship/data';
import { HUB_BASE_PATH } from '@/modules/relationship/constants';

export function PopularGuides() {
  const articles = getPopularArticles(6);

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-rose-50/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Popular Guides
          </h2>
          <p className="text-lg text-gray-500 max-w-6xl mx-auto">
            Most-read relationship advice from our experts
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`${HUB_BASE_PATH}/${article.category.slug}/${article.slug}`}
              className="group relative p-6 rounded-2xl bg-white border border-gray-100 hover:border-rose-200/50 transition-all duration-300 hover:shadow-xl hover:shadow-rose-500/5 hover:-translate-y-1"
            >
              {/* Category Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-600 text-xs font-medium mb-4">
                {article.category.name}
              </div>

              {/* Title */}
              <h3 className="font-semibold text-lg text-gray-900 group-hover:text-rose-600 transition-colors mb-3 line-clamp-2">
                {article.title}
              </h3>

              {/* Excerpt */}
              <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                {article.excerpt}
              </p>

              {/* Meta */}
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span>{article.readingTime} min read</span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  Updated
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}