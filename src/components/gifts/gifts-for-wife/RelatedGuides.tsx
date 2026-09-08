'use client';

import { memo } from 'react';
import Link from 'next/link';
import { relatedGuides } from '@/data/gifts-for-wife/data';

export const RelatedGuides = memo(function RelatedGuides() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
          Related Gift Guides
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {relatedGuides.map((guide, index) => (
            <Link
              key={index}
              href={guide.href}
              className="p-6 bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-200 rounded-lg hover:shadow-lg hover:border-rose-400 transition group"
            >
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-rose-600 transition">
                {guide.title} →
              </h3>
              <p className="text-gray-600">
                {guide.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
});