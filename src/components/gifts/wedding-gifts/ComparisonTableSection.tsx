'use client';

import { ComparisonGift } from '@/data/wedding-gifts/data';

interface Props {
  gifts: ComparisonGift[];
}

export function ComparisonTableSection({ gifts }: Props) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-xs uppercase tracking-[0.35em] text-amber-600 font-medium">Comparison</p>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950">
            Wedding Gifts Compared Side By Side
          </h2>
          <p className="mt-4 max-w-6xl text-stone-600 text-lg leading-relaxed">
            Quickly compare top wedding gifts across romance, luxury, practicality, longevity, and budget.
          </p>
        </div>

        <div className="overflow-x-auto rounded-[32px] border border-stone-200 shadow-sm">
          <table className="w-full min-w-[600px] text-left">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-200">
                <th className="px-6 py-5 text-sm font-bold text-slate-900">Gift</th>
                <th className="px-6 py-5 text-sm font-bold text-slate-900">Romantic</th>
                <th className="px-6 py-5 text-sm font-bold text-slate-900">Luxury</th>
                <th className="px-6 py-5 text-sm font-bold text-slate-900">Practical</th>
                <th className="px-6 py-5 text-sm font-bold text-slate-900">Lasts Years</th>
                <th className="px-6 py-5 text-sm font-bold text-slate-900">Best Budget</th>
              </tr>
            </thead>
            <tbody>
              {gifts.map((gift, i) => (
                <tr
                  key={gift.gift}
                  className={`border-b border-stone-100 transition-colors hover:bg-amber-50/50 ${i % 2 === 0 ? 'bg-white' : 'bg-stone-50/30'}`}
                >
                  <td className="px-6 py-4 text-sm font-semibold text-slate-900 whitespace-nowrap">{gift.gift}</td>
                  <td className="px-6 py-4 text-sm text-amber-600">{gift.romantic}</td>
                  <td className="px-6 py-4 text-sm text-amber-600">{gift.luxury}</td>
                  <td className="px-6 py-4 text-sm text-emerald-600">{gift.practical}</td>
                  <td className="px-6 py-4 text-sm text-indigo-600">{gift.lastsYears}</td>
                  <td className="px-6 py-4 text-sm text-stone-600 whitespace-nowrap">{gift.bestBudget}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs text-stone-400 text-center">
          Ratings: ★★★★★ = Excellent | ★★★★☆ = Great | ★★★☆☆ = Good | ★★☆☆☆ = Fair
        </p>
      </div>
    </section>
  );
}