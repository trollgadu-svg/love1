'use client';

import { memo } from 'react';
import { personalitySections } from '@/data/gifts-for-wife/data';

const renderParagraphs = (text: string) =>
  text.split('\n\n').map((paragraph, index) => (
    <p key={index} className="text-gray-700 mb-3 leading-relaxed">
      {paragraph.trim()}
    </p>
  ));

export const PersonalitySection = memo(function PersonalitySection() {
  return (
    <section id="gifts-by-personality" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-rose-50 to-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
          Gifts By Personality
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {personalitySections.map((section, index) => (
            <div key={index} className="rounded-3xl border border-rose-200 bg-white p-6 shadow-sm hover:shadow-lg transition">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{section.title}</h3>
              {renderParagraphs(section.content)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});