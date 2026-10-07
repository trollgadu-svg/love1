"use client";

import { dateIdeas } from "@/data/dateIdeas";
import type { DateIdea } from "@/types/dateIdea";

const sunsetSailboatReasons: Record<string, string> = {
  Anniversary:
    "the changing horizon gives a milestone celebration time for reflection as well as a shared experience.",
  Romantic:
    "the open-water view gives the couple a shared focus while leaving room for conversation.",
  Luxury:
    "the sailing experience itself makes the evening feel considered, with sunset as its natural centerpiece.",
  "Beach Date Ideas":
    "it carries a coastal date beyond the shoreline and onto the water.",
  Travel:
    "it makes exploring the destination part of the date rather than just its backdrop.",
  Proposal:
    "the fading light offers a natural pause for a personal moment, provided both partners enjoy being on the water.",
  Honeymoon:
    "it adds a quiet shared excursion between exploring the destination.",
  "Valentine's Day":
    "it gives the celebration a shared setting without making the date depend on a gift.",
  Summer:
    "the open-air setting and late light suit a warm-season plan.",
  Outdoor:
    "it keeps the date outdoors while the view changes around the couple.",
  "Date Night":
    "it turns an evening plan into a shared journey instead of another fixed stop.",
  Birthday:
    "it makes the celebration an experience to share rather than just another dinner.",
  "First Date":
    "it gives the couple a shared activity to talk about, if both are comfortable on a boat.",
  "Long Distance":
    "for couples meeting in person, it makes a reunion feel like time set aside for one another.",
  "At Home":
    "as a clear-weather change of scene, it gives the couple a shared view and time to talk.",
  Indoor:
    "as a clear-weather alternative to staying in, it gives the couple an activity and a shared view.",
  "Cheap Date Ideas":
    "it is only a fit when a suitable local sailing option matches the couple's budget; the draw is the shared view, not a guaranteed low cost.",
  Cute:
    "the changing colors and shared view give the outing a playful, memorable focal point.",
  Winter:
    "when local conditions allow, it offers a crisp open-air alternative with the sunset as a shared focal point.",
  "Rainy Day":
    "as a clear-weather alternative to an indoor plan, it gives the couple a shared view on the water.",
  "Double Date":
    "it can suit a double date when the boat and operator accommodate the group, giving everyone a shared sunset to enjoy.",
  Christmas:
    "it offers an outdoor alternative to seasonal plans, with the sunset giving the evening a shared focal point.",
};

const anniversaryHikeDescriptions: Record<string, string> = {
  "anniversary-date-ideas":
    "For an anniversary, the shared climb gives the day a sense of progress, while a summit picnic leaves room to reflect together.",
  "sunset-sailboat-anniversary":
    "As a land-based alternative to a sunset sail, the hike makes the anniversary about reaching a viewpoint together before slowing down over a picnic.",
  "private-cooking-class-anniversary":
    "After celebrating through a meal made together, a mountain picnic offers a different shared ritual: working toward a viewpoint and eating outdoors.",
  "luxury-spa-wellness-anniversary":
    "For couples who want activity alongside a restorative celebration, the hike adds a shared physical challenge before a relaxed picnic.",
  "mountain-picnic-hike-anniversary":
    "A mountain picnic hike marks an anniversary through shared effort and a quiet meal at the end of the trail.",
  "city-culture-evening-anniversary":
    "It offers a landscape-focused alternative to an evening among city culture, with the walk itself creating time to talk.",
  "cozy-home-movie-night-anniversary":
    "For couples weighing a night in, the hike provides an active outdoor alternative and a picnic keeps the celebration unhurried.",
  "vineyard-wine-tasting-anniversary":
    "It trades a tasting-room setting for a shared walk and picnic, making the anniversary about the journey to the view as well as the meal.",
  "rooftop-stargazing-anniversary":
    "The hike makes a daytime counterpart to rooftop stargazing: a shared route and viewpoint rather than a night spent watching the sky.",
  "art-gallery-workshop-anniversary":
    "It shifts the anniversary from a creative indoor experience to a shared outdoor challenge, followed by time to enjoy the view together.",
  "riverfront-sunset-cruise-anniversary":
    "As an active alternative to a river cruise, the hike lets the couple reach a viewpoint together and pause for a picnic.",
};

function getRelatedExcerpt(item: DateIdea, currentIdea: DateIdea): string {
  if (item.slug === "sunset-sailboat-anniversary") {
    const reason =
      sunsetSailboatReasons[currentIdea.category] ??
      "the changing horizon gives the couple a shared focus and space for conversation.";
    return `The ${currentIdea.title.toLowerCase()} theme can include a sunset sailboat because ${reason}`;
  }

  if (item.slug === "mountain-picnic-hike-anniversary") {
    return (
      anniversaryHikeDescriptions[currentIdea.slug] ??
      `For ${currentIdea.title.toLowerCase()}, a mountain hike pairs the shared effort of reaching a viewpoint with time to pause over a picnic.`
    );
  }

  return item.excerpt;
}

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

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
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
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-white/90 leading-tight line-clamp-1">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-[10px] text-white/40 leading-4 line-clamp-1">
                  {getRelatedExcerpt(item, currentIdea)}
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
                    {item.category}
                  </span>
                </div>
              </div>

              <h3 className="text-base md:text-lg font-bold text-white/80 group-hover:text-amber-400 transition-colors">
                {item.title}
              </h3>

              <p className="mt-2 text-xs md:text-sm text-white/40 leading-6 line-clamp-2">
                {getRelatedExcerpt(item, currentIdea)}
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