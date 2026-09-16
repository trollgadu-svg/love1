import Link from 'next/link';

export function WeddingGiftFinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#29251f] px-5 py-24 text-center sm:px-8 sm:py-28">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(232,205,168,.22),transparent_48%)]" />
      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#e8cda8]">The thoughtful finish</p>
        <h2 className="mt-5 font-(--font-playfair) text-4xl text-[#fffaf4] sm:text-5xl">
          Find a Wedding Gift They’ll Remember
        </h2>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#fffaf4]/90">
          Choose from thoughtful wedding gifts for newlyweds, then match your choice to their style, your relationship and your budget.
        </p>
        <Link
          href="#gift-picks"
          className="mt-8 inline-block border border-[#e8cda8] bg-[#e8cda8] px-7 py-3 text-sm font-semibold text-[#29251f] transition hover:border-white hover:bg-white"
        >
          Explore the 20 Wedding Gifts
        </Link>
      </div>
    </section>
  );
}
