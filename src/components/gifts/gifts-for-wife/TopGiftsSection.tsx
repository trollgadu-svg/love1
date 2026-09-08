'use client';

import { memo } from 'react';
import { Heart } from 'lucide-react';
import { topGifts } from '@/data/gifts-for-wife/data';

export const TopGiftsSection = memo(function TopGiftsSection() {
  return (
    <section id="best-gifts" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
          Best Gifts For Wife
        </h2>
        <p className="text-gray-600 mb-8 text-lg">
          These gifts celebrate your marriage and express the depth of your commitment.
        </p>

        <div className="space-y-6">
          {topGifts.map((gift, index) => (
            <div key={index} className="p-6 bg-gradient-to-r from-rose-50 to-pink-50 rounded-lg border border-rose-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-600" />
                {gift.title}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {gift.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});