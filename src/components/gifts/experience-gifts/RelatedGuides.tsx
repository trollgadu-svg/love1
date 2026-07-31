import Link from 'next/link';

export function RelatedGuides() {
  const guides = [
    { label: 'Romantic Destinations', href: '/travel/romantic-destinations' },
    { label: 'Honeymoon Destinations', href: '/travel/best-honeymoon-destinations' },
    { label: 'Proposal Destinations', href: '/travel/best-proposal-destinations' },
    { label: 'Proposal Gift Ideas', href: '/gifts/proposal-gifts' },
    { label: 'Anniversary Gifts', href: '/gifts/anniversary-gifts' },
    { label: 'Luxury Romantic Gifts', href: '/gifts/luxury-romantic-gifts' },
    { label: 'Personalized Romantic Gifts', href: '/gifts/personalized-romantic-gifts' },
    { label: 'Date Ideas for Couples', href: '/date-ideas' },
  ];

  return (
    <section className="bg-[#F8F5EF] px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">Explore More</span>
          <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
            Related LoveVerse{' '}
            <span className="font-serif italic text-[#C9A96E]">Guides</span>
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {guides.map((guide) => (
            <Link
              key={guide.href}
              href={guide.href}
              className="rounded-[24px] border border-[#111111]/10 bg-white p-5 text-[#111111] transition hover:border-[#C9A96E]/50 hover:shadow-lg"
            >
              <h3 className="text-sm font-light">{guide.label}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}