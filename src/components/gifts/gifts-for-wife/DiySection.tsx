'use client';

import { memo } from 'react';
import { Lightbulb } from 'lucide-react';
import { diyGifts } from '@/data/gifts-for-wife/data';

export const DiySection = memo(function DiySection() {
  return (
    <section id="diy-gifts" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
          DIY Romantic Gifts For Wife
        </h2>

        <div className="space-y-6">
          {diyGifts.map((gift, index) => (
            <div key={index} className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border border-purple-200">
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-purple-600" />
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