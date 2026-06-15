"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

interface FAQ {
  question: string;
  answer: string;
}

interface Props {
  faqs?: FAQ[];
}

export default function DestinationFAQ({
  faqs = [],
}: Props) {
  const [openIndex, setOpenIndex] =
    useState<number | null>(0);

  if (!faqs.length) return null;

  return (
    <section className="relative py-12 sm:py-16 lg:py-20 overflow-hidden">

      {/* Luxury Glow */}

      <div className="absolute top-0 left-0 w-72 h-72 sm:w-96 sm:h-96 bg-pink-200/20 blur-[150px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-72 h-72 sm:w-96 sm:h-96 bg-rose-200/20 blur-[150px] rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}

        <div className="text-center">

          <span
            className="
            text-[#ff2f7b]
            uppercase
            tracking-[0.25em]
            text-xs
            font-black
          "
          >
            Frequently Asked Questions
          </span>

          <h2 className="mt-4 text-[#09122C] font-black leading-[1.05] tracking-tight text-[clamp(28px,4.5vw,44px)]">Everything Couples
            <span className="block">Want To Know</span>
          </h2>

          <p className="mt-6 text-[#5d6475] text-[clamp(15px,2vw,18px)] leading-relaxed max-w-7xl mx-auto">
            Answers to the most common questions
            couples ask before planning their
            romantic getaway.
          </p>

        </div>

        {/* FAQ */}

        <div className="mt-16 space-y-4">

          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={index} className="border-b border-pink-100 last:border-b-0 py-6 sm:py-8">

                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between text-left gap-4 sm:gap-6"
                >

                  <h3 className="text-[#09122C] font-black text-[clamp(18px,2.2vw,22px)] leading-snug">
                    {faq.question}
                  </h3>

                  <div className="shrink-0 w-12 h-12 rounded-full bg-[#fff1f7] flex items-center justify-center">
                    {isOpen ? (
                      <Minus
                        size={20}
                        className="text-[#ff2f7b]"
                      />
                    ) : (
                      <Plus
                        size={20}
                        className="text-[#ff2f7b]"
                      />
                    )}
                  </div>

                </button>

                <div
                  className={`overflow-hidden transition-all duration-500 ${isOpen ? "max-h-125 opacity-100 mt-6" : "max-h-0 opacity-0"}`}>

                  <p className="text-[#5d6475] text-[clamp(15px,2vw,18px)] leading-[1.9] pr-0 sm:pr-10">
                    {faq.answer}
                  </p>

                </div>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}