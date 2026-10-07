const placesToCompare = [
  { name: 'Tata CLiQ', href: 'https://www.tatacliq.com' },
  { name: 'Nykaa Fashion', href: 'https://www.nykaafashion.com' },
  { name: 'Flipkart', href: 'https://www.flipkart.com' },
  { name: 'Amazon India', href: 'https://www.amazon.in' },
  { name: 'Myntra', href: 'https://www.myntra.com' },
];

export function RetailerSection() {
  return (
    <section className="bg-blue-50/40 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-medium uppercase tracking-[0.35em] text-blue-700">
          Shopping checklist
        </p>
        <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
          Compare the full cost of a mid-range gift
        </h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-gray-600">
          These are examples of shopping destinations already referenced by this guide, not
          endorsements or monitored offers. Check the seller, exact material, customization fee,
          delivery charge and return terms on the listing before purchase.
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          {placesToCompare.map((place) => (
            <li key={place.name}>
              <a
                href={place.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-blue-700 underline"
              >
                Visit {place.name}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-gray-600">
          We do not confirm these sites’ current inventory, prices or promotions. A retailer name
          here is not an affiliate recommendation.
        </p>
      </div>
    </section>
  );
}
