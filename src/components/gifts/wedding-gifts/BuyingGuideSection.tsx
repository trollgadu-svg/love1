'use client';

import { GuideSection } from '@/data/wedding-gifts/data';

interface Props {
  sections: GuideSection[];
  title: string;
  subtitle: string;
  id?: string;
}

export function BuyingGuideSection({ sections, title, subtitle, id }: Props) {
  return (
    <section id={id} className="bg-stone-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <p className="text-xs uppercase tracking-[0.35em] text-amber-600 font-medium">Buying Guide</p>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950">{title}</h2>
          <p className="mt-4 max-w-7xl text-stone-600 text-lg leading-relaxed">{subtitle}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {sections.map((section) => (
            <article
              key={section.title}
              className="rounded-[32px] border border-stone-200 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-300/40 hover:shadow-lg"
            >
              <h3 className="text-xl font-bold text-slate-950 mb-3">{section.title}</h3>
              <p className="text-stone-600 leading-relaxed mb-4">{section.content}</p>
              {section.bullets && (
                <ul className="space-y-2">
                  {section.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-stone-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-400/60 mt-2 flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}