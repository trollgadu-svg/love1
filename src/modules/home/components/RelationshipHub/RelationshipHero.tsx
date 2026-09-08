'use client';

import Link from 'next/link';
import { HUB_BASE_PATH } from '@/modules/relationship/constants';

export function RelationshipHero() {
  return (
    <section className="relative min-h-[40vh] md:min-h-[50vh] flex items-center justify-center overflow-hidden">
      {/* Luxury Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-rose-50/60 to-purple-50/40" />
      
      {/* Floating Gradient Blobs */}
      <div className="absolute top-1/3 -left-24 w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full bg-gradient-to-br from-rose-200/40 to-pink-200/30 blur-3xl animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-1/3 -right-24 w-[250px] h-[250px] md:w-[350px] md:h-[350px] rounded-full bg-gradient-to-br from-purple-200/40 to-rose-200/30 blur-3xl animate-pulse" style={{ animationDuration: '10s' }} />

      {/* Noise Texture */}
      <div className="absolute inset-0 opacity-[0.02] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJmIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1Ii8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2YpIiBvcGFjaXR5PSIwIi8+PC9zdmc+')] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-10 md:py-14">
        {/* Headline - Single line */}
        <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.15] mb-3">
          <span className="text-gray-900">Relationship </span>
          <span className="bg-gradient-to-r from-rose-600 via-purple-600 to-rose-600 bg-clip-text text-transparent">Advice Hub</span>
        </h2>

        {/* Subtitle - 2 lines max */}
        <p className="max-w-6xl mx-auto text-sm sm:text-base md:text-lg text-gray-500 mb-6 leading-relaxed line-clamp-2">
          editorially reviewed relationship advice, dating tips, trust-building guides, communication strategies and healthy relationship resources.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href={HUB_BASE_PATH}
            className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-purple-600 text-white font-semibold text-sm sm:text-base shadow-lg shadow-rose-500/25 hover:shadow-xl hover:shadow-rose-500/30 hover:scale-[1.02] transition-all duration-300"
          >
            Browse Guides
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <Link
            href="/attachment-style-test"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-200 bg-white/70 backdrop-blur-sm text-gray-700 font-semibold text-sm sm:text-base hover:border-rose-300 hover:text-rose-600 hover:bg-rose-50/50 transition-all duration-300"
          >
            Take Relationship Quiz
            <svg className="w-4 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}