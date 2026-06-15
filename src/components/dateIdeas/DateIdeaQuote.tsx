"use client";

interface Props {
  quote: string;
}

export default function DateIdeaQuote({ quote }: Props) {
  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-pink-50 to-rose-50" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-10">
        <blockquote className="text-center">
          <p className="text-[#09122C] font-black leading-[1.2] tracking-tight text-[clamp(24px,5vw,48px)]">
            "{quote}"
          </p>
        </blockquote>
      </div>
    </section>
  );
}
