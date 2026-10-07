"use client";

import { useRef, useState } from "react";

const destinations = [
  {
    name: "Goa",
    country: "India",
    editorial: "Sun-kissed beaches, Portuguese heritage, and vibrant sunsets make Goa India's ultimate romantic escape.",
    href: "/travel/romantic-destinations/andaman-islands-for-couples",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780947431/rumman-amin-6iSZzFMKQbs-unsplash_mxhebc.jpg",
    gradient: "from-amber-900/60 to-black/60",
  },
  {
    name: "Udaipur",
    country: "India",
    editorial: "The City of Lakes offers royal palaces, intimate boat rides, and timeless romance in every sunset.",
    href: "/travel/romantic-destinations/udaipur-romance-guide",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941368/pranav-panchal-IEArgDckRuQ-unsplash_e8w4uv.jpg",
    gradient: "from-rose-900/60 to-black/60",
  },
  {
    name: "Mumbai",
    country: "India",
    editorial: "The city of dreams offers stunning sea-facing drives, rooftop dining, and vibrant nightlife for an unforgettable romantic escape.",
    href: "/travel/romantic-destinations/udaipur-romance-guide",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780945282/chris-karidis-nnzkZNYWHaU-unsplash_d1lduv.jpg",
    gradient: "from-purple-900/60 to-black/60",
  },
  {
    name: "Bangalore",
    country: "India",
    editorial: "Garden city charm meets modern romance with lush parks, craft breweries, and scenic weekend getaways.",
    href: "/travel/romantic-destinations/amalfi-coast-for-couples",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780947422/david-edelstein-N4DbvTUDikw-unsplash_vvfckj.jpg",
    gradient: "from-green-900/60 to-black/60",
  },
  {
    name: "Santorini",
    country: "Greece",
    editorial: "Whitewashed dreams against the Aegean blue—Santorini's sunsets are the world's most romantic tableau.",
    href: "/travel/romantic-destinations/santorini-romance-guide",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781076409/pexels-diego-f-parra-33199-15532995_viqiq8.jpg",
    gradient: "from-orange-900/60 to-black/60",
  },
  {
    name: "Maldives",
    country: "Maldives",
    editorial: "Crystal-clear waters, overwater villas, and private island dining create the ultimate luxury romantic escape.",
    href: "/travel/honeymoon-destinations/maldives-honeymoon-guide",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780947431/rumman-amin-6iSZzFMKQbs-unsplash_mxhebc.jpg",
    gradient: "from-cyan-900/60 to-black/60",
  },
];

export default function DateIdeaTravel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const scrollLeft = scrollRef.current.scrollLeft;
    const cardWidth = scrollRef.current.offsetWidth;
    const idx = Math.round(scrollLeft / cardWidth);
    if (idx !== activeIndex) setActiveIndex(Math.min(idx, destinations.length - 1));
  };

  const scrollTo = (index: number) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTo({
      left: index * scrollRef.current.offsetWidth,
      behavior: "smooth",
    });
    setActiveIndex(index);
  };

  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-amber-500/[0.02] rounded-full blur-[150px]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
              LoveVerse Travel
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
            <span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">
              Romantic Destinations
            </span>
          </h2>

          <p className="mt-3 md:mt-4 text-xs md:text-base leading-6 md:leading-7 text-white/40 max-w-2xl mx-auto">
            Elevate your date experience with an unforgettable getaway. Explore handpicked destinations from India and around the world.
          </p>
        </div>

        {/* Mobile: App-style swipeable carousel */}
        <div className="md:hidden -mx-4">
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="overflow-x-auto scrollbar-hide snap-x snap-mandatory"
          >
            <div className="flex">
              {destinations.map((dest, idx) => (
                <a
                  key={dest.name}
                  href={dest.href}
                  className="group flex-shrink-0 w-screen snap-start relative h-[460px] overflow-hidden"
                >
                  {/* Full screen image */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-all duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${dest.image})` }}
                  />

                  {/* Gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-t ${dest.gradient}`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 pb-10">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 backdrop-blur-xl px-3 py-1 mb-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                      <span className="text-[8px] uppercase tracking-[0.3em] text-white/70">
                        {dest.country}
                      </span>
                    </div>
                    <h3 className="text-white text-2xl font-black tracking-tight mb-2">
                      {dest.name}
                    </h3>
                    <p className="text-white/60 text-sm leading-6 max-w-sm line-clamp-2">
                      {dest.editorial}
                    </p>
                    <span className="inline-flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-[0.2em] mt-4 group-hover:gap-3 transition-all">
                      Explore Guide <span className="text-lg">→</span>
                    </span>
                  </div>

                  {/* Destination number */}
                  <div className="absolute top-6 right-6 text-6xl font-black text-white/5 select-none">
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Pagination dots */}
          <div className="flex items-center justify-center gap-2 mt-5">
            {destinations.map((_, idx) => (
              <button
                key={idx}
                onClick={() => scrollTo(idx)}
                className={`rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? "w-8 h-2 bg-gradient-to-r from-amber-400 to-rose-400"
                    : "w-2 h-2 bg-white/20 hover:bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop: Grid */}
        <div className="hidden md:grid gap-5 md:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {destinations.map((dest) => (
            <a
              key={dest.name}
              href={dest.href}
              className="group relative overflow-hidden rounded-2xl md:rounded-3xl h-[380px] sm:h-[420px] block"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-all duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${dest.image})` }}
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${dest.gradient} transition-opacity duration-300`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <p className="text-white/40 text-[9px] md:text-xs uppercase tracking-[0.3em] mb-2">
                  {dest.country}
                </p>
                <h3 className="text-white text-xl sm:text-2xl md:text-3xl font-bold mb-2">
                  {dest.name}
                </h3>
                <p className="text-white/60 text-xs md:text-sm leading-6 mb-4 max-w-xs line-clamp-2">
                  {dest.editorial}
                </p>
                <span className="inline-flex items-center gap-2 text-amber-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.2em] group-hover:gap-3 transition-all">
                  Explore Guide <span className="text-lg">→</span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}