const storyCategories = [
  {
    name: "Relationship Stories",
    href: "/love-stories/real-love-stories",
    description: "Authentic relationships and genuine moments",
  },
  {
    name: "College Love Stories",
    href: "/love-stories/college-love-stories",
    description: "Campus romance and university connections",
  },
  {
    name: "Proposal Stories",
    href: "/love-stories/proposal-stories",
    description: "Engagement moments and forever commitments",
  },
  {
    name: "Soulmate Stories",
    href: "/love-stories/soulmate-stories",
    description: "Destined connections and perfect matches",
  },
  {
    name: "Long Distance Stories",
    href: "/love-stories/long-distance-love-stories",
    description: "Love across miles and through distance",
  },
  {
    name: "Heartbreak Stories",
    href: "/love-stories/heartbreak-stories",
    description: "Resilience through emotional journeys",
  },
];

interface StoryCategoriesGridProps {
  currentCategory?: string;
}

export default function StoryCategoriesGrid({
  currentCategory,
}: StoryCategoriesGridProps) {
  const filtered = currentCategory
    ? storyCategories.filter((cat) => !cat.name.includes(currentCategory))
    : storyCategories;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
      <h2 className="text-3xl sm:text-4xl font-black text-[#09122C] mb-4">
        Explore Other Love Stories
      </h2>

      <p className="text-lg text-gray-600 mb-12 max-w-3xl">
        Discover more romantic narratives, relationship journeys, and emotional
        love stories from every corner of the world.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((category) => (
          <a
            key={category.name}
            href={category.href}
            className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all border border-gray-100"
          >
            <h3 className="text-xl sm:text-2xl font-black text-[#09122C] group-hover:text-pink-500 transition mb-2">
              {category.name}
            </h3>

            <p className="text-gray-600 group-hover:text-gray-700 transition">
              {category.description}
            </p>

            <div className="mt-6 text-pink-500 font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
              Explore <span>→</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
