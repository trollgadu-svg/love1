'use client';

import Link from 'next/link';
import { SmartImage } from '@/components/ui/SmartImage';
import type { GalleryItem } from '@/data/experience-gifts/gallery';

interface Props {
  galleryItems: GalleryItem[];
}

export function LuxurySection({ galleryItems }: Props) {
  const textCards = [
    { title: 'Private Villa', description: 'A secluded retreat with premium amenities, curated dining, and total privacy.' },
    { title: 'Luxury Resort', description: 'A five-star escape with spa treatments, fine dining, and elegant surroundings.' },
    { title: 'Fine Dining Experience', description: 'A chef-led tasting meal with wine pairings and memorable service.' },
  ];

  return (
    <section id="luxury-experiences" className="bg-[#111111] px-4 sm:px-6 lg:px-8 py-16 lg:py-24 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">02 — Luxury</span>
          <h2 className="mt-4 text-3xl font-light sm:text-4xl lg:text-5xl">
            Luxury Experiences That Feel{' '}
            <span className="font-serif italic text-[#C9A96E]">Extraordinary</span>
          </h2>
          <p className="mx-auto mt-4 max-w-6xl text-white/50">
            Luxury is not just about price. It is about thoughtful detail, seamless service, and elevated moments that make a couple feel cherished.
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

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {textCards.map((item) => (
            <div key={item.title} className="rounded-[24px] border border-white/10 bg-white/5 p-6 transition hover:bg-white/10">
              <h3 className="text-lg font-light text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-white/50">{item.description}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm text-white/40 text-center">
          Explore more luxury inspiration on our{' '}
          <Link href="/gifts/luxury-romantic-gifts" className="text-[#C9A96E] hover:text-white transition">
            Luxury Romantic Gifts
          </Link>{' '}
          guide.
        </p>
      </div>
    </section>
  );
}