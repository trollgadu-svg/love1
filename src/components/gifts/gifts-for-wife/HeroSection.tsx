'use client';

import { memo } from 'react';
import Link from 'next/link';

export const HeroSection = memo(function HeroSection() {
  return (
    <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-rose-50 via-white to-pink-50">
      <div className="max-w-6xl mx-auto">
        <nav aria-label="Breadcrumb" className="inline-flex items-center gap-2 text-sm text-gray-600 mb-6">
          <Link href="/" className="hover:text-rose-700">Home</Link>
          <span>/</span>
          <Link href="/gifts" className="hover:text-rose-700">Gifts</Link>
          <span>/</span>
          <span className="font-semibold text-gray-900" aria-current="page">Gifts For Wife</span>
        </nav>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Best Gifts For Wife (2026):<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-pink-600">
            Romantic & Luxury Ideas
          </span>
        </h1>
        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-6">
          Celebrate the woman who shares your life with gifts that express your devotion and appreciation. From luxurious experiences to personalized keepsakes, these ideas will make her feel truly cherished. Whether it's your first year of marriage or your fiftieth anniversary, discover meaningful gifts that honor your partnership.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8 text-sm text-gray-700">
          <div className="rounded-full bg-white border border-gray-200 px-4 py-3 text-center">18 Min Read</div>
          <div className="rounded-full bg-white border border-gray-200 px-4 py-3 text-center">100+ Gift Ideas</div>
          <div className="rounded-full bg-white border border-gray-200 px-4 py-3 text-center">Updated 2026</div>
          <div className="rounded-full bg-white border border-gray-200 px-4 py-3 text-center">editorially reviewed</div>
        </div>
        <div className="flex flex-wrap gap-2 sm:gap-3">
          <span className="inline-block bg-rose-100 text-rose-700 px-4 py-2 rounded-full text-sm font-semibold">
            Editorial Gift Strategy
          </span>
          <span className="inline-block bg-pink-100 text-pink-700 px-4 py-2 rounded-full text-sm font-semibold">
            By Occasion & Stage
          </span>
          <span className="inline-block bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold">
            Stories & Timeline
          </span>
        </div>
      </div>
    </section>
  );
});