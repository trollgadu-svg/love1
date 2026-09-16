'use client';

import { useMemo, useState } from 'react';
import { weddingGifts } from '@/data/wedding-gifts/weddingPageData';

const relationships = ['Friend', 'Sibling', 'Family', 'Coworker', 'Other'];
const styles = ['Practical', 'Personalized', 'Home', 'Experience', 'Traditional', 'Modern'];
const budgets = ['Under ₹1,000 / $50', '₹1,000–₹5,000 / $50–$150', '₹5,000–₹10,000 / $150–$300', '₹10,000–₹25,000 / $300–$750', '₹25,000+ / $750+'];
const formats = ['Physical gift', 'Experience', 'Cash', 'Personalized keepsake'] as const;
type GiftFormat = (typeof formats)[number];

type Answers = {
  relationship: string;
  style: string;
  budget: string;
  format: GiftFormat;
};

function scoreGift(gift: (typeof weddingGifts)[number], answers: Answers) {
  let score = 0;

  if (gift.giftType === answers.style) score += 7;
  if (gift.styles.includes(answers.style)) score += 4;
  if (answers.style === 'Home' && (gift.giftType === 'Home' || gift.styles.includes('Practical'))) score += 3;

  if (answers.format === 'Cash' && gift.formats.includes('Cash')) score += 6;
  if (answers.format === 'Experience' && gift.formats.includes('Experience')) score += 6;
  if (answers.format === 'Physical gift' && gift.formats.includes('Physical gift')) score += 5;
  if (answers.format === 'Personalized keepsake' && gift.formats.includes('Personalized keepsake')) score += 5;

  if (answers.relationship === 'Friend' && ['Personalized', 'Experience', 'Traditional'].includes(gift.giftType)) score += 2;
  if (answers.relationship === 'Sibling' && ['Personalized', 'Experience', 'Traditional', 'Modern'].includes(gift.giftType)) score += 2;
  if (answers.relationship === 'Family' && ['Home', 'Practical', 'Traditional', 'Experience'].includes(gift.giftType)) score += 2;
  if (answers.relationship === 'Coworker' && ['Home', 'Practical', 'Traditional', 'Modern'].includes(gift.giftType)) score += 2;

  if (answers.budget === 'Under ₹1,000 / $50' && gift.budgetTier === 'under-1000') score += 4;
  if (answers.budget === '₹1,000–₹5,000 / $50–$150' && gift.budgetTier === '1000-5000') score += 4;
  if (answers.budget === '₹5,000–₹10,000 / $150–$300' && gift.budgetTier === '5000-10000') score += 4;
  if (answers.budget === '₹10,000–₹25,000 / $300–$750' && gift.budgetTier === '10000-25000') score += 4;
  if (answers.budget === '₹25,000+ / $750+' && gift.budgetTier === '25000-plus') score += 4;

  if (gift.formats.includes(answers.format)) score += 2;
  if (gift.styles.includes(answers.style)) score += 1;

  return score;
}

export function QuickWeddingGiftFinder() {
  const [answers, setAnswers] = useState<Answers>({
    relationship: 'Friend',
    style: 'Personalized',
    budget: budgets[1],
    format: 'Physical gift',
  });

  const recommendation = useMemo(() => {
    return [...weddingGifts].sort((a, b) => scoreGift(b, answers) - scoreGift(a, answers))[0];
  }, [answers]);

  return (
    <section id="gift-finder" className="border-y border-[#d8c8b4] bg-[#eee4d7] px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="finder-heading">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#986b3f]">Quick Wedding Gift Finder</p>
          <h2 id="finder-heading" className="mt-4 font-(--font-playfair) text-4xl leading-tight text-[#29251f] sm:text-5xl">
            Find a wedding gift that matches their next chapter.
          </h2>
          <p className="mt-4 max-w-xl leading-7 text-[#665d52]">
            Answer four quick questions and we will suggest one gift from the wedding-focused shortlist.
          </p>
        </div>

        <div className="rounded-[1.5rem] border border-[#d8c8b4] bg-[#f8f4ee] p-5 shadow-[0_18px_48px_rgba(90,71,48,0.08)] sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-medium text-[#4c443b]">
              <span className="mb-2 block">Who are you gifting?</span>
              <select
                value={answers.relationship}
                onChange={(event) => setAnswers((current) => ({ ...current, relationship: event.target.value }))}
                className="w-full border border-[#cdbca5] bg-white px-3 py-3 text-sm text-[#29251f] outline-none transition focus:border-[#986b3f]"
              >
                {relationships.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-sm font-medium text-[#4c443b]">
              <span className="mb-2 block">What type of wedding gift?</span>
              <select
                value={answers.style}
                onChange={(event) => setAnswers((current) => ({ ...current, style: event.target.value }))}
                className="w-full border border-[#cdbca5] bg-white px-3 py-3 text-sm text-[#29251f] outline-none transition focus:border-[#986b3f]"
              >
                {styles.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-sm font-medium text-[#4c443b] sm:col-span-2">
              <span className="mb-2 block">What is your budget?</span>
              <select
                value={answers.budget}
                onChange={(event) => setAnswers((current) => ({ ...current, budget: event.target.value }))}
                className="w-full border border-[#cdbca5] bg-white px-3 py-3 text-sm text-[#29251f] outline-none transition focus:border-[#986b3f]"
              >
                {budgets.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-sm font-medium text-[#4c443b] sm:col-span-2">
              <span className="mb-2 block">What kind of gift?</span>
              <select
                value={answers.format}
                onChange={(event) => setAnswers((current) => ({ ...current, format: event.target.value as GiftFormat }))}
                className="w-full border border-[#cdbca5] bg-white px-3 py-3 text-sm text-[#29251f] outline-none transition focus:border-[#986b3f]"
              >
                {formats.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-6 border-l-2 border-[#b48a5c] bg-[#efe5d8] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#986b3f]">Recommended wedding gift</p>
            <h3 className="mt-2 font-(--font-playfair) text-2xl text-[#29251f]">{recommendation.name}</h3>
            <p className="mt-2 text-sm leading-6 text-[#665d52]">{recommendation.whyItWorks}</p>
            <a href="#gift-picks" className="mt-4 inline-block text-sm font-semibold text-[#986b3f] underline underline-offset-4">
              See the full gift idea
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

