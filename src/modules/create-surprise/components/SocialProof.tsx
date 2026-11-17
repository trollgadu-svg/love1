"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Lock, ShieldCheck, Smartphone, Infinity as InfinityIcon, Heart, PenLine } from "lucide-react";

// Real, verifiable trust elements only — no invented reviews or figures.
const POINTS = [
  {
    icon: Lock,
    title: "Private by default",
    text: "Every surprise lives behind a personal link only you share. Nothing is listed publicly.",
  },
  {
    icon: ShieldCheck,
    title: "Your memories stay yours",
    text: "Your photos, letters and videos are used only to build your surprise — and hosted securely.",
  },
  {
    icon: Smartphone,
    title: "Opens on any phone",
    text: "Designed phone-first, so the moment lands exactly where they're looking when it arrives.",
  },
  {
    icon: InfinityIcon,
    title: "Confirm your hosting period",
    text: "The link stays theirs to reopen — birthdays, anniversaries and quiet revisits.",
  },
  {
    icon: PenLine,
    title: "Built with you",
    text: "Every surprise is assembled by hand from what you upload and write — not generated from a template on its own.",
  },
  {
    icon: Heart,
    title: "Made by people who care",
    text: "LoveVerse is built by a small team that reads every custom request and answers on Instagram.",
  },
];

export default function SocialProof() {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-[#0D0812] px-4 py-20 sm:px-6 sm:py-28" aria-label="Why people trust LoveVerse">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#C9A84C]">Why people trust LoveVerse</p>
          <h2 className="mt-4 font-playfair text-4xl font-bold tracking-tight text-[#F4EFE6] sm:text-5xl">
            No pressure. Just privacy, care and effort.
          </h2>
          <p className="luxury-serif mx-auto mt-5 max-w-xl text-lg text-[#A0927E]">
            We&apos;d rather earn your trust than claim it. These are the things that are simply true.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {POINTS.map((point, i) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={point.title}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30 }}
                whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <Icon className="h-6 w-6 text-[#C9A84C]" />
                <h3 className="mt-4 text-base font-bold text-[#F4EFE6]">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A0927E]">{point.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}