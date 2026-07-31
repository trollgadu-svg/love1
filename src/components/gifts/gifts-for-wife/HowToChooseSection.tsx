'use client';

import { memo } from 'react';
import { howToChooseTips } from '@/data/gifts-for-wife/data';

export const HowToChooseSection = memo(function HowToChooseSection() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
          How To Choose The Perfect Gift For Your Wife
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {howToChooseTips.map((tip, index) => (
            <div key={index} className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-lg p-6 shadow-sm border border-rose-200">
              <h3 className="text-lg font-bold text-gray-900 mb-2">{tip.title}</h3>
              <p className="text-gray-700">{tip.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});