"use client";

import { useState } from 'react';
import Link from 'next/link';
import { type FC } from 'react';

type FAQ = {
  question: string;
  answer: string;
};

const FAQAccordion: FC<{ faqs: FAQ[] }> = ({ faqs }) => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="mx-auto max-w-5xl grid gap-4">
      {faqs.slice(0, 12).map((faq, index) => (
        <div key={index} className="bg-white rounded-3xl border shadow-sm p-4">
          <button
            onClick={() => setOpen(open === index ? null : index)}
            className="w-full flex items-center justify-between text-left"
          >
            <span className="text-lg font-semibold text-gray-900">{faq.question}</span>
            <span className="text-pink-600 font-bold">{open === index ? '−' : '+'}</span>
          </button>
          <div className={`${open === index ? 'block' : 'hidden'} mt-3 text-gray-600 leading-relaxed`}>
            <p>{faq.answer}</p>
          </div>
        </div>
      ))}

      <div className="text-center mt-2">
        <Link href="/faqs" className="text-pink-600 font-semibold">View All FAQs →</Link>
      </div>
    </div>
  );
};

export default FAQAccordion;
