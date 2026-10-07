export function EEATSection() {
  return (
    <section className="bg-gradient-to-b from-blue-950 to-indigo-950 px-4 py-16 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-medium uppercase tracking-[0.35em] text-blue-300">
          How to use this guide
        </p>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
          A practical shortlist for a considered mid-range gift
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold">What this list compares</h3>
            <p className="mt-3 text-sm leading-relaxed text-blue-100/80">
              Gift directions are grouped around usefulness, the option to add a personal detail,
              and whether the idea suits a shared occasion. The list is editorial guidance, not a
              ranking from product testing.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold">Price and availability</h3>
            <p className="mt-3 text-sm leading-relaxed text-blue-100/80">
              We do not monitor live listings. Treat any displayed amount as an unverified guide
              estimate and confirm the current price, delivery, customization fee and return terms
              with the seller before ordering.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold">Last updated</h3>
            <p className="mt-3 text-sm leading-relaxed text-blue-100/80">
              Reviewed 6 October 2026. Materials, warranty coverage and personalization options
              vary by maker; check the item details rather than relying on a category name alone.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
