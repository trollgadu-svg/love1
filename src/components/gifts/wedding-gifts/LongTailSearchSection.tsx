'use client';

import { LongTailSearchSection as LongTailSearchType } from '@/data/wedding-gifts/data';

interface Props {
  sections: LongTailSearchType[];
}

export function LongTailSearchSection({ sections }: Props) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-xs uppercase tracking-[0.35em] text-amber-600 font-medium">More Gift Ideas</p>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950">
            Wedding Gifts For Every Need
          </h2>
          <p className="mt-4 max-w-6xl text-stone-600 text-lg leading-relaxed">
            From eco-friendly to last-minute, find the perfect gift for any situation.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {sections.map((section) => (
            <article
              key={section.slug}
              className="rounded-[32px] border border-stone-200 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-300/40 hover:shadow-lg"
            >
              <h3 className="text-xl font-bold text-slate-950 mb-3">{section.title}</h3>
              <p className="text-stone-600 leading-relaxed mb-4">{section.content}</p>
              <div className="flex flex-wrap gap-2">
                {section.suggestions.map((suggestion) => (
                  <span
                    key={suggestion}
                    className="inline-flex items-center rounded-full bg-amber-50 border border-amber-200/50 px-3 py-1.5 text-xs font-medium text-amber-700"
                  >
                    {suggestion}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}