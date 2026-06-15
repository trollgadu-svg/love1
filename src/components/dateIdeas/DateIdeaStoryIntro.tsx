"use client";

import Image from "next/image";
import { DateIdea } from "@/types/dateIdea";

interface Props {
  idea: DateIdea;
}

export default function DateIdeaStoryIntro({ idea }: Props) {
  const paragraphs = idea.storyIntro.split("\n").filter(Boolean);
  const firstParagraph = paragraphs[0] ?? "";
  const restParagraphs = paragraphs.slice(1);

  return (
    <section className="relative py-12 sm:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text */}
          <div>
            <span className="inline-block text-[#ff2f7b] uppercase tracking-[0.25em] text-xs font-black mb-6">
              The Story
            </span>

            <h2 className="text-[#09122C] font-black leading-[1.05] tracking-tight text-[clamp(28px,4.5vw,44px)] mb-6">
              {firstParagraph}
            </h2>

            {restParagraphs.length > 0 && (
              <div className="space-y-4 text-slate-600 text-base sm:text-lg leading-relaxed">
                {restParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            )}
          </div>

          {/* Image */}
          <div className="relative">
            <div className="absolute -inset-4 bg-linear-to-r from-pink-200/20 to-rose-200/20 rounded-3xl blur-2xl" />
            {(() => {
              const gallery = idea.gallery ?? [];
              // prefer a gallery image that is different from the hero `idea.image`
              const storyImage = gallery.find((g) => g && g !== idea.image) ?? gallery[0] ?? idea.image;
              return (
                <div className="relative w-full min-h-[320px] overflow-hidden rounded-3xl">
                  <Image
                    src={storyImage}
                    alt={idea.title}
                    fill
                    className="object-cover shadow-2xl"
                  />
                </div>
              );
            })()}
          </div>
        </div>
      </div>
    </section>
  );
}
