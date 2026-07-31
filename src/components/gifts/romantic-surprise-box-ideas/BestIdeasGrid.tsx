/**
 * Best Ideas Grid — premium grid of the top 10 surprise box ideas.
 */
import { memo } from 'react';
import { BEST_IDEAS, BEST_IDEA_DESCRIPTIONS } from '@/data/romantic-surprise-box-ideas/data';

export const BestIdeasGrid = memo(function BestIdeasGrid() {
  return (
    <section id="best-ideas" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-amber-700">
            Best Romantic Surprise Box Ideas
          </p>
          <h2 className="mt-4 text-4xl font-semibold text-gray-900">
            Gifts That Feel Like a Story
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BEST_IDEAS.map((idea) => (
            <article
              key={idea}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="text-2xl font-semibold text-gray-900">{idea}</h3>
              <p className="mt-3 text-gray-600">
                {BEST_IDEA_DESCRIPTIONS[idea] || ''}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
});