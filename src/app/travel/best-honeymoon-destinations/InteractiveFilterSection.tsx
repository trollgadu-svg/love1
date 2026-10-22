"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Destination = {
  name: string;
  score?: string;
  image: string;
  alt: string;
  href: string;
  budget?: string;
  description?: string;
};

type InteractiveFilterSectionProps = {
  destinations: Destination[];
  additionalDeepDives: Destination[];
  destinationTagMap: Record<string, string[]>;
  filterTags: string[];
};

const getDestinationTags = (name: string, destinationTagMap: Record<string, string[]>) =>
  destinationTagMap[name] ?? [];

export default function InteractiveFilterSection({
  destinations,
  additionalDeepDives,
  destinationTagMap,
  filterTags,
}: InteractiveFilterSectionProps) {
  // Deduplicate by href to avoid duplicate key errors
  const allDestinations = useMemo(() => {
    const seen = new Set<string>();
    const result: Destination[] = [];

    for (const dest of [...destinations, ...additionalDeepDives]) {
      if (!seen.has(dest.href)) {
        seen.add(dest.href);
        result.push(dest);
      }
    }
    return result;
  }, [destinations, additionalDeepDives]);

  const [activeFilter, setActiveFilter] = useState("All");

  const filteredDestinations = useMemo(
    () =>
      activeFilter === "All"
        ? allDestinations
        : allDestinations.filter((destination) =>
            getDestinationTags(destination.name, destinationTagMap).includes(activeFilter)
          ),
    [activeFilter, allDestinations, destinationTagMap]
  );

  return (
    <section id="filters" className="space-y-10">
      <div className="rounded-[40px] border border-slate-200/10 bg-white shadow-[0_30px_70px_rgba(15,23,42,0.08)] p-5 sm:p-10">
        <p className="text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Interactive Filters</p>
        <h2 className="mt-4 text-3xl sm:text-5xl font-black tracking-[-0.06em] text-slate-900" style={{ fontFamily: "var(--font-playfair), serif" }}>
          Find honeymoon destinations by mood, budget, region and style
        </h2>
        <div className="mt-8 flex flex-wrap gap-3">
          {filterTags.map((tag) => (
            <button
              key={tag}
              type="button"
              aria-pressed={tag === activeFilter}
              onClick={() => setActiveFilter(tag)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                tag === activeFilter ? "bg-[#D4AF37] text-[#09122C]" : "bg-[#f8fafc] text-slate-700 hover:bg-[#f1f5f9]"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredDestinations.map((destination) => (
            <Link
              key={destination.href}
              href={destination.href}
              className="rounded-4xl border border-slate-200/10 bg-[#09122C] p-6 text-white transition hover:-translate-y-1 hover:bg-[#0d1730]"
            >
              <h3 className="text-2xl font-black">{destination.name}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                {destination.budget ?? "Budget varies by resort, season and travel style."}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
