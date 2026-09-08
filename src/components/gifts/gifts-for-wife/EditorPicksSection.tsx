'use client';

import { memo } from 'react';
import { editorPicks } from '@/data/gifts-for-wife/data';

export const EditorPicksSection = memo(function EditorPicksSection() {
  return (
    <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">LoveVerse Editor's Choice</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {editorPicks.map((pick, index) => (
            <div key={index} className="rounded-3xl border border-rose-200 bg-rose-50 p-6 shadow-sm hover:shadow-lg transition">
              <p className="text-sm font-semibold text-rose-700 mb-2">{pick.title}</p>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{pick.item}</h3>
              <p className="text-gray-700">{pick.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});