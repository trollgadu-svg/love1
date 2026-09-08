'use client';

import { memo } from 'react';
import { marriageTimeline } from '@/data/gifts-for-wife/data';

export const MarriageTimeline = memo(function MarriageTimeline() {
  return (
    <section id="marriage-timeline" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
          Marriage Timeline
        </h2>
        <div className="space-y-6">
          {marriageTimeline.map((stage) => (
            <div key={stage.stage} className="rounded-3xl border border-rose-200 bg-rose-50 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{stage.stage}</h3>
              <p className="text-gray-700">{stage.gift}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});