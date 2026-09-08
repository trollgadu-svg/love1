export function MoreInspiration() {
  return (
    <section className="bg-white px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">More Inspiration</span>
          <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
            More Ways To Gift{' '}
            <span className="font-serif italic text-[#C9A96E]">Extraordinary Moments</span>
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: 'Couple Bucket List Ideas', content: 'From seeing the Northern Lights to staying in an overwater villa, bucket list experiences create shared goals and unforgettable milestones.' },
            { title: 'Date Experience Gifts', content: 'Date experience gifts turn an ordinary evening into something extraordinary. Think private chef dinners, hot air balloon rides at sunrise, or couples spa packages.' },
            { title: 'Anniversary Experiences', content: 'Anniversary experiences celebrate not just the day but the journey. A weekend at a luxury resort or a private dinner recalling your first date.' },
            { title: 'Weekend Getaway Gifts', content: 'Weekend getaways are the perfect reset button for any relationship. A curated two-day escape can restore connection and create lasting memories.' },
            { title: 'Last Minute Experience Gifts', content: 'Same-day dinner reservations, next-day spa packages, or instantly bookable hot air balloon rides can be just as meaningful when chosen with thought.' },
            { title: 'Cheap Experience Gifts', content: 'A curated picnic at sunset, a scenic drive with hot chocolate, a stargazing night in the backyard — the most romantic gifts are often the simplest.' },
          ].map((item) => (
            <div key={item.title} className="rounded-[24px] border border-[#111111]/10 bg-[#F8F5EF] p-6 transition hover:border-[#C9A96E]/50">
              <h3 className="text-lg font-light text-[#111111]">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">{item.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}