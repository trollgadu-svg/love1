const destinations = [
  {
    name: "Goa",
    country: "India",
    editorial: "Sun-kissed beaches, Portuguese heritage, and vibrant sunsets make Goa India's ultimate romantic escape.",
    href: "/travel/romantic-destinations/goa-romance-guide",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780947431/rumman-amin-6iSZzFMKQbs-unsplash_mxhebc.jpg",
    gradient: "from-amber-900/60 to-black/60",
  },
  {
    name: "Kashmir",
    country: "India",
    editorial: "Snow-capped peaks, serene Dal Lake shikaras, and enchanting Mughal gardens create paradise for couples.",
    href: "/travel/romantic-destinations/kashmir-romance-guide",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780984410/naweedey-XHG0uFAlEGM-unsplash_gc4dnt.jpg",
    gradient: "from-blue-900/60 to-black/60",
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
    name: "Paris",
    country: "France",
    editorial: "The City of Light weaves romance through every arrondissement—from the Eiffel's glow to hidden bistros.",
    href: "/travel/romantic-destinations/paris-romance-guide",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780945282/chris-karidis-nnzkZNYWHaU-unsplash_d1lduv.jpg",
    gradient: "from-violet-900/60 to-black/60",
  },
  {
    name: "Bali",
    country: "Indonesia",
    editorial: "Tropical serenity meets spiritual luxury in Bali's rice terraces, cliff temples, and oceanfront villas.",
    href: "/travel/romantic-destinations/bali-romance-guide",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780947422/david-edelstein-N4DbvTUDikw-unsplash_vvfckj.jpg",
    gradient: "from-emerald-900/60 to-black/60",
  },
  {
    name: "Santorini",
    country: "Greece",
    editorial: "Whitewashed dreams against the Aegean blue—Santorini's sunsets are the world's most romantic tableau.",
    href: "/travel/romantic-destinations/santorini-romance-guide",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781076409/pexels-diego-f-parra-33199-15532995_viqiq8.jpg",
    gradient: "from-orange-900/60 to-black/60",
  },
];

export default function DateIdeaTravel() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-24">
      <div className="text-center mb-10 sm:mb-14">
        <span className="inline-block text-[#ff2f7b] uppercase tracking-[0.35em] text-xs font-black">
          LoveVerse Travel
        </span>

        <h2 className="mt-4 text-[#09122C] font-black leading-[1.05] tracking-tight text-[clamp(28px,4.5vw,48px)]">
          Romantic Destinations
        </h2>

        <p className="mt-4 text-[#5c4e3e] max-w-2xl mx-auto leading-7">
          Elevate your date experience with an unforgettable getaway. Explore handpicked destinations from India and around the world.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {destinations.map((dest) => (
          <a
            key={dest.name}
            href={dest.href}
            className="group relative overflow-hidden rounded-3xl h-[400px] sm:h-[440px] block"
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${dest.image})` }}
            />

            {/* Gradient Overlay */}
            <div className={`absolute inset-0 bg-gradient-to-t ${dest.gradient} transition-opacity duration-300`} />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <p className="text-white/60 text-xs uppercase tracking-[0.3em] mb-2">
                {dest.country}
              </p>
              <h3 className="text-white text-2xl sm:text-3xl font-bold mb-2">
                {dest.name}
              </h3>
              <p className="text-white/80 text-sm leading-6 mb-4 max-w-xs">
                {dest.editorial}
              </p>
              <span className="inline-flex items-center gap-2 text-white font-semibold text-sm uppercase tracking-[0.2em] group-hover:gap-3 transition-all">
                Explore Guide
                <span aria-hidden="true">→</span>
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}