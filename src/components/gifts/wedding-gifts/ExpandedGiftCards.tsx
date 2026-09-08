'use client';

import { GiftWithGuidance } from '@/data/wedding-gifts/data';

interface Props {
  gifts: GiftWithGuidance[];
  title: string;
  subtitle: string;
  badge?: string;
  id?: string;
}

export function ExpandedGiftCards({ gifts, title, subtitle, badge, id }: Props) {
  return (
    <section id={id} className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          {badge && <p className="text-xs uppercase tracking-[0.35em] text-amber-600 font-medium">{badge}</p>}
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950">{title}</h2>
          <p className="mt-4 max-w-6xl text-stone-600 text-lg leading-relaxed">{subtitle}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {gifts.map((gift) => (
            <article
              key={gift.name}
              className="group rounded-[32px] border border-stone-200 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-300/50 hover:shadow-lg hover:shadow-amber-200/10"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-2xl font-bold text-slate-950">{gift.name}</h3>
                <span className="text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity text-xl">→</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 mt-4">
                <div className="space-y-2">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-amber-600 font-semibold">Best for</span>
                    <p className="text-sm text-stone-700 mt-0.5">{gift.bestFor}</p>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-amber-600 font-semibold">Budget</span>
                    <p className="text-sm text-stone-700 mt-0.5">
                      <span className="font-medium">{gift.budgetUsd}</span>
                      {' / '}
                      <span className="font-medium">{gift.budgetInr}</span>
                    </p>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-amber-600 font-semibold">Best occasion</span>
                    <p className="text-sm text-stone-700 mt-0.5">{gift.bestOccasion}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-emerald-600 font-semibold">Why it works</span>
                    <p className="text-sm text-stone-700 mt-0.5">{gift.whyItWorks}</p>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-rose-600 font-semibold">Possible downside</span>
                    <p className="text-sm text-stone-500 mt-0.5">{gift.possibleDownside}</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-stone-100">
                <div className="flex items-start gap-2">
                  <span className="text-amber-500 mt-0.5">✎</span>
                  <p className="text-sm italic text-stone-600">{gift.editorialVerdict}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}