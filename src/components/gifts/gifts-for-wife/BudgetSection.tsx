'use client';

import { memo } from 'react';
import { DollarSign } from 'lucide-react';
import { budgetGifts } from '@/data/gifts-for-wife/data';

export const BudgetSection = memo(function BudgetSection() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-green-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
          Thoughtful Gifts At Every Price Point
        </h2>
        <p className="text-gray-600 mb-8 text-lg">
          Meaningful gifts don't require a large budget. Personalization and thought matter most.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {budgetGifts.map((category, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-green-600">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-green-600" />
                {category.budget}
              </h3>
              <ul className="space-y-3">
                {category.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="text-gray-700 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});