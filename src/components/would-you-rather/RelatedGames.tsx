import Link from "next/link";
import { Heart, Sparkles, Brain, Flame, MapPin, Stars, PartyPopper } from "lucide-react";

const relatedTools = [
  { href: "/love-games/love-calculator", label: "Love Calculator", emoji: "❤️", desc: "Calculate your love compatibility" },
  { href: "/love-tools/soulmate-calculator", label: "Soulmate Calculator", emoji: "💎", desc: "Find your soulmate match" },
  { href: "/love-tools/love-language-quiz", label: "Love Language Test", emoji: "🗣️", desc: "Discover your love language" },
  { href: "/love-tools/relationship-compatibility-test", label: "Compatibility Test", emoji: "🔮", desc: "Test your relationship" },
  { href: "/love-tools/green-flag-test", label: "Green Flag Test", emoji: "🚩", desc: "Spot healthy relationship signs" },
  { href: "/love-tools/red-flag-test", label: "Red Flag Test", emoji: "🚩", desc: "Identify warning signs" },
  { href: "/love-tools/toxic-relationship-test", label: "Toxic Test", emoji: "⚠️", desc: "Assess relationship health" },
  { href: "/love-tools/zodiac-compatibility-calculator", label: "Zodiac Compatibility", emoji: "⭐", desc: "Astrological match" },
  { href: "/love-tools/love-bombing-test", label: "Love Bombing Test", emoji: "💣", desc: "Spot love bombing" },
  { href: "/attachment-style-test", label: "Attachment Style Test", emoji: "🔗", desc: "Understand your attachment" },
];

export default function RelatedGames() {
  return (
    <section id="related">
      <h2 className="text-3xl sm:text-4xl font-black text-white mb-3 text-center sm:text-left">More Love Games & Relationship Tools</h2>
      <p className="text-white/60 mb-8 max-w-2xl leading-relaxed text-center sm:text-left">
        Explore our complete collection of love calculators, quizzes, and tests designed to strengthen your relationship.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {relatedTools.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className="group p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:bg-white/[0.06] hover:border-white/[0.15] transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">{tool.emoji}</span>
              <h3 className="text-white font-semibold group-hover:text-[#D4AF37] transition-colors">{tool.label}</h3>
            </div>
            <p className="text-white/40 text-sm">{tool.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}