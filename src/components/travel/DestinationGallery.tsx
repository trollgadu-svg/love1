"use client";

import { SmartImage } from "@/components/ui/SmartImage";

interface Props {
  images?: string[];
}

export default function DestinationGallery({
  images = [],
}: Props) {
  if (!images.length) return null;

  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">

      {/* Glow */}

      <div className="absolute top-0 left-0 w-80 h-80 sm:w-100 sm:h-100 bg-pink-200/20 blur-[150px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-80 h-80 sm:w-100 sm:h-100 bg-rose-200/20 blur-[150px] rounded-full" />

      <div className="relative max-w-275 mx-auto px-4 sm:px-6 lg:px-10">

        {/* Header */}

        <div className="text-center">

          <span
            className="
            text-[#ff2f7b]
            uppercase
            tracking-[0.25em]
            text-xs
            font-black
          "
          >
            Destination Gallery
          </span>

          <h2
            className="
            mt-4
            text-[#09122C]
            font-black
            leading-[1.05]
            tracking-tight
            text-[clamp(28px,4.5vw,48px)]
          "
          >
            Moments Worth
            <span className="block">
              Falling In Love With
            </span>
          </h2>

        </div>

        {/* Luxury Editorial Grid */}

        <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">

          {/* Large Image (left) */}

          {images[0] && (
            <div className="col-span-1 lg:col-span-7 overflow-hidden rounded-4xl">
              <div className="relative w-full h-48 sm:h-56 md:h-80 lg:h-100 overflow-hidden">
                <SmartImage
                  src={images[0]}
                  alt="Gallery"
                  className="object-cover hover:scale-105 transition duration-1000"
                  aspectRatio="16/9"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </div>
            </div>
          )}

          {/* Side Stack (right) - fills height on large screens */}

          <div className="col-span-1 lg:col-span-5 flex flex-col gap-4 lg:h-100">

            {images[1] && (
              <div className="overflow-hidden rounded-4xl h-44 sm:h-52 md:h-72 lg:h-auto lg:flex-1 relative">
                <SmartImage
                  src={images[1]}
                  alt="Gallery"
                  className="w-full h-full object-cover hover:scale-105 transition duration-1000"
                  aspectRatio="4/3"
                  sizes="(max-width: 1024px) 50vw, 42vw"
                />
              </div>
            )}

            {images[2] && (
              <div className="overflow-hidden rounded-4xl h-44 sm:h-52 md:h-72 lg:h-auto lg:flex-1 relative">
                <SmartImage
                  src={images[2]}
                  alt="Gallery"
                  className="w-full h-full object-cover hover:scale-105 transition duration-1000"
                  aspectRatio="4/3"
                  sizes="(max-width: 1024px) 50vw, 42vw"
                />
              </div>
            )}

          </div>

        </div>

        {/* Bottom Images */}

        {images.length > 3 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 mt-4 sm:mt-5">

            {images.slice(3).map((image, index) => (
              <div
                key={index}
                className="
                overflow-hidden
                rounded-4xl
              "
              >
                <div className="relative w-full h-44 sm:h-52 md:h-64 overflow-hidden">
                  <SmartImage
                    src={image}
                    alt="Gallery"
                    className="
                      w-full
                      h-full
                      object-cover
                      hover:scale-105
                      transition
                      duration-1000
                    "
                    aspectRatio="4/3"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
              </div>
            ))}

          </div>
        )}

        {/* Luxury Quote */}

        <div className="mt-16 sm:mt-20 max-w-7xl mx-auto text-center">

          <p
            className="
            text-[#09122C]
            text-[clamp(18px,2.5vw,28px)]
            leading-[1.6]
            font-medium
            italic
          "
          >
            Every photograph captures a place,
            but the memories created here last
            far beyond the journey itself.
          </p>

        </div>

      </div>

    </section>
  );
}