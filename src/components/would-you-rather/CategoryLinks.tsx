import Link from "next/link";

const categories = [
  { href: "/would-you-rather-couples", label: "All Categories", emoji: "🎯" },
  { href: "/would-you-rather-couples-romantic", label: "Romantic", emoji: "💕" },
  { href: "/would-you-rather-couples-funny", label: "Funny", emoji: "😂" },
  { href: "/would-you-rather-couples-deep", label: "Deep", emoji: "🧠" },
  { href: "/would-you-rather-couples-spicy", label: "Spicy", emoji: "🔥" },
  { href: "/would-you-rather-couples-long-distance", label: "Long Distance", emoji: "🌍" },
  { href: "/would-you-rather-couples-married", label: "Married", emoji: "💍" },
  { href: "/would-you-rather-new-couples", label: "New Couples", emoji: "✨" },
];

interface CategoryLinksProps {
  current?: string;
  title?: string;
}

export default function CategoryLinks({ current, title = "Explore Other Categories" }: CategoryLinksProps) {
  return (
    <div className="mb-16">
      <h2 className="text-2xl sm:text-3xl font-black text-white mb-6 text-center sm:text-left">{title}</h2>
      <div className="flex flex-wrap justify-center sm:justify-start gap-3">
        {categories.map((cat) => {
          const isActive = current && cat.href === current;
          return (
            <Link
              key={cat.href}
              href={cat.href}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-sm font-medium transition-all duration-300 ${
                isActive
                  ? "bg-gradient-to-r from-pink-600/20 to-amber-500/20 border-pink-500/30 text-white shadow-[0_0_20px_rgba(217,70,239,0.1)]"
                  : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:text-white hover:border-white/20"
              }`}
            >
              <span className="text-base">{cat.emoji}</span>
              {cat.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}