'use client';

import { memo } from 'react';
import { faqs } from '@/data/gifts-for-wife/data';

export const FAQSection = memo(function FAQSection() {
  return (
    <section id="faqs" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details key={index} className="bg-white rounded-lg border border-gray-200 overflow-hidden group">
              <summary className="p-6 cursor-pointer flex items-center justify-between hover:bg-gray-50 transition">
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <span className="text-rose-600 font-bold select-none group-open:hidden">+</span>
                  <span className="text-rose-600 font-bold select-none hidden group-open:inline">−</span>
                  {faq.question}
                </h3>
                <span className="text-gray-400 group-open:rotate-180 transition">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </span>
              </summary>
              <div className="px-6 pb-6 text-gray-700 border-t border-gray-200">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
});