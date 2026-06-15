"use client";

import { dateIdeas } from "@/data/dateIdeas";

export default function RelatedDateIdeas({
  currentSlug,
}: {
  currentSlug?: string;
}) {
  if (!currentSlug) return null;

  const currentIdea = dateIdeas.find((i) => i.slug === currentSlug);
  if (!currentIdea) return null;

  // Same category ideas first, then trending/other ideas
  const sameCategory = dateIdeas.filter(
    (i) => i.slug !== currentSlug && i.category === currentIdea.category
  );

  const otherIdeas = dateIdeas.filter(
    (i) => i.slug !== currentSlug && i.category !== currentIdea.category
  );

  // Pick: 2 from same category, 2 from other categories
  const selected = [
    ...sameCategory.slice(0, 2),
    ...otherIdeas.filter(
      (i) => !sameCategory.slice(0, 2).find((s) => s.slug === i.slug)
    ),
  ].slice(0, 4);

  if (selected.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-24">
      <div className="text-center mb-10 sm:mb-14">
        <span className="inline-block text-[#ff2f7b] uppercase tracking-[0.35em] text-xs font-black">
          You May Also Love
        </span>

        <h2 className="mt-4 text-[#09122C] font-black leading-[1.05] tracking-tight text-[clamp(28px,4.5vw,48px)]">
          Related Date Ideas
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-[#5c4e3e] leading-7">
          Discover more romantic experiences curated for unforgettable moments together.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {selected.map((item) => (
          <a
            key={item.slug}
            href={`/date-ideas/${item.slug}`}
            className="group bg-[#fffdf9] border border-[#e7dfd3] rounded-3xl p-7 transition-all duration-300 hover:border-[#ff2f7b]/30 hover:shadow-lg hover:-translate-y-1"
          >
            <div className="relative overflow-hidden rounded-2xl mb-5 aspect-[4/3]">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-3 left-3">
                <span className="inline-block rounded-full bg-white/20 backdrop-blur px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white font-semibold">
                  {item.category.replace("-", " ")}
                </span>
              </div>
            </div>

            <h3 className="text-lg font-bold text-[#09122C] group-hover:text-[#ff2f7b] transition-colors">
              {item.title}
            </h3>

            <p className="mt-2 text-sm text-[#5c4e3e] leading-6 line-clamp-2">
              {item.excerpt}
            </p>

            <div className="mt-4 flex items-center gap-3 text-xs text-[#5c4e3e]">
              <span>❤️ {item.romanceScore}/10</span>
              <span>•</span>
              <span>{item.budget}</span>
            </div>

            <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#ff2f7b] opacity-0 group-hover:opacity-100 transition-all">
              <span>Explore</span>
              <span aria-hidden="true">→</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}