"use client";

import { useState } from "react";
import Link from "next/link";
import { SmartImage } from "@/components/ui/SmartImage";

interface StoryBlock {
  id: string;
  label: string;
  name: string;
  headline: string;
  text: string;
  highlights: string[];
  budget: string;
  months: string;
  image: string;
  quote?: string;
  quoteAuthor?: string;
}

export default function StoryBlocksCarousel({ stories }: { stories: StoryBlock[] }) {
  const [visibleCount, setVisibleCount] = useState(4);
  const showLoadMore = visibleCount < stories.length;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {stories.slice(0, visibleCount).map((story) => (
        <div key={story.id} className="group overflow-hidden rounded-3xl sm:rounded-[40px] border border-slate-200/10 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-[0_30px_90px_rgba(15,23,42,0.12)]">
          <div className="relative h-64 sm:h-80 overflow-hidden">
            <SmartImage
              src={story.image}
              alt={story.name}
              className="object-cover transition duration-700 group-hover:scale-105"
              aspectRatio="16/9"
            />
          </div>
          <div className="p-4 sm:p-6 lg:p-8">
            <span className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">{story.label}</span>
            <h3 className="mt-4 text-lg sm:text-2xl font-black text-slate-900">{story.name}</h3>
            <p className="mt-3 text-sm sm:text-base leading-snug text-slate-700">{story.headline}</p>
            <p className="mt-4 text-xs sm:text-sm leading-5 sm:leading-6 text-slate-500">{story.text}</p>
            {story.quote && (
              <blockquote className="mt-6 border-l-2 border-[#D4AF37]/50 pl-4">
                <p className="text-sm italic leading-relaxed text-slate-600">"{story.quote}"</p>
                {story.quoteAuthor && <cite className="mt-2 block text-xs text-slate-400">— {story.quoteAuthor}</cite>}
              </blockquote>
            )}
            <div className="mt-5 flex flex-wrap gap-2">{story.highlights.slice(0, 3).map((h) => (<span key={h} className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-xs font-medium text-[#D4AF37]">{h}</span>))}</div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-slate-200/10 bg-[#f8fafc] p-3"><span className="block text-xs uppercase tracking-[0.3em] text-[#D4AF37]">Budget</span><p className="mt-2 text-xs sm:text-sm font-semibold text-slate-900">{story.budget}</p></div>
              <div className="rounded-2xl border border-slate-200/10 bg-[#f8fafc] p-3"><span className="block text-xs uppercase tracking-[0.3em] text-[#D4AF37]">Months</span><p className="mt-2 text-xs sm:text-sm font-semibold text-slate-900">{story.months}</p></div>
            </div>
          </div>
        </div>
      ))}
      {showLoadMore && (
        <div className="col-span-full flex justify-center pt-4">
          <button
            onClick={() => setVisibleCount(stories.length)}
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-white px-8 py-4 text-sm font-semibold text-[#09122C] shadow-[0_10px_40px_rgba(212,175,55,0.15)] transition hover:bg-[#D4AF37]/10 hover:shadow-[0_10px_60px_rgba(212,175,55,0.25)]"
          >
            Load More Stories ({stories.length - visibleCount} remaining)
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </button>
        </div>
      )}
    </div>
  );
}