import Link from 'next/link';

export function TravelSection() {
  return (
    <section id="travel-experiences" className="bg-[#F8F5EF] px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">04 — Travel</span>
          <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
            Travel Experiences That Feel{' '}
            <span className="font-serif italic text-[#C9A96E]">Effortless</span>
          </h2>
          <p className="mx-auto mt-4 max-w-6xl text-[#111111]/60">
            Travel is one of the most powerful experience gifts a couple can receive. It creates new rituals, introduces fresh scenery, and gives them a shared story.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: 'Paris Weekend', desc: 'The city of love deserves a romantic escape.', link: '/travel/best-romantic-destinations', linkText: 'romantic destinations' },
            { title: 'Maldives Escape', desc: 'Island luxury for two.', link: '/travel/best-honeymoon-destinations', linkText: 'honeymoon destinations' },
            { title: 'Santorini Retreat', desc: 'Clifftop views and Mediterranean romance.', link: '/travel/romantic-destinations', linkText: 'romantic destinations' },
            { title: 'Kyoto Experience', desc: 'Japanese culture and serene temples.', link: '/travel', linkText: 'travel guides' },
            { title: 'Swiss Alps Getaway', desc: 'Mountain scenery and luxury.', link: '/travel/best-romantic-destinations', linkText: 'best destinations' },
            { title: 'Italian Riviera', desc: 'Coastal romance, world-class cuisine, and timeless beauty.', link: '/travel/romantic-destinations', linkText: 'romantic destinations' },
          ].map((item) => (
            <div key={item.title} className="rounded-[24px] border border-[#111111]/10 bg-white p-6 transition hover:border-[#C9A96E]/50 hover:shadow-lg">
              <h3 className="text-lg font-light text-[#111111]">{item.title}</h3>
              <p className="mt-2 text-sm text-[#111111]/50">
                {item.desc}{' '}
                <Link href={item.link} className="text-[#C9A96E] hover:text-[#111111] transition font-medium">
                  {item.linkText}
                </Link>.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}