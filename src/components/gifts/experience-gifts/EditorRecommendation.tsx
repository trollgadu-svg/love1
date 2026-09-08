export function EditorRecommendation() {
  return (
    <section className="bg-[#111111] px-4 sm:px-6 lg:px-8 py-16 lg:py-24 text-white">
      <div className="mx-auto max-w-6xl text-center">
        <span className="inline-block text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">Editor&rsquo;s Pick</span>
        <h2 className="mt-6 text-3xl font-light sm:text-4xl lg:text-5xl">
          Our Top Recommendation:{' '}
          <span className="font-serif italic text-[#C9A96E]">Couples Spa Retreat</span>
        </h2>
        <div className="mx-auto mt-8 max-w-3xl space-y-4 text-base leading-relaxed text-white/70">
          <p>
            If you are unsure what to choose, a couples spa retreat is the safest recommendation. It suits
            almost every couple, requires minimal planning, and works beautifully for birthdays, anniversaries,
            Valentine&rsquo;s Day, or a simple &ldquo;just because&rdquo; surprise.
          </p>
          <p>
            Spa experiences are widely available across the USA and India, can be booked last-minute, and
            offer a shared moment of calm that busy couples desperately need. The romance rating is high,
            the adventure level is low, and the stress reduction is immediate.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm">
          <div className="rounded-full border border-white/10 bg-white/5 px-6 py-2">
            <span className="text-white/50">Romance: </span>
            <span className="text-[#C9A96E]">★★★★☆</span>
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 px-6 py-2">
            <span className="text-white/50">Planning: </span>
            <span className="text-white">Easy</span>
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 px-6 py-2">
            <span className="text-white/50">Budget: </span>
            <span className="text-[#C9A96E]">₹₹₹</span>
          </div>
        </div>
      </div>
    </section>
  );
}