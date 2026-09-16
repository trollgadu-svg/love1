'use client';

import type { GiftItem } from '@/data/experience-gifts/giftData';

interface Props {
  gift: GiftItem;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="text-[#C9A96E] text-xs">
      {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
    </span>
  );
}

export function GiftCard({ gift }: Props) {
  const budgetLabel = gift.budget?.trim() ? gift.budget : 'Budget varies by provider and location';

  return (
    <div className="rounded-[24px] border border-[#111111]/10 bg-white p-5 transition hover:border-[#C9A96E]/50 hover:shadow-lg hover:-translate-y-0.5">
      <h3 className="text-base font-light text-[#111111] sm:text-lg">{gift.name}</h3>

      <div className="mt-3 space-y-2 text-xs text-[#111111]/60">
        <div className="flex items-center justify-between">
          <span className="uppercase tracking-wider text-[10px] text-[#111111]/40">Best for</span>
          <span className="text-right ml-2">{gift.bestFor}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="uppercase tracking-wider text-[10px] text-[#111111]/40">Budget</span>
          <span className="font-medium text-[#C9A96E]">{budgetLabel}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="uppercase tracking-wider text-[10px] text-[#111111]/40">Duration</span>
          <span>{gift.duration}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="uppercase tracking-wider text-[10px] text-[#111111]/40">Romance</span>
          <StarRating rating={gift.romanceRating} />
        </div>
        <div className="flex items-center justify-between">
          <span className="uppercase tracking-wider text-[10px] text-[#111111]/40">Adventure</span>
          <StarRating rating={gift.adventureLevel} />
        </div>
        <div className="flex items-center justify-between">
          <span className="uppercase tracking-wider text-[10px] text-[#111111]/40">Planning</span>
          <span>{gift.planningRequired}</span>
        </div>
      </div>

      <p className="mt-3 text-xs italic text-[#111111]/50 border-t border-[#111111]/5 pt-3">
        {gift.editorNote}
      </p>
    </div>
  );
}