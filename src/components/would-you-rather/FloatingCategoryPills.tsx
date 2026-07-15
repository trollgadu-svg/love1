"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const pills = [
  { href: "/would-you-rather-couples-romantic", emoji: "💕", label: "Romantic" },
  { href: "/would-you-rather-couples-funny", emoji: "😂", label: "Funny" },
  { href: "/would-you-rather-couples-deep", emoji: "🧠", label: "Deep" },
  { href: "/would-you-rather-couples-spicy", emoji: "🔥", label: "Spicy" },
  { href: "/would-you-rather-couples-long-distance", emoji: "🌍", label: "Long Distance" },
  { href: "/would-you-rather-couples-married", emoji: "💍", label: "Married" },
  { href: "/would-you-rather-new-couples", emoji: "✨", label: "New Couples" },
];

export default function FloatingCategoryPills() {
  const pathname = usePathname();

  return (
    <div className="sticky top-0 z-50 backdrop-blur-2xl bg-[#0F172A]/90 border-b border-white/5">
      <div className="max-w-6xl mx-auto px-4 py-3 overflow-x-auto">
        <div className="flex items-center justify-start sm:justify-center gap-2 min-w-max">
          <span className="text-white/40 text-xs font-semibold uppercase tracking-wider mr-1">Jump to:</span>
          {pills.map((pill) => {
            const isActive = pathname === pill.href;
            return (
              <Link
                key={pill.href}
                href={pill.href}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-pink-600/30 to-amber-500/30 border border-pink-500/30 text-white"
                    : "bg-white/[0.06] border border-white/5 text-white/60 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span>{pill.emoji}</span>
                {pill.label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}