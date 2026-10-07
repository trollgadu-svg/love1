"use client";

import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import { SmartImage } from "@/components/ui/SmartImage";
import Link from "next/link";
import { dateIdeas } from "@/data/dateIdeas";

const CATEGORIES = ["All", "Romantic", "Luxury", "Anniversary", "Beach", "Travel", "Indoor", "Outdoor", "Cheap", "Cute", "Valentine's Day", "Proposal", "Honeymoon", "Summer", "Winter"] as const;

const INITIAL_VISIBLE = 25; // 1 featured + 24 grid items
const LOAD_MORE_COUNT = 24;

function getRomanceStars(score: number) {
  const full = Math.floor(score / 2);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

function formatSlugForDisplay(category: string) {
  return category;
}

function getGridExcerpt(idea: typeof dateIdeas[number]) {
  if (idea.slug === "sunset-sailboat-anniversary") {
    return "An anniversary sailboat date gives the couple unhurried time on the water, with the changing sunset as a shared focus for conversation and reflection.";
  }

  if (idea.slug === "mountain-picnic-hike-anniversary") {
    return "For an anniversary built around a shared challenge, the hike leads toward a viewpoint before the couple pauses for a picnic and time to reflect.";
  }

  return idea.excerpt;
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className || "w-2.5 h-2.5 md:w-3.5 md:h-3.5"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg className={className || "w-2.5 h-2.5 md:w-3.5 md:h-3.5"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg className={className || "w-2.5 h-2.5 md:w-3.5 md:h-3.5"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}

export default function DateIdeasGrid() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  const gridRef = useRef<HTMLDivElement>(null);

  // Reset visible count when category changes
  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE);
  }, [activeCategory]);

  const filteredIdeas = useMemo(() => {
    if (activeCategory === "All") return dateIdeas;
    return dateIdeas.filter((idea) => {
      const cat = idea.category.toLowerCase();
      const title = idea.title.toLowerCase();
      const search = activeCategory.toLowerCase();
      return cat.includes(search) || title.includes(search);
    });
  }, [activeCategory]);

  const featured = filteredIdeas[0];
  const visibleIdeas = filteredIdeas.slice(1, visibleCount);
  const hasMore = filteredIdeas.length > visibleCount;
  const totalCount = filteredIdeas.length;

  // Split visible ideas: first 6 as small cards, rest as wide cards
  const smallCards = visibleIdeas.slice(0, 6);
  const wideCards = visibleIdeas.slice(6);

  const handleLoadMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(prev + LOAD_MORE_COUNT, filteredIdeas.length));
  }, [filteredIdeas.length]);

  return (
    <section className="w-full" ref={gridRef}>
      {/* Category Filter */}
      <div className="mb-8 md:mb-14 -mx-2 overflow-x-auto scrollbar-hide">
        <div className="flex gap-2 px-2 pb-2 min-w-max justify-center">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap rounded-full px-4 py-2 md:px-5 md:py-2.5 text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-amber-500 to-rose-500 text-black shadow-lg shadow-amber-500/25 scale-105"
                  : "bg-white/5 text-white/50 border border-white/10 hover:border-amber-500/30 hover:text-amber-400"
              }`}
            >
              {cat === "All" ? "✦ All Ideas" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Total count indicator */}
      <div className="text-center mb-6 md:mb-8">
        <p className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-white/30">
          {totalCount} {totalCount === 1 ? "Idea" : "Ideas"} Available
        </p>
      </div>

      {/* Empty State */}
      {filteredIdeas.length === 0 && (
        <div className="text-center py-16 md:py-20">
          <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-amber-500/10 mb-4 md:mb-6">
            <span className="text-2xl md:text-4xl">🔍</span>
          </div>
          <p className="text-base md:text-xl font-semibold text-white/60">No date ideas found</p>
          <p className="mt-1 md:mt-2 text-xs md:text-sm text-white/30">Try a different category</p>
        </div>
      )}

      {/* Grid */}
      {filteredIdeas.length > 0 && (
        <>
          <div className="grid grid-cols-12 gap-3 md:gap-5 lg:gap-6">
            {/* ─── Featured Card ─── */}
            {featured && (
              <Link
                href={`/date-ideas/${featured.slug}`}
                className="group relative col-span-12 lg:col-span-7 row-span-2 overflow-hidden rounded-2xl md:rounded-3xl bg-slate-900 min-h-[320px] md:min-h-[400px] lg:min-h-[500px]"
              >
                <SmartImage
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  variant="featured"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                {/* Top badges */}
                <div className="absolute top-3 md:top-5 left-3 md:left-5 right-3 md:right-5 flex items-start justify-between z-10">
                  <div className="flex flex-wrap gap-1.5 md:gap-2">
                    <span className="rounded-full bg-white/10 backdrop-blur-xl border border-white/10 px-2.5 py-1 md:px-4 md:py-1.5 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400">
                      {formatSlugForDisplay(featured.category)}
                    </span>
                    {featured.budget && (
                      <span className="rounded-full bg-white/5 backdrop-blur-xl border border-white/10 px-2.5 py-1 md:px-4 md:py-1.5 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.15em] text-white/60">
                        {featured.budget}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-0.5 text-amber-400 text-[10px] md:text-sm tracking-wider">
                    {getRomanceStars(featured.romanceScore)}
                  </div>
                </div>

                {/* Bottom Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 lg:p-10 z-10">
                  <h3 className="text-lg sm:text-xl md:text-2xl lg:text-4xl font-extrabold tracking-tight leading-[1.1]">{featured.title}</h3>
                  <p className="mt-1 md:mt-3 max-w-3xl text-[10px] sm:text-xs md:text-sm lg:text-base leading-relaxed text-white/50 line-clamp-1 sm:line-clamp-2">{getGridExcerpt(featured)}</p>
                  <div className="mt-2 md:mt-4 flex flex-wrap items-center gap-2 md:gap-4 text-[8px] md:text-xs uppercase tracking-[0.15em] text-white/40">
                    {featured.duration && (
                      <span className="flex items-center gap-1 md:gap-1.5">
                        <ClockIcon />
                        {featured.duration}
                      </span>
                    )}
                    {featured.bestTime && (
                      <span className="flex items-center gap-1 md:gap-1.5">
                        <CalendarIcon />
                        {featured.bestTime}
                      </span>
                    )}
                  </div>
                  <div className="mt-3 md:mt-5 inline-flex items-center gap-1.5 md:gap-2 rounded-full bg-gradient-to-r from-amber-400 to-rose-400 px-4 py-1.5 md:px-6 md:py-2.5 text-[9px] md:text-xs font-bold uppercase tracking-[0.2em] text-black transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(251,168,31,0.3)]">
                    Explore Idea
                    <ArrowRightIcon />
                  </div>
                </div>
              </Link>
            )}

            {/* ─── Small Cards (next 6 items) ─── */}
            {smallCards.map((idea) => (
              <DateIdeaCardSmall key={idea.slug} idea={idea} />
            ))}

            {/* ─── Wide Cards (remaining visible items) ─── */}
            {wideCards.length > 0 && (
              <>
                <div className="col-span-12 mt-4 md:mt-8 mb-2 md:mb-4">
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
                    <span className="text-[9px] md:text-[10px] uppercase tracking-[0.4em] text-amber-500/60 font-semibold">
                      More Experiences
                    </span>
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
                  </div>
                </div>
                {wideCards.map((idea) => (
                  <DateIdeaCardWide key={idea.slug} idea={idea} />
                ))}
              </>
            )}
          </div>

          {/* ─── Load More Button ─── */}
          {hasMore && (
            <div className="flex justify-center mt-8 md:mt-12">
              <button
                onClick={handleLoadMore}
                className="group inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-white/5 px-6 py-3 md:px-8 md:py-4 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-amber-400 backdrop-blur-xl transition-all duration-500 hover:bg-amber-500/10 hover:border-amber-500/40 hover:shadow-[0_0_30px_rgba(251,168,31,0.15)]"
              >
                <span>Show {Math.min(LOAD_MORE_COUNT, filteredIdeas.length - visibleCount)} More Ideas</span>
                <svg className="w-3.5 h-3.5 md:w-4 md:h-4 transition-transform group-hover:translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          )}

          {/* Items remaining info */}
          {hasMore && (
            <p className="text-center mt-4 text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-white/20">
              Showing {visibleCount - 1} of {totalCount - 1} ideas
            </p>
          )}
        </>
      )}
    </section>
  );
}

/* ─── Small Card ─── */
function DateIdeaCardSmall({ idea }: { idea: typeof dateIdeas[0] }) {
  return (
    <Link
      href={`/date-ideas/${idea.slug}`}
      className="group relative col-span-6 sm:col-span-4 lg:col-span-2 overflow-hidden rounded-xl md:rounded-2xl bg-slate-900 aspect-[4/5] sm:aspect-[3/4] lg:aspect-square transition-all duration-500 hover:-translate-y-1"
    >
      <SmartImage
        src={idea.image}
        alt={idea.title}
        fill
        className="object-cover transition-all duration-700 group-hover:scale-110"
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
        variant="card"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
      <div className="absolute top-2 md:top-3 left-2 md:left-3 z-10">
        <span className="rounded-full bg-white/10 backdrop-blur-xl border border-white/10 px-1.5 py-0.5 md:px-2.5 md:py-1 text-[7px] md:text-[8px] font-bold uppercase tracking-[0.2em] text-amber-400">
          {formatSlugForDisplay(idea.category)}
        </span>
      </div>
      <div className="absolute top-2 md:top-3 right-2 md:right-3 z-10 text-amber-400 text-[8px] md:text-[10px] tracking-wider">
        {getRomanceStars(idea.romanceScore)}
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-2.5 md:p-4 z-10">
        <h4 className="text-[10px] md:text-sm font-bold leading-tight line-clamp-2">{idea.title}</h4>
        <p className="mt-1 md:mt-1.5 text-[7px] md:text-[10px] leading-relaxed text-white/40 line-clamp-1 uppercase tracking-[0.1em]">
          {idea.budget && <span className="text-amber-400/60">{idea.budget}</span>}
          {idea.budget && idea.duration && <span className="text-white/20 mx-1">·</span>}
          {idea.duration && <span>{idea.duration}</span>}
        </p>
        <div className="mt-1.5 md:mt-2 inline-flex items-center gap-0.5 md:gap-1 text-[7px] md:text-[9px] font-bold uppercase tracking-[0.15em] text-amber-400 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          View Details <ArrowRightIcon />
        </div>
      </div>
    </Link>
  );
}

/* ─── Wide Card ─── */
function DateIdeaCardWide({ idea }: { idea: typeof dateIdeas[0] }) {
  return (
    <Link
      href={`/date-ideas/${idea.slug}`}
      className="group relative col-span-12 sm:col-span-6 lg:col-span-4 overflow-hidden rounded-xl md:rounded-2xl bg-slate-900 aspect-[4/3] sm:aspect-[5/3] lg:aspect-[4/3] transition-all duration-500 hover:-translate-y-1"
    >
      <SmartImage
        src={idea.image}
        alt={idea.title}
        fill
        className="object-cover transition-all duration-700 group-hover:scale-105"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        variant="card"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />
      <div className="absolute top-2 md:top-4 left-2 md:left-4 right-2 md:right-4 flex items-start justify-between z-10">
        <div className="flex flex-wrap gap-1 md:gap-1.5">
          <span className="rounded-full bg-white/10 backdrop-blur-xl border border-white/10 px-2 py-0.5 md:px-3 md:py-1 text-[7px] md:text-[8px] font-bold uppercase tracking-[0.2em] text-amber-400">
            {formatSlugForDisplay(idea.category)}
          </span>
          {idea.budget && (
            <span className="rounded-full bg-white/5 backdrop-blur-xl border border-white/10 px-2 py-0.5 md:px-3 md:py-1 text-[7px] md:text-[8px] font-bold uppercase tracking-[0.15em] text-white/50">
              {idea.budget}
            </span>
          )}
        </div>
        <span className="text-amber-400 text-[8px] md:text-[10px] tracking-wider">{getRomanceStars(idea.romanceScore)}</span>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-3 md:p-5 z-10">
        <h4 className="text-xs md:text-lg font-bold leading-tight">{idea.title}</h4>
        <p className="mt-1 md:mt-1.5 text-[9px] md:text-xs leading-relaxed text-white/40 line-clamp-1">{getGridExcerpt(idea)}</p>
        <div className="mt-1.5 md:mt-2 flex flex-wrap items-center gap-2 md:gap-3 text-[7px] md:text-[9px] uppercase tracking-[0.15em] text-white/30">
          {idea.duration && (
            <span className="flex items-center gap-1">
              <ClockIcon />
              {idea.duration}
            </span>
          )}
          {idea.bestTime && (
            <span className="flex items-center gap-1">
              <CalendarIcon />
              {idea.bestTime}
            </span>
          )}
        </div>
        <div className="mt-2 md:mt-3 inline-flex items-center gap-1 md:gap-1.5 text-[7px] md:text-[9px] font-bold uppercase tracking-[0.2em] text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Explore Idea <ArrowRightIcon />
        </div>
      </div>
    </Link>
  );
}