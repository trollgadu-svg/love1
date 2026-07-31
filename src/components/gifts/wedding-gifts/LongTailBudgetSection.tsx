'use client';

import { LongTailSection } from '@/data/wedding-gifts/data';

interface Props {
  sections: LongTailSection[];
}

export function LongTailBudgetSection({ sections }: Props) {
  return (
    <>
      {sections.map((section) => (
        <section key={section.budgetLabel} className="py-20 px-4 sm:px-6 lg:px-8 bg-white even:bg-stone-50">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12">
              <p className="text-xs uppercase tracking-[0.35em] text-amber-600 font-medium">Budget Guide</p>
              <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950">
                Wedding Gifts {section.budgetLabel}
              </h2>
              <p className="mt-4 max-w-7xl text-stone-600 text-lg leading-relaxed">
                {section.description}
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {section.gifts.map((gift) => (
                <article
                  key={gift.name}
                  className="group rounded-[32px] border border-stone-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-300/40 hover:shadow-lg"
                >
                  <h3 className="text-xl font-bold text-slate-950">{gift.name}</h3>
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-stone-500">
                      <span className="font-semibold text-amber-600">{gift.budgetUsd}</span>
                      <span className="text-stone-300">|</span>
                      <span className="font-semibold text-amber-600">{gift.budgetInr}</span>
                    </div>
                    <p className="text-sm text-stone-600"><span className="font-semibold">Best for:</span> {gift.bestFor}</p>
                    <p className="text-sm text-stone-600"><span className="font-semibold">Occasion:</span> {gift.bestOccasion}</p>
                    <p className="text-sm text-stone-600">{gift.whyItWorks}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-stone-100">
                    <p className="text-xs italic text-stone-500">&ldquo;{gift.editorialVerdict}&rdquo;</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}