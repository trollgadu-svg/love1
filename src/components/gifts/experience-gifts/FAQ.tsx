'use client';

import type { FAQItem } from '@/data/experience-gifts/faq';

interface Props {
  items: FAQItem[];
}

export function FAQ({ items }: Props) {
  return (
    <section id="faq" className="bg-white px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">FAQ</span>
          <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
            Frequently Asked{' '}
            <span className="font-serif italic text-[#C9A96E]">Questions</span>
          </h2>
        </div>
        <div className="space-y-4">
          {items.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-[24px] border border-[#111111]/10 bg-[#F8F5EF] p-6 transition hover:border-[#C9A96E]/50 open:border-[#C9A96E]/30"
            >
              <summary className="cursor-pointer text-base font-medium text-[#111111] transition group-open:text-[#C9A96E] list-none flex items-center justify-between">
                <span>{faq.question}</span>
                <span className="ml-4 text-[#C9A96E] transition group-open:rotate-45 text-xl leading-none">+</span>
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-[#111111]/60">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}