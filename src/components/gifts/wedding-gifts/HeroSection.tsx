import Image from 'next/image';
import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[36rem] items-end overflow-hidden sm:min-h-[42rem]">
      <Image
        src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1800&auto=format&fit=crop"
        alt="Elegant wedding gift arrangement for a newly married couple"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(27,23,20,.9),rgba(38,30,24,.48),rgba(38,30,24,.2))]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(27,23,20,.64),transparent_56%)]" />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="max-w-3xl text-[#fffaf4]">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-[#e8cda8]">
            <span className="h-px w-10 bg-[#e8cda8]" />
            <span>LoveVerse wedding gift guide</span>
          </div>
          <p className="mt-5 text-xs uppercase tracking-[0.2em] text-[#e8cda8]/80">Updated September 2026</p>
          <h1 className="mt-6 max-w-2xl font-(--font-playfair) text-5xl leading-[1.02] sm:text-7xl">
            Best Wedding Gifts (2026): 20 Thoughtful Ideas for Couples
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-[#f1e9df] sm:text-lg">
            Find a meaningful wedding gift for the newlyweds, from personalized keepsakes and elegant home gifts to useful upgrades, dining experiences, travel vouchers and thoughtful cash-gift ideas. Explore options for different budgets in India and the USA.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#gift-picks"
              className="border border-[#e8cda8] bg-[#e8cda8] px-6 py-3 text-center text-sm font-semibold text-[#29251f] shadow-[0_12px_30px_rgba(0,0,0,.16)] transition hover:border-white hover:bg-white"
            >
              Explore Wedding Gifts
            </Link>
            <Link
              href="#gift-finder"
              className="border border-white/60 bg-black/10 px-6 py-3 text-center text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
            >
              Find the Right Wedding Gift
            </Link>
          </div>

          <p className="mt-7 border-l border-[#e8cda8]/70 pl-3 text-xs tracking-wide text-[#f1e9df]/80">20 curated ideas • India + USA budgets • Wedding-focused guide</p>
        </div>
      </div>
    </section>
  );
}
