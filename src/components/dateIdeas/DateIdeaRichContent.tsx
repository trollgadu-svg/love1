"use client";

import { SmartImage } from "@/components/ui/SmartImage";
import { DateContent, DateIdea } from "@/types/dateIdea";

interface Props {
  sections: DateContent[];
  idea: DateIdea;
}

export default function DateIdeaRichContent({ sections, idea }: Props) {
  const visuals = [
    "Create Memories Together",
    "Love Lives In The Details",
    "Every Story Begins Somewhere",
    "Romance Is Found In Moments",
    "The Best Dates Become Memories",
  ];

  return (
    <>
      {sections?.map((section, idx) => {
        const isEven = idx % 2 === 0;
        const visualIdx = idx % visuals.length;
        const galleryImages = idea.gallery ?? [];
        const sectionImage = galleryImages.length > 0 
          ? galleryImages[idx % galleryImages.length] 
          : idea.image;

        return (
          <section
            key={idx}
            className={`relative py-12 sm:py-16 lg:py-24 overflow-hidden ${
              isEven ? "" : ""
            }`}>
            <div className={`absolute inset-0 ${isEven ? "bg-[#0a0a0f]" : "bg-[#0d0d14]"}`} />
            <div className={`absolute top-0 ${isEven ? "right-0" : "left-0"} w-80 h-80 bg-amber-500/[0.02] rounded-full blur-[150px]`} />
            <div className={`absolute bottom-0 ${isEven ? "left-0" : "right-0"} w-80 h-80 bg-rose-500/[0.02] rounded-full blur-[150px]`} />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
              <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center ${
                !isEven ? "md:order-2" : ""
              }`}>
                {/* Text Content */}
                <div className={isEven ? "" : "md:order-1"}>
                  <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                    <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
                      {section.title}
                    </span>
                  </div>

                  <h2 className="text-white/90 font-black leading-[1.05] tracking-tight text-[clamp(24px,4.5vw,40px)] mb-6">
                    {section.title}
                  </h2>

                  {Array.isArray(section.content) ? (
                    <div className="space-y-4 text-white/50 text-base sm:text-lg leading-relaxed">
                      {section.content.map((para, pidx) => (
                        <p key={pidx}>{para}</p>
                      ))}
                    </div>
                  ) : (
                    <p className="text-white/50 text-base sm:text-lg leading-relaxed">
                      {section.content}
                    </p>
                  )}
                </div>

                {/* Image */}
                <div className={`relative ${isEven ? "" : "md:order-2"} overflow-hidden`}>
                  <div className="absolute -inset-4 bg-gradient-to-r from-amber-500/5 to-rose-500/5 rounded-3xl blur-2xl pointer-events-none" />
                  <div className="relative w-full min-h-[320px] overflow-hidden rounded-2xl md:rounded-3xl border border-white/5">
                    <SmartImage
                      src={sectionImage}
                      alt={section.title}
                      fill
                      className="object-cover shadow-2xl transition-all duration-700 hover:scale-105"
                      variant="featured"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/20 via-transparent to-transparent" />
                  </div>
                </div>
              </div>

              {/* Visual Break */}
              {idx < sections.length - 1 && (
                <div className="my-12 sm:my-16 lg:my-24 text-center">
                  <div className="flex items-center justify-center gap-4">
                    <div className="h-px w-12 bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
                    <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-white/20">
                      {visuals[visualIdx]}
                    </p>
                    <div className="h-px w-12 bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
                  </div>
                </div>
              )}
            </div>
          </section>
        );
      })}
    </>
  );
}