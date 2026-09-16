import Link from 'next/link';

export function WeddingGiftFinalCTA() {
  return (
    <section className="bg-[#b48a5c] px-5 py-16 text-center sm:px-8">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-(--font-playfair) text-4xl text-[#fffaf4] sm:text-5xl">
          Find a Wedding Gift They’ll Remember
        </h2>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#fffaf4]/90">
          Choose from thoughtful wedding gifts for newlyweds, then match your choice to their style, your relationship and your budget.
        </p>
        <Link
          href="#gift-picks"
          className="mt-7 inline-block bg-[#29251f] px-7 py-3 text-sm font-semibold text-[#fffaf4] transition hover:bg-white hover:text-[#29251f]"
        >
          Explore the 20 Wedding Gifts
        </Link>
      </div>
    </section>
  );
}
