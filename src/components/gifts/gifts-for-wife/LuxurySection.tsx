'use client';

import { memo } from 'react';
import { Sparkles } from 'lucide-react';
import { luxuryGifts } from '@/data/gifts-for-wife/data';

export const LuxurySection = memo(function LuxurySection() {
  return (
    <section id="luxury" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-rose-50 to-pink-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
          Luxury Gifts For Wife
        </h2>
        <p className="text-gray-600 mb-10 text-lg">
          Premium gifts that show extraordinary appreciation for the woman in your life.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {luxuryGifts.map((category, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-sm border border-rose-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-rose-600" />
                {category.category}
              </h3>
              <ul className="space-y-2">
                {category.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-rose-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});