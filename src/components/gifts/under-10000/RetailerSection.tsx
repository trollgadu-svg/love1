const placesToCompare = [
  { name: 'Tanishq', href: 'https://www.tanishq.co.in' },
  { name: 'CaratLane', href: 'https://www.caratlane.com' },
  { name: 'Titan', href: 'https://www.titan.co.in' },
  { name: 'Ethos Watches', href: 'https://www.ethoswatches.com' },
  { name: 'Helios', href: 'https://www.helioswatches.com' },
  { name: 'Amazon India', href: 'https://www.amazon.in' },
];

export function RetailerSection() {
  return (
    <section className="bg-rose-50/40 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-medium uppercase tracking-[0.35em] text-rose-700">
          Before a higher-value purchase
        </p>
        <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
          Verify the details with the seller
        </h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-gray-600">
          The destinations below are examples already present in this guide, not endorsements,
          affiliates or guarantees. For a premium purchase, verify the exact specification,
          applicable hallmark or certificate, warranty provider, service process, delivery
          insurance and return or cancellation policy directly.
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          {placesToCompare.map((place) => (
            <li key={place.name}>
              <a
                href={place.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-rose-700 underline"
              >
                Visit {place.name}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-gray-600">
          No live price, stock, warranty or return-policy checks are performed on this page.
          Compare the same specification across sellers and keep all fees within your budget.
        </p>
      </div>
    </section>
  );
}
