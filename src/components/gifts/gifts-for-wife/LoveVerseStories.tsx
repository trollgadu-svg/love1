'use client';

import { memo } from 'react';
import { loveVerseStories } from '@/data/gifts-for-wife/data';

export const LoveVerseStories = memo(function LoveVerseStories() {
  return (
    <section id="loveverse-stories" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-rose-50 to-pink-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
          LoveVerse Stories
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {loveVerseStories.map((story) => (
            <div key={story.title} className="rounded-3xl border border-rose-200 bg-white p-6 shadow-sm hover:shadow-lg transition">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{story.title}</h3>
              <p className="text-gray-700">{story.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});