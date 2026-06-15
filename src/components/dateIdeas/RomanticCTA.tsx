export default function RomanticCTA() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="overflow-hidden rounded-[48px] bg-gradient-to-r from-[#f55d92] via-[#d84ba0] to-[#6d3cd8] px-8 py-16 text-white shadow-[0_40px_120px_rgba(148,50,255,0.22)]">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.9fr] items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-rose-100/90">Find Your Next Romantic Story</p>
            <h2 className="mt-4 text-4xl font-black sm:text-5xl">Find the luxury date idea that feels like a storybook evening.</h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-rose-100/90">
              Explore a collection of romantic escapes, premium destinations, and curated proposal ideas that feel cinematic, elegant, and effortlessly sophisticated.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <a className="rounded-3xl border border-white/20 bg-white/10 px-5 py-4 text-sm font-semibold text-white text-center transition hover:bg-white/15" href="/date-ideas">
                Explore Date Ideas
              </a>
              <a className="rounded-3xl border border-white/20 bg-white/10 px-5 py-4 text-sm font-semibold text-white text-center transition hover:bg-white/15" href="/travel">
                Explore Destinations
              </a>
              <a className="rounded-3xl border border-white/20 bg-white/10 px-5 py-4 text-sm font-semibold text-white text-center transition hover:bg-white/15" href="/proposal-ideas">
                Explore Proposal Ideas
              </a>
            </div>
          </div>

          <div className="rounded-[40px] border border-white/15 bg-white/10 p-8 shadow-[0_20px_80px_rgba(255,255,255,0.1)] backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.35em] text-rose-100/80">Start Exploring</p>
            <h3 className="mt-4 text-3xl font-black text-white">Your next unforgettable date begins here.</h3>
            <p className="mt-4 text-sm leading-7 text-rose-100/90">Step into a world of curated romance, immersive luxury, and storytelling experiences made for modern couples.</p>
            <button className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-white px-8 py-4 text-sm font-semibold text-slate-950 transition hover:bg-slate-100">
              Start Exploring
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}