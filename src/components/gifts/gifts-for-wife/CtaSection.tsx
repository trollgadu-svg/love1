'use client';

import { memo } from 'react';
import Link from 'next/link';

export const CtaSection = memo(function CtaSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-rose-600 to-pink-600 text-white">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Celebrate The Woman You Love
        </h2>
        <p className="text-lg text-rose-100 mb-8">
          Your wife deserves to feel cherished. Choose a gift that honors your partnership and expresses your eternal commitment.
        </p>
        <Link
          href="/gifts"
          className="inline-block bg-white text-rose-600 font-bold py-3 px-8 rounded-lg hover:bg-rose-50 transition-colors"
        >
          Explore All Gift Categories
        </Link>
      </div>
    </section>
  );
});