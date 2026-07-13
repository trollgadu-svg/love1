"use client";

import { SmartImage } from "@/components/ui/SmartImage";
import { DateIdea } from "@/types/dateIdea";

interface Props {
  idea: DateIdea;
}

export default function DateIdeaStoryIntro({ idea }: Props) {
  const paragraphs = idea.storyIntro.split("\n").filter(Boolean);
  const firstParagraph = paragraphs[0] ?? "";
  const restParagraphs = paragraphs.slice(1);

  return (
    <section className="relative py-12 sm:py-16 lg:py-28 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-rose-400/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-5 md:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Text */}
          <div className="order-2 md:order-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/30 bg-amber-50/50 px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-700 font-medium">
                The Story
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-black leading-[1.1] tracking-tight mb-4 md:mb-6 text-slate-900">
              {firstParagraph}
            </h2>

            {restParagraphs.length > 0 && (
              <div className="space-y-3 md:space-y-4 text-xs sm:text-sm md:text-base leading-6 md:leading-8 text-slate-500">
                {restParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            )}

            {/* Decorative divider */}
            <div className="mt-6 md:mt-10 flex items-center gap-3">
              <div className="h-px w-6 md:w-12 bg-gradient-to-r from-amber-400/40 to-transparent" />
              <span className="text-[7px] md:text-[10px] uppercase tracking-[0.4em] text-amber-500/50 font-medium">
                LoveVerse Curated
              </span>
            </div>
          </div>

          {/* Image */}
          <div className="relative order-1 md:order-2">
            {/* Decorative layers */}
            <div className="absolute -inset-3 md:-inset-5 bg-gradient-to-br from-amber-200/30 via-rose-200/20 to-transparent rounded-3xl md:rounded-[40px] blur-2xl" />
            <div className="absolute -top-4 -right-4 w-20 h-20 md:w-28 md:h-28 rounded-full bg-gradient-to-br from-amber-200/30 to-rose-200/20 blur-xl" />

            {(() => {
              const gallery = idea.gallery ?? [];
              const storyImage = gallery.find((g) => g && g !== idea.image) ?? gallery[0] ?? idea.image;
              return (
                <div className="relative w-full min-h-[220px] sm:min-h-[280px] md:min-h-[400px] lg:min-h-[480px] overflow-hidden rounded-2xl md:rounded-3xl shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)]">
                  <SmartImage
                    src={storyImage}
                    alt={idea.title}
                    fill
                    className="object-cover transition-all duration-700 hover:scale-105"
                    variant="featured"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                  {/* Top-right accent */}
                  <div className="absolute top-3 right-3 md:top-4 md:right-4 px-2 py-1 md:px-3 md:py-1.5 rounded-full bg-white/80 backdrop-blur-xl border border-white/20 shadow-sm">
                    <span className="text-[6px] md:text-[10px] uppercase tracking-[0.2em] text-amber-700 font-bold">Curated</span>
                  </div>
                </div>
              );
            })()}

            {/* Bottom decorative corner */}
            <div className="absolute -bottom-3 -left-3 md:-bottom-5 md:-left-5 w-12 h-12 md:w-24 md:h-24 border border-amber-200/30 rounded-2xl md:rounded-3xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}