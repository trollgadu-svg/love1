import Link from "next/link";
import {
  CakeSlice,
  CalendarHeart,
  Gem,
  Plane,
  Coffee,
  Flag,
  Heart,
  Sparkles,
} from "lucide-react";
import { useCases } from "../data/faqs";

const ICONS: Record<string, React.ReactNode> = {
  cake: <CakeSlice className="h-5 w-5" />,
  calendar: <CalendarHeart className="h-5 w-5" />,
  ring: <Gem className="h-5 w-5" />,
  plane: <Plane className="h-5 w-5" />,
  coffee: <Coffee className="h-5 w-5" />,
  flag: <Flag className="h-5 w-5" />,
  heart: <Heart className="h-5 w-5" />,
  sparkle: <Sparkles className="h-5 w-5" />,
};

export default function UseCases() {
  return (
    <section className="relative overflow-hidden bg-[#0B0710] px-4 py-20 sm:px-6 sm:py-28" aria-label="Surprise use cases">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#C9A84C]">Made for moments that matter</p>
          <h2 className="mt-4 font-playfair text-4xl font-bold tracking-tight text-[#F4EFE6] sm:text-5xl">
            Made for moments that matter.
          </h2>
          <p className="luxury-serif mx-auto mt-5 max-w-xl text-lg text-[#A0927E]">
            Some moments get a box. These get a link they&apos;ll open again.
          </p>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {useCases.map((item) => (
            <Link
              key={item.title}
              href={item.route ?? "#selector"}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A84C]/35 hover:bg-white/[0.05]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C9A84C]/25 bg-[#C9A84C]/10 text-[#C9A84C] transition-transform group-hover:scale-110">
                {ICONS[item.icon]}
              </div>
              <h3 className="mt-5 text-base font-bold text-[#F4EFE6]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A0927E]">{item.description}</p>
              <span className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[#C9A84C]/5 blur-2xl transition-opacity group-hover:opacity-100" aria-hidden="true" />
            </Link>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-white/35">
          + anything else you can imagine — if it doesn&apos;t fit, it becomes a custom build.
        </p>
      </div>
    </section>
  );
}