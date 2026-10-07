import Link from 'next/link';

const criteria = [
  {
    title: 'Name the reason for the splurge',
    description:
      'Start with a milestone or a long-standing wish, then decide what genuinely warrants a larger budget: a carefully chosen material, a bespoke commission, an extended experience or a coordinated set.',
  },
  {
    title: 'Ask for evidence of quality',
    description:
      'For jewelry, request clear metal and stone details and any applicable hallmark or certificate. For watches, check movement, service support and warranty. For crafted goods, ask about material, construction and care.',
  },
  {
    title: 'Make bespoke work specific',
    description:
      'Agree on the design brief, sketches or proofs, number of revisions, delivery date and cancellation terms before commissioning. Personalization adds value only when the recipient wants that detail.',
  },
  {
    title: 'Cost an experience end to end',
    description:
      'A premium meal, stay, workshop or private activity can be a strong shared gift. Check the dates, inclusions, travel, taxes, deposits and rescheduling rules; do not assume the headline package covers every extra.',
  },
  {
    title: 'Build a bundle around one purpose',
    description:
      'A larger set can feel generous when its pieces work together—for example, a reading bundle or a planned date. Compare the individual contents and avoid paying more for duplicate items or decorative filler.',
  },
  {
    title: 'Set a ceiling before comparing',
    description:
      'Keep the full purchase within ₹10,000, including delivery, insurance where relevant, engraving, wrapping and booking fees. If quality claims cannot be verified at that total, step down to a simpler option.',
  },
];

export function HowToChooseSection() {
  return (
    <section className="bg-rose-50/40 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-medium uppercase tracking-[0.35em] text-rose-600">
          Higher-value purchase guide
        </p>
        <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-5xl">
          When is a gift under ₹10,000 worth the extra spend?
        </h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-gray-600">
          Use the larger cap for a concrete gain in materials, craftsmanship, customization or
          experience—not simply to move to a more expensive version of the same idea.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {criteria.map((item) => (
            <article key={item.title} className="rounded-2xl border border-rose-100 bg-white p-6">
              <h3 className="font-bold text-gray-900">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">{item.description}</p>
            </article>
          ))}
        </div>
        <nav aria-label="Nearby gift budgets" className="mt-10 flex flex-wrap gap-4 text-sm">
          <Link className="font-semibold text-rose-700 underline" href="/gifts/under-5000">
            Compare premium gifts under ₹5,000
          </Link>
          <Link className="font-semibold text-rose-700 underline" href="/gifts/under-2000">
            Browse practical gifts under ₹2,000
          </Link>
        </nav>
      </div>
    </section>
  );
}
