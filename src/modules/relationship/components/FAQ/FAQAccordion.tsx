"use client";

import { useState } from "react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  title?: string;
  items: FAQItem[];
}

export function FAQAccordion({ title = "Frequently Asked Questions", items }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  if (items.length === 0) return null;

  return (
    <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-6 sm:p-8 mb-8">
      <h3 className="text-2xl font-bold text-white mb-6">{title}</h3>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="border border-slate-700/50 rounded-lg overflow-hidden">
            <button
              onClick={() => setOpenId(openId === item.id ? null : item.id)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-800/50 transition-colors"
              aria-expanded={openId === item.id}
            >
              <span className="text-white font-medium pr-4">{item.question}</span>
              <svg
                className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform ${
                  openId === item.id ? "transform rotate-180" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {openId === item.id && (
              <div className="p-4 pt-0 text-slate-300 leading-relaxed border-t border-slate-700/50">
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}