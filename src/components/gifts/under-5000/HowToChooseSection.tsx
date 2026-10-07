import Link from 'next/link';

const criteria = [
  {
    title: 'Spend on the part they will notice',
    description:
      'For a mid-range gift, decide whether the recipient will value a better everyday material, a custom detail or an activity together. Put most of the budget there instead of paying extra for filler packaging.',
  },
  {
    title: 'Check the material, not the adjective',
    description:
      'For jewelry, leather, fragrance or home goods, read the stated material, dimensions and care instructions. “Premium” is not a specification; compare what is actually included.',
  },
  {
    title: 'Choose personalization with a clear payoff',
    description:
      'A date, initials, a short note or a photo can make a useful item feel specific. Confirm spelling, proof approval, production time and whether customized items can be returned.',
  },
  {
    title: 'Treat experiences as a complete outing',
    description:
      'For a class, meal, spa visit or local activity for two, check what the voucher covers, booking restrictions, travel costs and expiry. Leave room for add-ons instead of assuming the advertised activity is all-inclusive.',
  },
  {
    title: 'Match the occasion to the commitment',
    description:
      'A milestone anniversary may suit a durable keepsake; a birthday can suit a hobby upgrade; an ordinary date may be better spent on a shared experience. A larger price tag is not required to make the gesture meaningful.',
  },
  {
    title: 'Compare the final checkout total',
    description:
      'Keep delivery, gift wrap, engraving and taxes inside the ₹5,000 ceiling. If an item only fits before these charges, choose a simpler specification or a different category.',
  },
];

export function HowToChooseSection() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-medium uppercase tracking-[0.35em] text-blue-600">
          Mid-range buying guide
        </p>
        <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-5xl">
          How to choose a meaningful gift under ₹5,000
        </h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-gray-600">
          This tier is useful when you want a noticeable upgrade without treating the purchase as
          a luxury splurge. Compare the specific improvement the extra spend buys.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {criteria.map((item) => (
            <article key={item.title} className="rounded-2xl border border-blue-100 bg-blue-50/40 p-6">
              <h3 className="font-bold text-gray-900">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">{item.description}</p>
            </article>
          ))}
        </div>
        <nav aria-label="Nearby gift budgets" className="mt-10 flex flex-wrap gap-4 text-sm">
          <Link className="font-semibold text-blue-700 underline" href="/gifts/under-2000">
            Compare gifts under ₹2,000
          </Link>
          <Link className="font-semibold text-blue-700 underline" href="/gifts/under-10000">
            Explore premium gifts under ₹10,000
          </Link>
        </nav>
      </div>
    </section>
  );
}
