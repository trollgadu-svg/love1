"use client";

interface LuxuryQuoteProps {
  quote: string;
  author?: string;
}

export default function LuxuryQuote({ quote, author }: LuxuryQuoteProps) {
  return (
    <section className="bg-[#FFFDF9] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20">
      <div className="max-w-[900px] mx-auto text-center">
        <div className="text-[#B76E79] text-[13px] font-bold tracking-[0.3em] mb-10 font-[Poppins]">
          ━━━━━━━━━━━━━━━━━━
        </div>

        <blockquote
          className="text-[#171717] text-[32px] sm:text-[42px] lg:text-[52px] leading-[1.1] tracking-[-0.02em] font-black"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          &ldquo;{quote}&rdquo;
        </blockquote>

        {author && (
          <p className="text-[#5A5552] text-[15px] sm:text-[16px] mt-8 font-[Poppins] font-medium tracking-[0.08em] uppercase">
            — {author}
          </p>
        )}

        <div className="text-[#B76E79] text-[13px] font-bold tracking-[0.3em] mt-10 font-[Poppins]">
          ━━━━━━━━━━━━━━━━━━
        </div>
      </div>
    </section>
  );
}