"use client";

import { DateIdea } from "@/types/dateIdea";
import { Heart, CalendarDays, Wallet } from "lucide-react";

interface Props {
  idea: DateIdea;
}

export default function DateIdeaOverview({ idea }: Props) {
  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <div className="absolute left-0 top-0 w-80 h-80 sm:w-100 sm:h-100 bg-amber-500/[0.03] rounded-full blur-[150px]" />
      <div className="absolute right-0 bottom-0 w-80 h-80 sm:w-100 sm:h-100 bg-rose-500/[0.03] rounded-full blur-[150px]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
              The Experience
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
            <span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">
              Why This Date Feels So Special
            </span>
          </h2>
        </div>

        {/* Luxury Stats */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {/* Romance */}
          <div className="rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-6 sm:p-8 text-center transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-1">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center">
                <Heart className="w-6 h-6 text-amber-400" />
              </div>
            </div>
            <span className="block text-white/40 uppercase text-[10px] md:text-xs font-semibold tracking-[0.15em]">
              Romance Score
            </span>
            <span className="block text-white/90 font-black text-3xl sm:text-4xl mt-2">
              {idea.romanceScore}/10
            </span>
          </div>

          {/* Budget */}
          <div className="rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-6 sm:p-8 text-center transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-1">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center">
                <Wallet className="w-6 h-6 text-amber-400" />
              </div>
            </div>
            <span className="block text-white/40 uppercase text-[10px] md:text-xs font-semibold tracking-[0.15em]">
              Budget
            </span>
            <span className="block text-white/90 font-black text-3xl sm:text-4xl mt-2">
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
                  return <>{mapped.inr}<br/><span className="text-sm font-medium text-amber-400/60">({mapped.usd})</span></>;
                }
                return <span className="text-sm font-medium text-white/70">{idea.budget}</span>;
              })()}
            </span>
          </div>

          {/* Duration */}
          <div className="rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-6 sm:p-8 text-center transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-1">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center">
                <CalendarDays className="w-6 h-6 text-amber-400" />
              </div>
            </div>
            <span className="block text-white/40 uppercase text-[10px] md:text-xs font-semibold tracking-[0.15em]">
              Duration
            </span>
            <span className="block text-white/90 font-black text-3xl sm:text-4xl mt-2">
              {idea.duration}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}