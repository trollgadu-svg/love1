export default function RomanticCTA() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-24">
      <div className="relative overflow-hidden rounded-2xl md:rounded-[48px] bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f0f1a] border border-white/5 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.5)]">
        {/* Ambient glow */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-amber-500/5 rounded-full blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-rose-500/5 rounded-full blur-[120px]" />

        <div className="relative px-5 md:px-16 py-10 md:py-20">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_0.9fr] items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-2.5 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                <span className="text-[8px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
                  Find Your Next Romantic Story
                </span>
              </div>

              <h2 className="text-2xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
                <span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">
                  Find the luxury date idea
                </span>
                <br />
                <span className="bg-gradient-to-r from-amber-300 via-rose-300 to-amber-200 bg-clip-text text-transparent">
                  that feels like a storybook evening.
                </span>
              </h2>

              <p className="mt-3 md:mt-6 max-w-xl text-[10px] md:text-base leading-5 md:leading-8 text-white/40">
                Explore a collection of romantic escapes, premium destinations, and curated proposal ideas
                that feel cinematic, elegant, and effortlessly sophisticated.
              </p>

              <div className="mt-4 md:mt-10 grid grid-cols-1 sm:grid-cols-3 gap-2 md:gap-4">
                <a
                  href="/date-ideas"
                  className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] px-3 md:px-5 py-2.5 md:py-4 text-[8px] md:text-sm font-semibold text-white/60 text-center transition-all duration-300 hover:border-amber-500/20 hover:bg-white/[0.04] hover:text-amber-400 hover:-translate-y-0.5"
                >
                  Explore Date Ideas
                  <span className="block mt-0.5 text-[7px] md:text-[10px] text-white/20 group-hover:text-amber-400/40 transition-colors">150+ curated experiences</span>
                </a>
                <a
                  href="/travel"
                  className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] px-3 md:px-5 py-2.5 md:py-4 text-[8px] md:text-sm font-semibold text-white/60 text-center transition-all duration-300 hover:border-amber-500/20 hover:bg-white/[0.04] hover:text-amber-400 hover:-translate-y-0.5"
                >
                  Explore Destinations
                  <span className="block mt-0.5 text-[7px] md:text-[10px] text-white/20 group-hover:text-amber-400/40 transition-colors">Romantic getaways</span>
                </a>
                <a
                  href="/proposal-ideas"
                  className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] px-3 md:px-5 py-2.5 md:py-4 text-[8px] md:text-sm font-semibold text-white/60 text-center transition-all duration-300 hover:border-amber-500/20 hover:bg-white/[0.04] hover:text-amber-400 hover:-translate-y-0.5"
                >
                  Explore Proposal Ideas
                  <span className="block mt-0.5 text-[7px] md:text-[10px] text-white/20 group-hover:text-amber-400/40 transition-colors">Pop the question</span>
                </a>
              </div>
            </div>

            {/* Right card */}
            <div className="rounded-2xl md:rounded-[40px] border border-white/5 bg-white/[0.02] p-4 md:p-8 backdrop-blur-xl shadow-[0_20px_80px_-10px_rgba(0,0,0,0.3)]">
              <div className="flex items-center gap-2 mb-3 md:mb-4">
                <div className="flex -space-x-1.5">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="w-4 h-4 md:w-7 md:h-7 rounded-full border-2 border-[#1a1a2e] bg-gradient-to-br from-amber-400 to-rose-400" />
                  ))}
                </div>
                <span className="text-[7px] md:text-xs text-white/30 tracking-wider">Join 1M+ couples</span>
              </div>

              <h3 className="text-lg md:text-3xl font-black tracking-tight">
                <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">
                  Your next unforgettable date begins here.
                </span>
              </h3>
              <p className="mt-1 md:mt-4 text-[9px] md:text-sm leading-4 md:leading-7 text-white/40">
                Step into a world of curated romance, immersive luxury, and storytelling experiences
                made for modern couples.
              </p>

              <div className="mt-3 md:mt-8 space-y-1.5 md:space-y-3">
                {["Curated collections", "Premium destinations", "Expert recommendations"].map((item) => (
                  <div key={item} className="flex items-center gap-2 md:gap-3">
                    <div className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-gradient-to-r from-amber-400 to-rose-400" />
                    <span className="text-[8px] md:text-sm text-white/50">{item}</span>
                  </div>
                ))}
              </div>

              <a
                href="/date-ideas"
                className="group mt-3 md:mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl md:rounded-full bg-gradient-to-r from-amber-400 to-rose-400 px-4 md:px-8 py-2.5 md:py-4 text-[8px] md:text-sm font-bold uppercase tracking-[0.15em] text-black transition-all duration-500 hover:shadow-[0_0_40px_rgba(251,168,31,0.3)] hover:scale-[1.02]"
              >
                Start Exploring
                <svg className="w-2.5 h-2.5 md:w-4 md:h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}