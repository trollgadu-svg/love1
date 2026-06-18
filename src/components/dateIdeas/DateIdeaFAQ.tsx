"use client";

import { DateFaq } from "@/types/dateIdea";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface Props {
  faqs: DateFaq[];
}

export default function DateIdeaFAQ({ faqs }: Props) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">
      <div className="absolute left-0 top-0 w-80 h-80 bg-pink-200/20 blur-[150px] rounded-full" />
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-rose-200/20 blur-[150px] rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-[#ff2f7b] uppercase tracking-[0.25em] text-xs font-black">
            Questions Answered
          </span>

          <h2 className="mt-4 text-[#09122C] font-black leading-[1.05] tracking-tight text-[clamp(28px,4.5vw,48px)]">
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <button
              key={idx}
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              className="w-full text-left bg-[#fffdf9]/70 backdrop-blur-md rounded-2xl border border-[#e7dfd3]/40 p-6 sm:p-8 hover:border-[#ff2f7b]/30 hover:bg-[#fffdf9]/90 transition-all duration-300"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-[#09122C] font-black text-base sm:text-lg flex-1">
                  {faq.question}
                </h3>
                <ChevronDown
                  className={`w-5 h-5 text-pink-500 flex-shrink-0 transition-transform duration-300 ${
                    openIdx === idx ? "rotate-180" : ""
                  }`}
                />
              </div>

              {openIdx === idx && (
                <p className="mt-4 text-[#5c4e3e] text-sm sm:text-base leading-relaxed">
                  {faq.answer}
                </p>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
