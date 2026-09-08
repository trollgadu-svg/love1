'use client';

import { memo } from 'react';
import { uniqueGifts } from '@/data/gifts-for-wife/data';

export const UniqueGiftsSection = memo(function UniqueGiftsSection() {
  return (
    <section id="unique-gifts" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-white to-rose-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
          Unique Gifts For Wife
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {uniqueGifts.map((gift, index) => (
            <div key={index} className="rounded-3xl border border-rose-200 bg-white p-6 shadow-sm hover:shadow-lg transition">
              <h3 className="text-xl font-bold text-gray-900 mb-3">{gift.title}</h3>
              <p className="text-gray-700">{gift.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});