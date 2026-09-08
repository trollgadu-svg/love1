/**
 * Hero section — premium magazine-style hero with stats.
 */
import { memo } from 'react';
import { StatCard } from './shared';

const STATS = [
  { value: '18', label: 'Min Read' },
  { value: '101', label: 'Ideas' },
  { value: '25', label: 'DIY Ideas' },
  { value: 'Updated 2026', label: 'LoveVerse' },
];

export const HeroSection = memo(function HeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-linear-to-br from-amber-50 via-white to-orange-100 py-24 px-4 sm:px-6 lg:px-8"
      aria-label="Hero"
    >
      {/* Background decorative gradient */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(251,191,36,0.18),transparent_40%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.32em] text-amber-700">
          LoveVerse Gift Guide
        </p>

        <h1 className="mt-6 text-5xl font-semibold tracking-tight text-gray-900 sm:text-6xl leading-tight">
          101 Romantic Surprise Box Ideas
        </h1>

        <div className="mt-8 space-y-4 text-xl text-gray-700 sm:text-2xl leading-snug">
          <p>Some gifts are opened.</p>
          <p>The best surprise boxes are experienced.</p>
          <p>
            Discover personalized keepsakes, love letters, luxury treats, and
            unforgettable ways to surprise the one you love.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {STATS.map((stat) => (
            <StatCard key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
});