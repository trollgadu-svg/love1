'use client';

import { memo } from 'react';
import { longFormSections } from '@/data/gifts-for-wife/data';

export const LongFormContent = memo(function LongFormContent() {
  return (
    <section id="longform-content" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto prose prose-pink prose-lg">
        <h2>Gifts For Wife: Thoughtful, Timeless, and Luxurious</h2>
        {longFormSections.map((section, index) => (
          <div key={index}>
            <h3>{section.heading}</h3>
            {section.paragraphs.map((paragraph, paragraphIndex) => (
              <p key={paragraphIndex}>{paragraph}</p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
});