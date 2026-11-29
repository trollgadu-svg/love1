"use client";

import { SmartImage } from "@/components/ui/SmartImage";
import type { LoveStory, StorySection } from "@/types/loveStories";
import RevBidAd from "@/components/ads/RevBidAd";

interface EditorialStoryContentProps {
  story: LoveStory;
}

export default function EditorialStoryContent({ story }: EditorialStoryContentProps) {
  const sections = story.sections || [];

  return (
    <section className="bg-[#FFFDF9] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20">
      <div className="max-w-[1100px] mx-auto">
        {/* AT A GLANCE */}
        <div className="mb-20 sm:mb-28 lg:mb-32">
          <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
            At A Glance
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 mt-6 border-t border-[rgba(23,23,23,0.08)] pt-8">
            <div>
              <p className="text-[#5A5552] text-[11px] font-bold tracking-[0.12em] uppercase font-[Poppins] mb-2">
                Category
              </p>
              <p className="text-[#171717] text-[16px] sm:text-[18px] font-semibold font-[Poppins]">
                {story.category}
              </p>
            </div>
            <div>
              <p className="text-[#5A5552] text-[11px] font-bold tracking-[0.12em] uppercase font-[Poppins] mb-2">
                Reading Time
              </p>
              <p className="text-[#171717] text-[16px] sm:text-[18px] font-semibold font-[Poppins]">
                {story.readingTime}
              </p>
            </div>
            <div>
              <p className="text-[#5A5552] text-[11px] font-bold tracking-[0.12em] uppercase font-[Poppins] mb-2">
                Type
              </p>
              <p className="text-[#171717] text-[16px] sm:text-[18px] font-semibold font-[Poppins]">
                Love Story
              </p>
            </div>
            <div>
              <p className="text-[#5A5552] text-[11px] font-bold tracking-[0.12em] uppercase font-[Poppins] mb-2">
                Emotion
              </p>
              <p className="text-[#171717] text-[16px] sm:text-[18px] font-semibold font-[Poppins]">
                Romantic
              </p>
            </div>
          </div>
        </div>

        {/* STORY SECTIONS */}
        {sections.map((section: StorySection, index: number) => {
          const paragraphs = section.content
            .split("\n")
            .filter((p: string) => p.trim() !== "");

          return (
            <div key={index}>
            {(index === 1 || index === 3) && <RevBidAd placement={index === 1 ? "square1" : "square2"} />}
            <article className="mb-20 sm:mb-28 lg:mb-32">
              {/* SECTION TITLE */}
              <h2
                className="text-[#171717] text-[28px] sm:text-[36px] lg:text-[44px] leading-[1.05] tracking-[-0.02em] font-black mb-8 sm:mb-10"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {section.title}
              </h2>

              {/* FEATURE IMAGE */}
              {section.image && (
                <div className="relative h-[250px] sm:h-[350px] lg:h-[420px] overflow-hidden mb-10 sm:mb-14">
                  <SmartImage
                    src={section.image}
                    alt={section.title}
                    className="object-cover"
                    aspectRatio="4/3"
                    sizes="100vw"
                  />
                </div>
              )}

              {/* PARAGRAPHS */}
              <div className="max-w-[700px]">
                {paragraphs.map((paragraph: string, pIdx: number) => {
                  const clean = paragraph.trim();
                  const wordCount = clean.split(" ").filter(Boolean).length;
                  const isDialogue = clean.startsWith('"') || clean.startsWith("\u201c");
                  const isShortLine = wordCount <= 5;

                  if (index === 0 && pIdx === 0) {
                    return (
                      <div key={pIdx} className="mb-6 sm:mb-8">
                        <p className="drop-cap text-[#5A5552] text-[16px] sm:text-[18px] leading-[1.9] font-[Poppins] font-light">
                          {clean}
                        </p>
                      </div>
                    );
                  }

                  if (isDialogue) {
                    return (
                      <div key={pIdx} className="mb-6 sm:mb-8 pl-5 sm:pl-6 border-l-2 border-[#B76E79]/30">
                        <p className="text-[#5D2333] italic text-[17px] sm:text-[20px] lg:text-[22px] leading-[1.7] font-[Poppins] font-light">
                          {clean}
                        </p>
                      </div>
                    );
                  }

                  if (isShortLine) {
                    return (
                      <div key={pIdx} className="mb-6 sm:mb-8">
                        <p className="text-[#5A5552] text-[15px] sm:text-[17px] italic leading-[1.8] font-[Poppins] font-light">
                          {clean}
                        </p>
                      </div>
                    );
                  }

                  return (
                    <div key={pIdx} className="mb-6 sm:mb-8">
                      <p className="text-[#5A5552] text-[16px] sm:text-[18px] leading-[1.9] font-[Poppins] font-light">
                        {clean}
                      </p>
                    </div>
                  );
                })}
              </div>
            </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}
