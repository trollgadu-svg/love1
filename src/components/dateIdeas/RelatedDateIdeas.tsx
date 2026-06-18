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

  const sameCategory = dateIdeas.filter(
    (i) => i.slug !== currentSlug && i.category === currentIdea.category
  );

  const otherIdeas = dateIdeas.filter(
    (i) => i.slug !== currentSlug && i.category !== currentIdea.category
  );

  const selected = [
    ...sameCategory.slice(0, 5),
    ...otherIdeas.filter(
      (i) => !sameCategory.slice(0, 4).find((s) => s.slug === i.slug)
    ),
  ].slice(0, 6);

  if (selected.length === 0) return null;

  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-amber-500/[0.02] rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
              You May Also Love
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
            <span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">
              Related Date Ideas
            </span>
          </h2>

          <p className="mx-auto mt-3 md:mt-4 max-w-2xl text-xs md:text-base leading-6 md:leading-7 text-white/40">
            Discover more romantic experiences curated for unforgettable moments together.
          </p>
        </div>

        {/* Mobile App Feed Style - Full width cards stacked vertically */}
        <div className="md:hidden space-y-3">
          {selected.map((item) => (
            <a
              key={item.slug}
              href={`/date-ideas/${item.slug}`}
              className="group flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-3.5 transition-all duration-300 active:scale-[0.98] active:bg-white/[0.04]"
            >
              {/* Thumbnail */}
              <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${item.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-1 left-1.5">
                  <span className="text-[6px] uppercase tracking-[0.15em] text-amber-400 font-semibold">
                    {item.category.replace("-", " ")}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-white/90 leading-tight line-clamp-1">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-[10px] text-white/40 leading-4 line-clamp-1">
                  {item.excerpt}
                </p>
                <div className="mt-1.5 flex items-center gap-2 text-[8px] text-white/30">
                  <span className="text-amber-400">❤️</span>
                  <span>{item.romanceScore}/10</span>
                  <span>•</span>
                  <span>{item.budget}</span>
                </div>
              </div>

              {/* Arrow */}
              <div className="flex-shrink-0 text-white/20 group-hover:text-amber-400 transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </a>
          ))}
        </div>

        {/* Desktop: Grid */}
        <div className="hidden md:grid gap-5 md:gap-6 md:grid-cols-2 xl:grid-cols-4">
          {selected.slice(0, 4).map((item) => (
            <a
              key={item.slug}
              href={`/date-ideas/${item.slug}`}
              className="group rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-5 md:p-7 transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-1"
            >
              <div className="relative overflow-hidden rounded-xl md:rounded-2xl mb-5 aspect-[4/3]">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-all duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${item.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/60 to-transparent" />
                <div className="absolute bottom-2 md:bottom-3 left-2 md:left-3">
                  <span className="inline-block rounded-full border border-amber-500/10 bg-amber-500/5 px-2.5 py-1 text-[8px] md:text-[10px] uppercase tracking-[0.2em] text-amber-400 font-semibold">
                    {item.category.replace("-", " ")}
                  </span>
                </div>
              </div>

              <h3 className="text-base md:text-lg font-bold text-white/80 group-hover:text-amber-400 transition-colors">
                {item.title}
              </h3>

              <p className="mt-2 text-xs md:text-sm text-white/40 leading-6 line-clamp-2">
                {item.excerpt}
              </p>

              <div className="mt-3 md:mt-4 flex items-center gap-3 text-[10px] md:text-xs text-white/30">
                <span className="text-amber-400">❤️</span> {item.romanceScore}/10
                <span>•</span>
                <span>{item.budget}</span>
              </div>

              <div className="mt-4 md:mt-5 inline-flex items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-amber-400 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span>Explore</span>
                <span className="text-lg leading-none" aria-hidden="true">→</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}