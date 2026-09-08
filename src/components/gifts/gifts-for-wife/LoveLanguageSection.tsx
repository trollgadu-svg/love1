'use client';

import { memo } from 'react';
import { loveLanguageSections } from '@/data/gifts-for-wife/data';

export const LoveLanguageSection = memo(function LoveLanguageSection() {
  return (
    <section id="love-language" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
          Love Language Gift Ideas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {loveLanguageSections.map((item) => (
            <div key={item.label} className="rounded-3xl border border-rose-200 bg-rose-50 p-6 shadow-sm transition hover:shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{item.label}</h3>
              <p className="text-gray-700">{item.advice}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});