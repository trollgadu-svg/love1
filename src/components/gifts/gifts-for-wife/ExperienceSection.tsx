'use client';

import { memo } from 'react';
import { experienceGifts } from '@/data/gifts-for-wife/data';

export const ExperienceSection = memo(function ExperienceSection() {
  return (
    <section id="experience-gifts" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
          Experience Gifts For Wife
        </h2>
        <p className="text-gray-600 mb-8 text-lg">
          The best gifts create memories you'll treasure forever as a couple.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {experienceGifts.map((experience, index) => (
            <div key={index} className="flex items-center gap-3 p-4 bg-white border border-rose-200 rounded-lg hover:border-rose-400 transition">
              <div className="w-3 h-3 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full flex-shrink-0"></div>
              <span className="text-gray-700 font-medium">{experience}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});