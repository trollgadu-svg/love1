'use client';

import { useState } from 'react';
import type { WeddingFAQ } from '@/data/wedding-gifts/weddingPageData';

export function WeddingGiftFAQ({ faqs }: { faqs: WeddingFAQ[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#d8c8b4] border-y border-[#d8c8b4]">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={faq.question} className="py-5">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 text-left"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${index}`}
              onClick={() => setOpenIndex(isOpen ? null : index)}
            >
              <span className="font-semibold text-[#29251f]">{faq.question}</span>
              <span className="text-2xl leading-none text-[#986b3f]">{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && (
              <div id={`faq-panel-${index}`} className="pt-4 pr-8 text-sm leading-7 text-[#665d52]">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

