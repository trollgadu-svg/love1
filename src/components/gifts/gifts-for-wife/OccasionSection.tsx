'use client';

import { memo } from 'react';
import { occasionSections } from '@/data/gifts-for-wife/data';

const renderParagraphs = (text: string) =>
  text.split('\n\n').map((paragraph, index) => (
    <p key={index} className="text-gray-700 mb-4 leading-relaxed">
      {paragraph.trim()}
    </p>
  ));

export const OccasionSection = memo(function OccasionSection() {
  return (
    <section id="gifts-by-occasion" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-white to-rose-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
          Gifts By Occasion
        </h2>
        <div className="space-y-8">
          {occasionSections.map((section) => (
            <div key={section.id} className="rounded-3xl border border-rose-200 bg-white p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{section.title}</h3>
              {renderParagraphs(section.content)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});