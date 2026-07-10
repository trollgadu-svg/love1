import { SmartImage } from "@/components/ui/SmartImage";

export default function DateHero() {
  return (
    <section className="relative min-h-[90vh] sm:min-h-[100vh] overflow-hidden text-white">
      <div className="absolute inset-0">
        <SmartImage
          src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781811624/resized_andre-jackson-IXLS59CTgDE-unsplash_vkw8xd.webp"
          alt="Luxury romantic date experience"
          fill
          sizes="100vw"
          className="object-cover"
          variant="hero"
          priority
        />
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.15),transparent_40%)]" />

      {/* Content */}
      <div className="relative z-10 flex min-h-[90vh] sm:min-h-[100vh] items-center justify-center">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">

          {/* Luxury Badge */}
          <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 sm:px-6 sm:py-3 backdrop-blur-xl">
            <span className="text-[9px] sm:text-xs uppercase tracking-[0.35em] sm:tracking-[0.45em] text-amber-200">
              LoveVerse Collection
            </span>
          </div>

          {/* Label */}
          <p className="mt-6 sm:mt-10 text-[10px] sm:text-sm uppercase tracking-[0.4em] sm:tracking-[0.6em] text-amber-300">
            Romantic Date Ideas
          </p>

          {/* Headline */}
          <h1 className="mx-auto mt-6 sm:mt-8 max-w-5xl text-4xl sm:text-6xl lg:text-7xl font-black leading-[0.95] tracking-[-0.04em] sm:tracking-[-0.05em]">
            Extraordinary
            <br />
            Date Experiences
          </h1>

          {/* Description */}
          <p className="mx-auto mt-6 sm:mt-10 max-w-3xl text-sm sm:text-lg leading-7 sm:leading-9 text-slate-200 md:text-xl">
            Curated romantic experiences designed to transform
            ordinary moments into unforgettable memories.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 sm:mt-14 flex flex-wrap justify-center gap-3 sm:gap-5">

            <button className="rounded-full bg-amber-300 px-6 py-3 sm:px-10 sm:py-4 text-[10px] sm:text-sm font-semibold uppercase tracking-[0.2em] text-slate-950 transition hover:bg-amber-200">
              Explore Ideas
            </button>

            <button className="rounded-full border border-white/20 bg-white/10 px-6 py-3 sm:px-10 sm:py-4 text-[10px] sm:text-sm font-semibold uppercase tracking-[0.2em] backdrop-blur-xl transition hover:bg-white/20">
              Browse Categories
            </button>

          </div>

          {/* Scroll Indicator */}
          <div className="mt-16 sm:mt-24 flex flex-col items-center">

            <span className="text-[9px] sm:text-xs uppercase tracking-[0.3em] sm:tracking-[0.4em] text-white/60">
              Scroll To Explore
            </span>

            <div className="mt-3 sm:mt-4 h-12 sm:h-16 w-[1px] bg-gradient-to-b from-white/80 to-transparent" />

          </div>

        </div>
      </div>
    </section>
  );
}