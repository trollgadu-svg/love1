"use client";

import Image from "next/image";

interface GalleryImage {
  src: string;
  alt: string;
}

interface EditorialGalleryProps {
  images: GalleryImage[];
}

export default function EditorialGallery({ images }: EditorialGalleryProps) {
  if (images.length < 3) return null;

  return (
    <section className="bg-[#FFFDF9] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        {/* HEADER */}
        <div className="mb-10 sm:mb-14">
          <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
            Gallery
          </span>
          <h2
            className="text-[#171717] text-[32px] sm:text-[42px] lg:text-[52px] leading-[0.95] tracking-[-0.03em] font-black mt-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Moments captured
          </h2>
        </div>

        {/* GRID: 1.5fr 1fr */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-3 sm:gap-4">
          {/* LARGE LANDSCAPE */}
          <div className="relative h-[320px] sm:h-[400px] lg:h-[500px] overflow-hidden">
            <Image
              src={images[0].src}
              alt={images[0].alt}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover hover:scale-105 transition-transform duration-1000"
            />
          </div>

          {/* SMALL PORTRAITS */}
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4">
            {images.slice(1, 3).map((img, index) => (
              <div key={index} className="relative h-[150px] sm:h-[190px] lg:h-[240px] overflow-hidden">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 20vw"
                  className="object-cover hover:scale-105 transition-transform duration-1000"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}