'use client';

import { memo } from 'react';
import { marriageStageSections } from '@/data/gifts-for-wife/data';

const renderParagraphs = (text: string) =>
  text.split('\n\n').map((paragraph, index) => (
    <p key={index} className="text-gray-700 mb-4 leading-relaxed">
      {paragraph.trim()}
    </p>
  ));

export const MarriageStageSection = memo(function MarriageStageSection() {
  return (
    <section id="marriage-stages" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
          Gifts By Marriage Stage
        </h2>
        <div className="grid grid-cols-1 gap-6">
          {marriageStageSections.map((section, index) => (
            <div key={index} className="rounded-3xl border border-rose-200 bg-rose-50 p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{section.title}</h3>
              {renderParagraphs(section.content)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});