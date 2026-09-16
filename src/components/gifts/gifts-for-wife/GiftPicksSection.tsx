import { giftPicks } from './editorial-data';

export function GiftPicksSection() {
  return (
    <section id="gift-picks" className="scroll-mt-8 bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9b4d58]">The shortlist</p>
        <h2 className="mt-3 font-playfair text-4xl text-[#292321] sm:text-5xl">15 Best Gifts for Your Wife</h2>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-[#5d514d]">The best gift for your wife does not have to be the most expensive one. The strongest choices usually reflect something she enjoys, a memory you share, or a detail that makes the gift feel specifically chosen for her.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {giftPicks.map((gift, index) => (
            <article key={gift.title} className="border border-[#e8d8d2] bg-[#fffdfa] p-6 transition hover:-translate-y-1 hover:border-[#c98e86] hover:shadow-lg">
              <p className="text-sm font-semibold text-[#b9786e]">{String(index + 1).padStart(2, '0')}</p>
              <h3 className="mt-4 font-playfair text-2xl text-[#292321]">{gift.title}</h3>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#9b4d58]">{gift.intent}</p>
              <p className="mt-4 text-sm leading-6 text-[#5d514d]"><strong className="text-[#292321]">Why we like it:</strong> {gift.description}</p>
              <p className="mt-4 border-t border-[#eee2dc] pt-4 text-sm text-[#5d514d]"><strong className="text-[#292321]">Typical budget:</strong> {gift.budget}</p>
              <p className="mt-3 text-sm leading-6 text-[#5d514d]"><strong className="text-[#292321]">Make it personal:</strong> {gift.personal}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
