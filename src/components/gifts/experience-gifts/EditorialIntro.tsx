import { SmartImage } from '@/components/ui/SmartImage';

export function EditorialIntro() {
  return (
    <section className="bg-white px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1.2fr,0.8fr] lg:items-center">
          <div>
            <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">The LoveVerse Philosophy</span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Why Experiences Make the{' '}
              <span className="font-serif italic text-[#C9A96E]">Best Gifts</span>
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#111111]/70">
              <p>
                The most memorable gifts are not always the most expensive. They are the ones that give a couple a story, a shared laugh, a private moment, or a new tradition. Experience gifts turn ordinary days into lasting memories and make your love feel more alive.
              </p>
              <p>
                Neuroscience shows that emotional events are encoded more strongly than routine purchases. A shared spa day, a surprise rooftop dinner, or a weekend retreat creates lasting neural imprints because the moment is rich, novel, and meaningful.
              </p>
              <p>
                Experiences offer a rare chance to focus on each other without the distractions of daily life. When you gift a couple a live concert, a guided hike, or a cooking class, you are giving them time to reconnect, laugh, reflect, and celebrate together.
              </p>
            </div>
          </div>
          <div className="relative h-80 sm:h-96 lg:h-[500px] overflow-hidden rounded-[32px] bg-[#111111]">
            <SmartImage
              src="https://images.unsplash.com/photo-1518893883800-45cd0954574b?q=80&w=800"
              alt="Romantic couple sharing an experience gift - luxury sunset moment"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/60 to-transparent" />
            <blockquote className="absolute bottom-6 left-6 right-6 text-white">
              <p className="text-lg font-light italic leading-relaxed">
                &ldquo;The best gifts aren&rsquo;t things. They&rsquo;re moments you never stop talking about.&rdquo;
              </p>
              <footer className="mt-3 text-xs uppercase tracking-widest text-[#C9A96E]">— LoveVerse</footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}