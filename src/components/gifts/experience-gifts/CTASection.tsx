import Link from 'next/link';

export function CTASection() {
  return (
    <section className="bg-[#111111] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl text-center">
        <span className="inline-block text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">LoveVerse</span>
        <h2 className="mt-6 text-3xl font-light leading-tight text-white sm:text-4xl lg:text-5xl">
          Turn your next gift into a{' '}
          <span className="font-serif italic text-[#C9A96E]">memory you keep forever</span>
        </h2>
        <p className="mx-auto mt-6 max-w-7xl text-base leading-relaxed text-white/50">
          Choose an experience that feels personal, elevated, and easy to enjoy. The right gift is not just a present — it is a moment you both remember together.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/gifts"
            className="rounded-full border border-[#C9A96E] bg-[#C9A96E] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#111111] transition-all hover:bg-white hover:border-white"
          >
            Explore More Gifts
          </Link>
          <Link
            href="/date-ideas"
            className="rounded-full border border-white/20 px-8 py-3 text-sm font-medium uppercase tracking-widest text-white transition-all hover:border-[#C9A96E] hover:text-[#C9A96E]"
          >
            Discover Date Ideas
          </Link>
        </div>
      </div>
    </section>
  );
}