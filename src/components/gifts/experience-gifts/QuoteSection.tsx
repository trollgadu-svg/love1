import Link from 'next/link';

export function QuoteSection() {
  return (
    <section className="bg-[#111111] px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl text-center">
        <span className="inline-block text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">LoveVerse Wisdom</span>
        <blockquote className="mt-8">
          <p className="text-3xl font-light leading-relaxed text-white sm:text-4xl lg:text-5xl">
            &ldquo;The best journeys are not measured in miles.
          </p>
          <p className="mt-4 text-3xl font-light leading-relaxed text-[#C9A96E] sm:text-4xl lg:text-5xl">
            They are measured in memories.&rdquo;
          </p>
        </blockquote>
        <div className="mt-10">
          <Link
            href="#best-gifts"
            className="inline-block rounded-full border border-[#C9A96E] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#C9A96E] transition hover:bg-[#C9A96E] hover:text-[#111111]"
          >
            Begin Your Journey
          </Link>
        </div>
      </div>
    </section>
  );
}