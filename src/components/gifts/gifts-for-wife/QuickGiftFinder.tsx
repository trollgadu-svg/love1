'use client';

import { memo } from 'react';
import { quickFinderCategories } from '@/data/gifts-for-wife/data';

export const QuickGiftFinder = memo(function QuickGiftFinder() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 text-center">
          Find The Perfect Gift For Your Wife
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {quickFinderCategories.map((category, index) => (
            <div key={index} className="p-4 sm:p-6 bg-white rounded-lg border border-gray-200 hover:border-rose-300 hover:shadow-md transition">
              <div className="text-3xl sm:text-4xl mb-2">{category.emoji}</div>
              <h3 className="font-bold text-gray-900 mb-1 text-sm sm:text-base">{category.label}</h3>
              <p className="text-xs sm:text-sm text-gray-600">{category.items}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});