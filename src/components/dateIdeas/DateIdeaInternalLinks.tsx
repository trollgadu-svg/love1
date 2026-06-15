const internalLinks = [
  {
    title: "Proposal Ideas",
    description: "Find the perfect way to ask the big question.",
    href: "/proposal-ideas",
    icon: "💍",
  },
  {
    title: "Romantic Gifts",
    description: "Curated gifts for every occasion and budget.",
    href: "/gifts",
    icon: "🎁",
  },
  {
    title: "Love Quotes",
    description: "Express your feelings with heartfelt words.",
    href: "/quotes",
    icon: "💌",
  },
  {
    title: "Romantic Destinations",
    description: "Plan your dream getaway with our travel guides.",
    href: "/travel",
    icon: "✈️",
  },
  {
    title: "Honeymoon Destinations",
    description: "Discover the most romantic honeymoon spots.",
    href: "/travel/honeymoon-destinations",
    icon: "🌺",
  },
];

export default function DateIdeaInternalLinks() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20">
      <div className="text-center mb-10 sm:mb-14">
        <span className="inline-block text-[#ff2f7b] uppercase tracking-[0.35em] text-xs font-black">
          Explore More
        </span>

        <h2 className="mt-4 text-[#09122C] font-black leading-[1.05] tracking-tight text-[clamp(28px,4.5vw,48px)]">
          Plan Your Complete Love Story
        </h2>

        <p className="mt-4 text-[#5c4e3e] max-w-2xl mx-auto leading-7">
          From proposals to getaways, discover everything you need to create unforgettable romantic moments.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 max-w-6xl mx-auto">
        {internalLinks.map((link) => (
          <a
            key={link.title}
            href={link.href}
            className="group bg-[#fffdf9] border border-[#e7dfd3] rounded-2xl p-6 transition-all duration-300 hover:border-[#ff2f7b]/30 hover:shadow-lg hover:-translate-y-1"
          >
            <div className="text-2xl mb-3">{link.icon}</div>
            <h3 className="text-base font-bold text-[#09122C] mb-1">{link.title}</h3>
            <p className="text-sm text-[#5c4e3e] leading-5">{link.description}</p>
            <div className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#ff2f7b] opacity-0 group-hover:opacity-100 transition-opacity">
              Explore →
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}