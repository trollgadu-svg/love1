'use client';

import Link from 'next/link';
import { getFeaturedArticle } from '@/modules/relationship/data';
import { HUB_BASE_PATH } from '@/modules/relationship/constants';

export function FeaturedGuide() {
  const article = getFeaturedArticle();

  if (!article) return null;

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Featured Guide
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Our most popular editorially reviewed relationship guide
          </p>
        </div>

        {/* Featured Card */}
        <Link
          href={`${HUB_BASE_PATH}/${article.category.slug}/${article.slug}`}
          className="group block relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-50 via-white to-purple-50 border border-gray-100 hover:border-rose-200/50 transition-all duration-500 hover:shadow-2xl hover:shadow-rose-500/10"
        >
          <div className="grid md:grid-cols-2 gap-0">
            {/* Content Side */}
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              {/* Category Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-100/80 text-rose-700 text-sm font-medium mb-6 w-fit">
                {article.category.name}
              </div>

              {/* Title */}
              <h3 className="font-['Playfair_Display'] text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 group-hover:text-rose-700 transition-colors">
                {article.title}
              </h3>

              {/* Excerpt */}
              <p className="text-gray-600 text-lg mb-8 leading-relaxed line-clamp-3">
                {article.excerpt}
              </p>

              {/* Meta & CTA */}
              <div className="flex items-center gap-6">
                <span className="flex items-center gap-2 text-sm text-gray-400">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {article.readingTime} min read
                </span>
                <span className="flex items-center gap-2 text-sm text-gray-400">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  Updated
                </span>
              </div>

              {/* Read Guide Button */}
              <div className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-purple-600 text-white font-semibold group-hover:shadow-lg group-hover:shadow-rose-500/25 transition-all">
                Read Guide
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>

            {/* Image Side */}
            <div className="relative min-h-[300px] md:min-h-full bg-gradient-to-br from-rose-100 to-purple-100 flex items-center justify-center p-8 md:p-12">
              <div className="relative w-full max-w-sm aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-rose-200 to-purple-200 shadow-xl">
                <div className="absolute inset-0 bg-gradient-to-br from-rose-400/20 to-purple-400/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-24 h-24 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342" />
                  </svg>
                </div>
              </div>
              {/* Floating glow */}
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-gradient-to-br from-rose-200/30 to-purple-200/30 rounded-full blur-3xl" />
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}