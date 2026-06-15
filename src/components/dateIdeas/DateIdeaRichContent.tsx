"use client";

import Image from "next/image";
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
        // Cycle through gallery images instead of slicing to avoid repetition
        const galleryImages = idea.gallery ?? [];
        const sectionImage = galleryImages.length > 0 
          ? galleryImages[idx % galleryImages.length] 
          : idea.image;

        return (
          <section
            key={idx}
            className={`relative py-12 sm:py-16 lg:py-24 ${
              isEven ? "bg-[#fffdf9]" : "bg-linear-to-b from-rose-50/50 to-[#fffdf9]"
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
              <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center ${
                !isEven ? "md:order-2" : ""
              }`}>
                {/* Text Content */}
                <div className={isEven ? "" : "md:order-1"}>
                  <span className="inline-block text-[#ff2f7b] uppercase tracking-[0.25em] text-xs font-black mb-4">
                    {section.title}
                  </span>

                  <h2 className="text-[#09122C] font-black leading-[1.05] tracking-tight text-[clamp(24px,4.5vw,40px)] mb-6">
                    {section.title}
                  </h2>

                  {Array.isArray(section.content) ? (
                    <div className="space-y-4 text-[#5c4e3e] text-base sm:text-lg leading-relaxed">
                      {section.content.map((para, pidx) => (
                        <p key={pidx}>{para}</p>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[#5c4e3e] text-base sm:text-lg leading-relaxed">
                      {section.content}
                    </p>
                  )}
                </div>

                {/* Image */}
                <div className={`relative ${isEven ? "" : "md:order-2"} overflow-hidden`}>
                  <div className="absolute -inset-4 bg-linear-to-r from-pink-200/20 to-rose-200/20 rounded-3xl blur-2xl pointer-events-none" />
                  <div className="relative w-full min-h-[320px] overflow-hidden rounded-3xl">
                    <Image
                      src={sectionImage}
                      alt={section.title}
                      fill
                      className="object-cover shadow-2xl"
                    />
                  </div>
                </div>
              </div>

              {/* Visual Break */}
              {idx < sections.length - 1 && (
                <div className="my-12 sm:my-16 lg:my-24 text-center">
                  <p className="text-[#9c8c7a] text-sm sm:text-base uppercase tracking-[0.3em]">
                    {visuals[visualIdx]}
                  </p>
                </div>
              )}
            </div>
          </section>
        );
      })}
    </>
  );
}
