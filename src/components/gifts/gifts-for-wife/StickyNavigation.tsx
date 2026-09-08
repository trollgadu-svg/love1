'use client';

import { memo } from 'react';
import { stickyNavItems } from '@/data/gifts-for-wife/data';

export const StickyNavigation = memo(function StickyNavigation() {
  return (
    <section className="sticky top-16 z-10 bg-white border-b border-gray-200 py-4">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-4 md:p-5">
          <div className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-rose-600">Jump To</div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 md:gap-3 text-sm">
            {stickyNavItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-lg border border-gray-200 px-3 py-2 text-gray-700 hover:border-rose-300 hover:text-rose-700 transition text-center"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});