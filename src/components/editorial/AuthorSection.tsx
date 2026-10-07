import type { LoveStory } from "@/types/loveStories";
import Link from "next/link";

interface AuthorSectionProps {
  story: LoveStory;
}

export default function AuthorSection({ story }: AuthorSectionProps) {
  const datePublished = story.datePublished
    ? new Date(story.datePublished).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "June 1, 2026";

  const dateModified = story.dateModified
    ? new Date(story.dateModified).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  return (
    <section
      className="bg-[#FFFDF9] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20"
      aria-labelledby="author-section-title"
    >
      <div className="max-w-[1000px] mx-auto">
        <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
          About the Author
        </span>

        <div className="mt-10 border-t border-[rgba(23,23,23,0.08)] pt-10">
          {/* AUTHOR INFO */}
          <div className="flex flex-col sm:flex-row gap-8 sm:gap-12">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#B76E79]/10 flex items-center justify-center">
                <span className="text-[#B76E79] text-[24px] sm:text-[28px] font-black font-[Playfair Display]">
                  LV
                </span>
              </div>
            </div>

            <div className="flex-1">
              <h2
                id="author-section-title"
                className="text-[#171717] text-[22px] sm:text-[26px] font-black tracking-[-0.01em]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                LoveVerse Editorial Team
              </h2>

              <p className="text-[#5A5552] text-[15px] sm:text-[16px] leading-[1.8] font-[Poppins] font-light mt-4">
                The LoveVerse Editorial Team organizes, reviews, formats, and publishes the
                stories featured on our platform. We curate narratives for emotional impact and
                clarity, while being transparent that some stories are original, editorially
                written, or inspired by widely shared relationship experiences. We do not
                present fictional or inspired narratives as verified real-world events.
              </p>

              <Link
                href="/authors/loveverse-editorial-team"
                className="inline-block mt-6 text-[#B76E79] text-[11px] font-bold tracking-[0.15em] uppercase font-[Poppins] hover:opacity-70 transition-opacity duration-300"
              >
                Meet Our Team →
              </Link>
            </div>
          </div>

          {/* METADATA GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 mt-14 border-t border-[rgba(23,23,23,0.08)] pt-10">
            <div>
              <p className="text-[#5A5552] text-[11px] font-bold tracking-[0.12em] uppercase font-[Poppins] mb-2">
                Reviewed By
              </p>
              <p className="text-[#171717] text-[15px] sm:text-[16px] font-semibold font-[Poppins]">
                LoveVerse Editorial Team
              </p>
            </div>
            <div>
              <p className="text-[#5A5552] text-[11px] font-bold tracking-[0.12em] uppercase font-[Poppins] mb-2">
                Last Updated
              </p>
              <p className="text-[#171717] text-[15px] sm:text-[16px] font-semibold font-[Poppins]">
                {dateModified ?? datePublished}
              </p>
            </div>
            <div>
              <p className="text-[#5A5552] text-[11px] font-bold tracking-[0.12em] uppercase font-[Poppins] mb-2">
                Reading Time
              </p>
              <p className="text-[#171717] text-[15px] sm:text-[16px] font-semibold font-[Poppins]">
                {story.readingTime}
              </p>
            </div>
            <div>
              <p className="text-[#5A5552] text-[11px] font-bold tracking-[0.12em] uppercase font-[Poppins] mb-2">
                Editorial Process
              </p>
              <p className="text-[#171717] text-[15px] sm:text-[16px] font-semibold font-[Poppins]">
                Reviewed & Curated
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}