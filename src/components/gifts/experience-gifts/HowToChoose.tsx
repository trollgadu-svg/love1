import Link from 'next/link';

export function HowToChoose() {
  return (
    <section className="bg-[#F8F5EF] px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">How To Choose</span>
          <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
            How To Choose The Right{' '}
            <span className="font-serif italic text-[#C9A96E]">Experience Gift</span>
          </h2>
          <p className="mx-auto mt-4 max-w-6xl text-[#111111]/60">
            The best experience gift depends on the couple, not just the price tag. Here is how to match an experience to their personality and needs.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: 'Consider Personality', items: ['Romantic or adventurous?', 'Introverted or social?', 'Planned or spontaneous?', 'Active or relaxed?'] },
            { title: 'Check Practical Factors', items: ['Budget range', 'Available time', 'Travel distance', 'Weather dependency'] },
            { title: 'Match The Occasion', items: ['Anniversary milestone', 'Birthday surprise', 'Valentine\'s Day', 'Just because'] },
            { title: 'Avoid Common Mistakes', items: ['Ignoring physical ability', 'Overlooking weather', 'Choosing too much planning', 'Forgetting dietary needs'] },
          ].map((section) => (
            <div key={section.title} className="rounded-[24px] border border-[#111111]/10 bg-white p-6 transition hover:border-[#C9A96E]/50 hover:shadow-lg">
              <h3 className="text-lg font-light text-[#111111]">{section.title}</h3>
              <ul className="mt-4 space-y-2">
                {section.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-[#111111]/60">
                    <span className="h-1 w-1 rounded-full bg-[#C9A96E]/60 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm text-[#111111]/40 text-center">
          Read more in our{' '}
          <Link href="/gifts" className="text-[#C9A96E] hover:text-[#111111] transition font-medium">
            complete gift guide
          </Link>
          .
        </p>
      </div>
    </section>
  );
}