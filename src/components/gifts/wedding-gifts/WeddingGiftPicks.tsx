import { weddingGifts } from '@/data/wedding-gifts/weddingPageData';

export function WeddingGiftPicks() {
  return (
    <section id="gift-picks" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
      <div className="max-w-3xl">
        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#986b3f]"><span className="h-px w-8 bg-[#b48a5c]" /> The considered collection</div>
        <h2 className="mt-3 font-(--font-playfair) text-4xl sm:text-5xl">20 Best Wedding Gifts for Newlyweds</h2>
        <p className="mt-5 leading-8 text-[#665d52]">
          A good wedding gift should suit the couple, their home, their plans, or the significance of the occasion. These recommendations combine useful household gifts, personalized keepsakes, shared experiences and flexible choices such as cash.
        </p>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {weddingGifts.map((gift, index) => (
          <article
            key={gift.id}
            className="group flex h-full flex-col border border-[#d8c8b4] bg-[#fffdf9] p-6 shadow-[0_8px_24px_rgba(75,55,35,.035)] transition duration-300 hover:-translate-y-1 hover:border-[#b48a5c] hover:shadow-[0_18px_40px_rgba(75,55,35,.11)]"
          >
            <span className="text-xs font-semibold tracking-[0.2em] text-[#b48a5c]">{String(index + 1).padStart(2, '0')}</span>
            <h3 className="mt-4 font-(--font-playfair) text-2xl leading-tight text-[#29251f] transition-colors group-hover:text-[#986b3f]">{gift.name}</h3>
            <p className="mt-3 text-sm leading-6 text-[#665d52]">{gift.shortDescription}</p>

            <dl className="mt-6 space-y-4 border-t border-[#eadfd2] pt-5 text-sm text-[#29251f]">
              <div>
                <dt className="font-semibold">Why it works</dt>
                <dd className="mt-1 leading-6 text-[#665d52]">{gift.whyItWorks}</dd>
              </div>
              <div>
                <dt className="font-semibold">Best for</dt>
                <dd className="mt-1 text-[#665d52]">{gift.bestFor}</dd>
              </div>
              <div>
                <dt className="font-semibold">Typical budget</dt>
                <dd className="mt-1 text-[#665d52]">
                  India: {gift.budgetInr}
                  <br />
                  USA: {gift.budgetUsd}
                </dd>
              </div>
              <div>
                <dt className="font-semibold">Presentation idea</dt>
                <dd className="mt-1 leading-6 text-[#665d52]">{gift.presentationIdea}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <p className="mt-8 text-xs leading-6 text-[#786d60]">
        Typical ranges can vary by brand, materials, customization, location and the provider behind an experience.
      </p>
    </section>
  );
}
