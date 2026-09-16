import Image from 'next/image';
import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[28rem] items-end overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1800&auto=format&fit=crop"
        alt="Elegant wedding gift arrangement for a newly married couple"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(35,29,24,.84),rgba(35,29,24,.29),rgba(35,29,24,.18))]" />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <div className="max-w-3xl text-[#fffaf4]">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#e8cda8]">LOVEVERSE WEDDING GIFT GUIDE</p>
          <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[#e8cda8]/80">UPDATED SEPTEMBER 2026</p>
          <h1 className="mt-6 font-(--font-playfair) text-5xl leading-[1.05] sm:text-7xl">
            Best Wedding Gifts (2026): 20 Thoughtful Ideas for Couples
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-[#f1e9df] sm:text-lg">
            Find a meaningful wedding gift for the newlyweds, from personalized keepsakes and elegant home gifts to useful upgrades, dining experiences, travel vouchers and thoughtful cash-gift ideas. Explore options for different budgets in India and the USA.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#gift-picks"
              className="bg-[#e8cda8] px-6 py-3 text-center text-sm font-semibold text-[#29251f] transition hover:bg-white"
            >
              Explore Wedding Gifts
            </Link>
            <Link
              href="#gift-finder"
              className="border border-white/60 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Find the Right Wedding Gift
            </Link>
          </div>

          <p className="mt-6 text-xs tracking-wide text-[#f1e9df]/80">20 curated ideas • India + USA budgets • Wedding-focused guide</p>
        </div>
      </div>
    </section>
  );
}
