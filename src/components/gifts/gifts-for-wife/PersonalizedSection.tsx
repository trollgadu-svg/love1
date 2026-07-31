'use client';

import { memo } from 'react';
import { personalizedGifts } from '@/data/gifts-for-wife/data';

export const PersonalizedSection = memo(function PersonalizedSection() {
  return (
    <section id="personalized" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
          Personalized Gifts For Wife
        </h2>

        <div className="space-y-6">
          {personalizedGifts.map((gift, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-pink-600">
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {gift.title}
              </h3>
              <p className="text-gray-700">
                {gift.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});