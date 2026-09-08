'use client';

import Link from 'next/link';
import { SmartImage } from '@/components/ui/SmartImage';
import type { GalleryItem } from '@/data/experience-gifts/gallery';

interface Props {
  galleryItems: GalleryItem[];
}

export function AdventureSection({ galleryItems }: Props) {
  return (
    <section id="adventure-experiences" className="bg-white px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">03 — Adventure</span>
          <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
            Adventure Experiences{' '}
            <span className="font-serif italic text-[#C9A96E]">For Two</span>
          </h2>
          <p className="mx-auto mt-4 max-w-6xl text-[#111111]/60">
            For the couple who craves excitement — experiences that strengthen trust, spark adrenaline, and create stories for a lifetime.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          {galleryItems.map((item) => (
            <div key={item.title} className="group relative overflow-hidden rounded-[24px] bg-[#111111]">
              <div className="relative h-56 w-full sm:h-64">
                <SmartImage
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-lg font-light text-white">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {['Skydiving', 'Paragliding'].map((item) => (
            <div key={item} className="rounded-[24px] border border-[#111111]/10 bg-[#F8F5EF] p-6 transition hover:border-[#C9A96E]/50">
              <h3 className="text-lg font-light text-[#111111]">{item}</h3>
              <p className="mt-2 text-sm text-[#111111]/50">
                A high-energy experience that builds trust and creates a shared sense of accomplishment.
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm text-[#111111]/40 text-center">
          Find more adventure inspiration in our{' '}
          <Link href="/travel/best-proposal-destinations" className="text-[#C9A96E] hover:text-[#111111] transition">
            adventure destinations guide
          </Link>
          .
        </p>
      </div>
    </section>
  );
}