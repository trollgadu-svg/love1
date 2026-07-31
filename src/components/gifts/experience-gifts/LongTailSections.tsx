import type { LongTailSection } from '@/data/experience-gifts/longTail';

interface Props {
  sections: LongTailSection[];
  badge: string;
  title: string;
  subtitle: string;
}

export function LongTailSections({ sections, badge, title, subtitle }: Props) {
  return (
    <section className="bg-[#F8F5EF] px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">{badge}</span>
          <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-7xl text-[#111111]/60">{subtitle}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {sections.map((section) => (
            <article key={section.title} className="rounded-[24px] border border-[#111111]/10 bg-white p-6 transition hover:border-[#C9A96E]/50 hover:shadow-lg">
              <h3 className="text-lg font-light text-[#111111]">{section.title}</h3>
              <ul className="mt-4 space-y-2">
                {section.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-[#111111]/60">
                    <span className="h-1 w-1 rounded-full bg-[#C9A96E]/60 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}