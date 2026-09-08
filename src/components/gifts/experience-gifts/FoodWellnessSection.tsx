'use client';

import { SmartImage } from '@/components/ui/SmartImage';
import type { GalleryItem } from '@/data/experience-gifts/gallery';

interface Props {
  galleryItems: GalleryItem[];
}

export function FoodWellnessSection({ galleryItems }: Props) {
  return (
    <section id="food-experiences" className="bg-white px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">05 — Food & Wellness</span>
          <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
            Food, Wine & Wellness{' '}
            <span className="font-serif italic text-[#C9A96E]">For Two</span>
          </h2>
          <p className="mx-auto mt-4 max-w-6xl text-[#111111]/60">
            Shared meals and wellness rituals are a classic way to celebrate connection and restore balance together.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {['Wine Tasting', 'Cooking Class', 'Private Chef', 'Food Tour', 'Chocolate Workshop', 'Couples Massage', 'Spa Retreat', 'Yoga Retreat', 'Meditation Weekend'].map((item) => (
            <div key={item} className="rounded-[24px] border border-[#111111]/10 bg-[#F8F5EF] p-6 transition hover:border-[#C9A96E]/50">
              <h3 className="text-base font-light text-[#111111]">{item}</h3>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {galleryItems.map((item) => (
            <div key={item.title} className="group relative overflow-hidden rounded-[24px] bg-[#111111]">
              <div className="relative h-56 w-full sm:h-64">
                <SmartImage
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(min-width: 1024px) 33vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-lg font-light text-white">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}