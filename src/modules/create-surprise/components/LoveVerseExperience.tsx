"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Image as ImageIcon, PenLine, BookOpen, Music, Heart, History, Video, Mail, Sparkles,
} from "lucide-react";

const ITEMS = [
  { icon: ImageIcon, title: "Your Photos", text: "The moments you'd never put in a text — now they open slowly, one at a time." },
  { icon: PenLine, title: "Your Words", text: "A letter, a note, a sentence you meant to say. Yours, word for word." },
  { icon: BookOpen, title: "Your Story", text: "The way you met, the way you grew. Told the way only you can tell it." },
  { icon: Music, title: "Your Music", text: "Your song, placed exactly where it breaks them — softly, on their terms." },
  { icon: Heart, title: "Your Memories", text: "The small days that made the big ones. Kept safe, never shared." },
  { icon: History, title: "Your Timeline", text: "Every milestone on a line they can follow from the first hello." },
  { icon: Video, title: "Your Video", text: "Your face, your voice, saying what a letter can't." },
  { icon: Mail, title: "Your Secret Message", text: "Sealed until the right moment. Then it's theirs forever." },
  { icon: Sparkles, title: "Your Final Reveal", text: "The ending you've planned — and the reaction you'll replay." },
];

export default function LoveVerseExperience() {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-[#0D0812] px-4 py-20 sm:px-6 sm:py-28" aria-label="What every surprise contains">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-1/3 h-72 w-72 rounded-full bg-[#C9A84C]/6 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#C9A84C]">The LoveVerse standard</p>
          <h2 className="mt-4 font-playfair text-4xl font-bold tracking-tight text-[#F4EFE6] sm:text-5xl">
            The LoveVerse experience.
          </h2>
          <p className="luxury-serif mx-auto mt-5 max-w-xl text-lg text-[#A0927E]">
            Every surprise can hold all of this — and every piece arrives at the moment it matters.
          </p>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40 }}
                whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-colors hover:border-[#C9A84C]/30"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#C9A84C]/25 bg-[#C9A84C]/10 text-[#C9A84C] transition-transform group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-base font-bold text-[#F4EFE6]">{item.title}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#A0927E]">{item.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}