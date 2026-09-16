"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const finderOptions = {
  personality: ["Sentimental", "Practical", "Traveler", "Gamer", "Style Lover", "Fitness Lover"],
  occasion: ["Birthday", "Anniversary", "Valentine's Day", "Long Distance", "Just Because"],
  budget: ["Under $50", "Under $100", "Under $250", "$500+"],
};

const recommendations: Record<string, string> = {
  Sentimental: "Custom Photo Book",
  Practical: "Wireless Charging Station",
  Traveler: "Romantic Getaway",
  Gamer: "Mechanical Keyboard",
  "Style Lover": "Personalized Watch",
  "Fitness Lover": "Fitness Tracker",
};

export default function ClientInteractive() {
  const [personality, setPersonality] = useState(finderOptions.personality[0]);
  const [occasion, setOccasion] = useState(finderOptions.occasion[0]);
  const [budget, setBudget] = useState(finderOptions.budget[1]);

  const recommendation = useMemo(() => {
    if (occasion === "Long Distance") {
      return "Care Package";
    }

    if (budget === "$500+" && personality !== "Practical") {
      return "Romantic Getaway";
    }

    return recommendations[personality] ?? "Personalized Watch";
  }, [budget, occasion, personality]);

  return (
    <section aria-label="Gift Finder" className="bg-[#111111] px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-semibold uppercase text-[#C9A96E]">LoveVerse Gift Finder</p>
          <p className="mt-4 text-3xl font-semibold leading-tight">Need a quick direction for his gift?</p>
          <p className="mt-4 text-sm leading-6 text-white/70">
            Choose the closest match below. For the full guided experience, use the main LoveVerse gift finder.
          </p>
          <Link href="/gift-finder" className="mt-6 inline-flex rounded-2xl bg-[#C9A96E] px-5 py-3 text-sm font-semibold text-[#111111]">
            Open Full Gift Finder
          </Link>
        </div>

        <div className="grid gap-4">
          <label className="grid gap-2 text-sm font-semibold">
            Personality
            <select value={personality} onChange={(event) => setPersonality(event.target.value)} className="rounded-2xl border border-white/10 bg-[#1B1B1B] px-4 py-3 text-white">
              {finderOptions.personality.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>

          <label className="grid gap-2 text-sm font-semibold">
            Occasion
            <select value={occasion} onChange={(event) => setOccasion(event.target.value)} className="rounded-2xl border border-white/10 bg-[#1B1B1B] px-4 py-3 text-white">
              {finderOptions.occasion.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>

          <label className="grid gap-2 text-sm font-semibold">
            Budget
            <select value={budget} onChange={(event) => setBudget(event.target.value)} className="rounded-2xl border border-white/10 bg-[#1B1B1B] px-4 py-3 text-white">
              {finderOptions.budget.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>

          <div className="rounded-2xl border border-[#C9A96E]/30 bg-[#C9A96E]/10 p-5">
            <p className="text-sm text-white/70">Suggested direction</p>
            <p className="mt-2 text-2xl font-semibold text-[#F5DDAA]">{recommendation}</p>
            <p className="mt-3 text-sm leading-6 text-white/70">
              Use this as a starting point, then personalize it with a note, date, or plan that connects to your relationship.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
