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
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/[0.03] rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-rose-500/[0.03] rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
              Questions Answered
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
            <span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">
              Frequently Asked Questions
            </span>
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-3 md:space-y-4 max-w-4xl mx-auto">
          {faqs.map((faq, idx) => (
            <button
              key={idx}
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              className={`w-full text-left rounded-2xl md:rounded-3xl border p-5 md:p-8 transition-all duration-300 ${
                openIdx === idx
                  ? "border-amber-500/20 bg-white/[0.04]"
                  : "border-white/5 bg-white/[0.02] hover:border-white/10 hover:bg-white/[0.03]"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className={`text-base md:text-lg font-bold flex-1 leading-relaxed ${
                  openIdx === idx ? "text-white" : "text-white/70"
                }`}>
                  {faq.question}
                </h3>
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                  openIdx === idx ? "bg-amber-500/10 text-amber-400" : "bg-white/5 text-white/30"
                }`}>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ${
                      openIdx === idx ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </div>

              {openIdx === idx && (
                <div className="mt-4 md:mt-6 pt-4 md:pt-6 border-t border-white/5">
                  <p className="text-sm md:text-base leading-7 md:leading-8 text-white/50">
                    {faq.answer}
                  </p>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}