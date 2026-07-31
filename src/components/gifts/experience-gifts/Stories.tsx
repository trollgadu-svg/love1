import Link from 'next/link';
import { CoupleStory } from '@/data/experience-gifts/stories';

export function Stories({ stories }: { stories: CoupleStory[] }) {
  return (
    <section className="bg-[#F8F5EF] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <span className="inline-block text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">
          LoveVerse Stories
        </span>
        <h2 className="mt-6 text-3xl font-light leading-tight text-[#111111] sm:text-4xl lg:text-5xl">
          Real Couples,{' '}
          <span className="font-serif italic text-[#C9A96E]">Real Experiences</span>
        </h2>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-[#111111]/60">
          These stories are inspired by real couples who turned a gift into a memory that lasts.
        </p>

        <div className="mt-16 space-y-20">
          {stories.map((story, index) => (
            <article key={index} className="grid gap-8 md:grid-cols-2 md:items-center md:gap-12">
              <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                <img
                  src={story.image}
                  alt={story.title}
                  className="h-80 w-full rounded-lg object-cover shadow-lg"
                  loading={index < 2 ? 'eager' : 'lazy'}
                />
              </div>
              <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                <h3 className="text-2xl font-light leading-snug text-[#111111] sm:text-3xl">
                  {story.title}
                </h3>
                <div className="mt-6 space-y-4">
                  {story.paragraphs.slice(0, 2).map((paragraph, pIdx) => (
                    <p key={pIdx} className="text-base leading-relaxed text-[#111111]/70">
                      {paragraph}
                    </p>
                  ))}
                </div>
                <details className="mt-4 group cursor-pointer">
                  <summary className="text-sm font-medium uppercase tracking-widest text-[#C9A96E] transition-colors hover:text-[#b8983e]">
                    Read Full Story
                  </summary>
                  <div className="mt-4 space-y-4">
                    {story.paragraphs.slice(2).map((paragraph, pIdx) => (
                      <p key={pIdx} className="text-base leading-relaxed text-[#111111]/70">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </details>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section className="bg-[#111111] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl text-center">
        <span className="inline-block text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">LoveVerse</span>
        <h2 className="mt-6 text-3xl font-light leading-tight text-white sm:text-4xl lg:text-5xl">
          Turn your next gift into a{' '}
          <span className="font-serif italic text-[#C9A96E]">memory you keep forever</span>
        </h2>
        <p className="mx-auto mt-6 max-w-7xl text-base leading-relaxed text-white/50">
          Choose an experience that feels personal, elevated, and easy to enjoy. The right gift is not just a present — it is a moment you both remember together.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/gifts"
            className="rounded-full border border-[#C9A96E] bg-[#C9A96E] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#111111] transition-all hover:bg-white hover:border-white"
          >
            Explore More Gifts
          </Link>
          <Link
            href="/date-ideas"
            className="rounded-full border border-white/20 px-8 py-3 text-sm font-medium uppercase tracking-widest text-white transition-all hover:border-[#C9A96E] hover:text-[#C9A96E]"
          >
            Discover Date Ideas
          </Link>
        </div>
      </div>
    </section>
  );
}