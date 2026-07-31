import Link from 'next/link';
import { SmartImage } from '@/components/ui/SmartImage';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#111111] min-h-[85vh] flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0">
        <SmartImage
          src="https://images.unsplash.com/photo-1474552226712-ac0f0961a954?q=80&w=1920"
          alt="Luxury experience gifts for couples - romantic escapes and adventures by LoveVerse"
          fill
          className="object-cover"
          priority
          sizes="100vw"
          variant="hero"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/90 via-[#111111]/70 to-[#111111]/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/60 via-transparent to-[#111111]/40" />
      </div>
      <div className="relative mx-auto max-w-7xl text-center">
        <span className="inline-block text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">
          LoveVerse Editorial
        </span>
        <h1 className="mt-6 text-4xl font-light leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
          Experience Gifts{' '}
          <span className="font-serif italic text-[#C9A96E]">For Couples</span>
        </h1>
        <p className="mt-6 text-xl font-light leading-relaxed text-white/80 sm:text-2xl lg:text-3xl">
          Some Gifts Are Opened.
          <br />
          <span className="text-[#C9A96E]">The Best Gifts Are Lived.</span>
        </p>
        <p className="mx-auto mt-6 max-w-7xl text-base leading-relaxed text-white/50">
          Curated Romantic Escapes, Luxury Adventures & Memories For A Lifetime
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="#best-gifts"
            className="rounded-full border border-[#C9A96E] bg-[#C9A96E] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#111111] transition-all hover:bg-white hover:border-white"
          >
            Explore Experiences
          </Link>
        </div>
      </div>
    </section>
  );
}