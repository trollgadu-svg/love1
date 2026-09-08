'use client';

import { memo } from 'react';
import { romanticQuote } from '@/data/gifts-for-wife/data';

export const QuoteSection = memo(function QuoteSection() {
  return (
    <section className="py-10 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-white via-rose-50 to-pink-50">
      <div className="max-w-6xl mx-auto rounded-3xl border border-rose-200 bg-white p-10 text-center shadow-sm">
        <p className="text-xl sm:text-2xl font-semibold text-gray-900">{romanticQuote}</p>
      </div>
    </section>
  );
});