'use client';

import Link from 'next/link';

export function AIAdvisorCard() {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-rose-50 to-purple-50 border border-rose-100/50">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-rose-200/30 to-purple-200/30 rounded-full blur-3xl" />
          </div>
          <div className="relative z-10 p-8 md:p-12 text-center">
            <h2 className="font-['Playfair_Display'] text-2xl md:text-4xl font-bold text-gray-900 mb-3">
              LoveVerse Relationship Advisor
            </h2>
            <p className="text-base text-gray-500 max-w-6xl mx-auto mb-6">
              Personalized guidance powered by our relationship library — free, private, and available 24/7.
            </p>

            <Link
              href="/relationship-advisor"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-purple-600 text-white font-semibold text-sm shadow-lg shadow-rose-500/25 hover:shadow-xl hover:shadow-rose-500/30 hover:scale-[1.02] transition-all duration-300"
            >
              Get Personalized Guidance
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}