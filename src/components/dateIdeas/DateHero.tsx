import Image from "next/image";

export default function DateHero() {
  return (
    <section className="relative min-h-[100vh] overflow-hidden text-white">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2000&auto=format&fit=crop"
          alt="Luxury romantic date experience"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.15),transparent_40%)]" />

      {/* Content */}
      <div className="relative z-10 flex min-h-[100vh] items-center justify-center">
        <div className="mx-auto max-w-6xl px-6 text-center">

          {/* Luxury Badge */}
          <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-6 py-3 backdrop-blur-xl">
            <span className="text-xs uppercase tracking-[0.45em] text-amber-200">
              LoveVerse Collection
            </span>
          </div>

          {/* Label */}
          <p className="mt-10 text-sm uppercase tracking-[0.6em] text-amber-300">
            Romantic Date Ideas
          </p>

          {/* Headline */}
          <h1 className="mx-auto mt-8 max-w-5xl text-6xl font-black leading-[0.9] tracking-[-0.05em] sm:text-7xl lg:text-[7rem]">
            Extraordinary
            <br />
            Date Experiences
          </h1>

          {/* Description */}
          <p className="mx-auto mt-10 max-w-3xl text-lg leading-9 text-slate-200 md:text-xl">
            Curated romantic experiences designed to transform
            ordinary moments into unforgettable memories.
            Discover luxury escapes, beach sunsets,
            anniversary celebrations and meaningful adventures
            crafted for modern couples.
          </p>

          {/* CTA Buttons */}
          <div className="mt-14 flex flex-wrap justify-center gap-5">

            <button className="rounded-full bg-amber-300 px-10 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-950 transition hover:bg-amber-200">
              Explore Ideas
            </button>

            <button className="rounded-full border border-white/20 bg-white/10 px-10 py-4 text-sm font-semibold uppercase tracking-[0.2em] backdrop-blur-xl transition hover:bg-white/20">
              Browse Categories
            </button>

          </div>

          {/* Scroll Indicator */}
          <div className="mt-24 flex flex-col items-center">

            <span className="text-xs uppercase tracking-[0.4em] text-white/60">
              Scroll To Explore
            </span>

            <div className="mt-4 h-16 w-[1px] bg-gradient-to-b from-white/80 to-transparent" />

          </div>

        </div>
      </div>
    </section>
  );
}