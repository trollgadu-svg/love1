'use client';

import { memo } from 'react';
import { AlertCircle } from 'lucide-react';
import { mistakes } from '@/data/gifts-for-wife/data';

export const MistakesSection = memo(function MistakesSection() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
          Gift Mistakes To Avoid
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mistakes.map((mistake, index) => (
            <div key={index} className="p-6 bg-red-50 border border-red-200 rounded-lg">
              <h3 className="text-lg font-bold text-red-900 mb-2 flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                {mistake.title}
              </h3>
              <p className="text-red-800">{mistake.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});