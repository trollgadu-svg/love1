'use client';

import { SmartImage } from '@/components/ui/SmartImage';
import type { GalleryItem } from '@/data/experience-gifts/gallery';

interface Props {
  galleryItems: GalleryItem[];
}

export function DestinationGallery({ galleryItems }: Props) {
  return (
    <section id="luxury-gallery" className="bg-[#111111] px-4 sm:px-6 lg:px-8 py-16 lg:py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">Destinations</span>
          <h2 className="mt-4 text-3xl font-light sm:text-4xl lg:text-5xl">
            Luxury Destinations{' '}
            <span className="font-serif italic text-[#C9A96E]">Gallery</span>
          </h2>
          <p className="mx-auto mt-4 max-w-7xl text-white/50">
            Four extraordinary places designed for romance, wonder, and timeless memories.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {galleryItems.map((item) => (
            <div key={item.title} className="group relative overflow-hidden rounded-[24px] bg-[#111111]">
              <div className="relative h-64 w-full sm:h-80">
                <SmartImage
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-[#111111]/20" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-light text-white">{item.title}</h3>
                <span className="mt-2 inline-block text-xs uppercase tracking-widest text-[#C9A96E] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  Explore →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}