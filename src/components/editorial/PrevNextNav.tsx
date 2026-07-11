import type { LoveStory } from "@/types/loveStories";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PrevNextNavProps {
  prev: LoveStory | null;
  next: LoveStory | null;
}

export default function PrevNextNav({ prev, next }: PrevNextNavProps) {
  if (!prev && !next) return null;

  return (
    <nav
      className="bg-[#FFFDF9] py-16 sm:py-20 px-6 sm:px-12 lg:px-20"
      aria-label="Story navigation"
    >
      <div className="max-w-[1000px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {/* PREVIOUS */}
          {prev ? (
            <Link
              href={`/love-stories/${prev.slug}`}
              className="group flex items-start gap-5 p-6 sm:p-8 bg-[#F6EEE7] rounded-2xl hover:bg-[#EFE3DA] transition-colors duration-300"
            >
              <ChevronLeft
                className="w-5 h-5 mt-1 text-[#B76E79] flex-shrink-0 group-hover:-translate-x-1 transition-transform duration-300"
                aria-hidden="true"
              />
              <div>
                <span className="text-[#B76E79] text-[10px] font-bold tracking-[0.15em] uppercase font-[Poppins]">
                  Previous Story
                </span>
                <p
                  className="text-[#171717] text-[16px] sm:text-[18px] font-black mt-2 leading-[1.2] tracking-[-0.01em]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {prev.title}
                </p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {/* NEXT */}
          {next ? (
            <Link
              href={`/love-stories/${next.slug}`}
              className="group flex items-start gap-5 p-6 sm:p-8 bg-[#F6EEE7] rounded-2xl hover:bg-[#EFE3DA] transition-colors duration-300 text-right sm:text-left"
            >
              <div className="flex-1">
                <span className="text-[#B76E79] text-[10px] font-bold tracking-[0.15em] uppercase font-[Poppins]">
                  Next Story
                </span>
                <p
                  className="text-[#171717] text-[16px] sm:text-[18px] font-black mt-2 leading-[1.2] tracking-[-0.01em]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {next.title}
                </p>
              </div>
              <ChevronRight
                className="w-5 h-5 mt-1 text-[#B76E79] flex-shrink-0 group-hover:translate-x-1 transition-transform duration-300"
                aria-hidden="true"
              />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </nav>
  );
}