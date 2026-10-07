export function EEATSection() {
  return (
    <section className="bg-gradient-to-b from-rose-950 to-pink-950 px-4 py-16 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-medium uppercase tracking-[0.35em] text-rose-300">
          How to use this guide
        </p>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
          A decision aid for a higher-value purchase
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold">What changes at this budget</h3>
            <p className="mt-3 text-sm leading-relaxed text-rose-100/80">
              Consider whether the higher spend buys a verifiable improvement: a documented
              material, a maker’s customization service, a longer experience, or a more complete
              set. A prestigious-sounding label alone is not evidence of quality.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold">Price and purchase checks</h3>
            <p className="mt-3 text-sm leading-relaxed text-rose-100/80">
              This guide does not track stock or confirm current prices. Before paying a premium,
              compare the exact material, dimensions, inclusions, service or warranty, delivery,
              customization charge and cancellation terms.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold">Last updated</h3>
            <p className="mt-3 text-sm leading-relaxed text-rose-100/80">
              Reviewed 6 October 2026. The examples describe gift categories, not individually
              verified products or investment advice. Recheck the seller’s specifications and
              policies before making a high-value purchase.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
