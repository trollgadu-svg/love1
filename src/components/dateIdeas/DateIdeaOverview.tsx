"use client";

import { DateIdea } from "@/types/dateIdea";
import { Heart, CalendarDays, Wallet } from "lucide-react";

interface Props {
  idea: DateIdea;
}

export default function DateIdeaOverview({ idea }: Props) {
  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">
      {/* Luxury Glow */}
      <div className="absolute left-0 top-0 w-80 h-80 sm:w-100 sm:h-100 bg-pink-200/20 blur-[150px] rounded-full" />
      <div className="absolute right-0 bottom-0 w-80 h-80 sm:w-100 sm:h-100 bg-rose-200/20 blur-[150px] rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center">
          <span className="inline-block text-[#ff2f7b] uppercase tracking-[0.25em] text-xs font-black">
            The Experience
          </span>

          <h2 className="mt-4 text-[#09122C] font-black leading-[1.05] tracking-tight text-[clamp(28px,4.5vw,48px)]">
            Why This Date Feels So Special
          </h2>
        </div>

        {/* Luxury Stats */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {/* Romance */}
          <div className="bg-[#fffdf9]/70 backdrop-blur-md rounded-3xl border border-[#e7dfd3]/40 p-6 sm:p-8 text-center">
            <div className="flex justify-center mb-4">
              <Heart className="w-8 h-8 text-pink-500" />
            </div>
            <span className="block text-[#5c4e3e] uppercase text-xs font-semibold tracking-[0.15em]">
              Romance Score
            </span>
            <span className="block text-[#09122C] font-black text-3xl sm:text-4xl mt-2">
              {idea.romanceScore}/10
            </span>
          </div>

          {/* Budget */}
          <div className="bg-[#fffdf9]/70 backdrop-blur-md rounded-3xl border border-[#e7dfd3]/40 p-6 sm:p-8 text-center">
            <div className="flex justify-center mb-4">
              <Wallet className="w-8 h-8 text-pink-500" />
            </div>
            <span className="block text-[#5c4e3e] uppercase text-xs font-semibold tracking-[0.15em]">
              Budget
            </span>
            <span className="block text-[#09122C] font-black text-3xl sm:text-4xl mt-2">
              {(() => {
                const budgetMap: Record<string, { inr: string; usd: string }> = {
                  "₹": { inr: "Under ₹1,000", usd: "Under $12" },
                  "₹₹": { inr: "₹1,000 - ₹5,000", usd: "$12 - $60" },
                  "₹₹₹": { inr: "₹5,000 - ₹15,000", usd: "$60 - $180" },
                  "₹₹₹₹": { inr: "₹15,000 - ₹50,000", usd: "$180 - $600" },
                  "₹₹₹₹₹": { inr: "₹50,000+", usd: "$600+" },
                  "₹ - ₹₹": { inr: "₹500 - ₹5,000", usd: "$6 - $60" },
                  "₹ - ₹₹₹": { inr: "₹500 - ₹15,000", usd: "$6 - $180" },
                  "₹₹ - ₹₹₹": { inr: "₹1,000 - ₹15,000", usd: "$12 - $180" },
                  "₹₹ - ₹₹₹₹": { inr: "₹1,000 - ₹50,000", usd: "$12 - $600" },
                  "₹₹₹ - ₹₹₹₹": { inr: "₹5,000 - ₹50,000", usd: "$60 - $600" },
                  "₹₹₹ - ₹₹₹₹₹": { inr: "₹5,000 - ₹1,00,000+", usd: "$60 - $1,200+" },
                };
                const key = idea.budget.trim();
                const mapped = budgetMap[key];
                if (mapped) {
                  return <>{mapped.inr}<br/><span className="text-sm font-medium text-[#5c4e3e]">({mapped.usd})</span></>;
                }
                return idea.budget;
              })()}
            </span>
          </div>

          {/* Duration */}
          <div className="bg-[#fffdf9]/70 backdrop-blur-md rounded-3xl border border-[#e7dfd3]/40 p-6 sm:p-8 text-center">
            <div className="flex justify-center mb-4">
              <CalendarDays className="w-8 h-8 text-pink-500" />
            </div>
            <span className="block text-[#5c4e3e] uppercase text-xs font-semibold tracking-[0.15em]">
              Duration
            </span>
            <span className="block text-[#09122C] font-black text-3xl sm:text-4xl mt-2">
              {idea.duration}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}