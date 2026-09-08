"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CakeSlice, CalendarHeart, Gem, Flame, Clock3, MoonStar, Sparkles } from "lucide-react";
import { experiences } from "../data/experiences";
import type { ExperienceData } from "../types";

const CARD_ARTWORK: Record<string, React.ReactNode> = {
  birthday: (
    <div className="pointer-events-none absolute right-0 top-0 h-full w-2/5" aria-hidden="true">
      <div className="absolute right-4 top-6 h-16 w-16 rounded-full bg-[#F6C15C]/25 blur-2xl" />
      <motion.div
        animate={{ y: [-8, 8, -8], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-10 top-12 rounded-2xl border border-[#F6C15C]/25 bg-white/[0.04] p-3"
      >
        <CakeSlice className="h-6 w-6 text-[#F6C15C]" />
      </motion.div>
      <motion.div
        animate={{ y: [8, -6, 8], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute bottom-16 right-6 rounded-2xl border border-[#E8796B]/25 bg-white/[0.04] p-3"
      >
        <Flame className="h-6 w-6 text-[#E8796B]" />
      </motion.div>
    </div>
  ),
  anniversary: (
    <div className="pointer-events-none absolute right-0 top-0 h-full w-2/5" aria-hidden="true">
      <div className="absolute right-4 top-10 h-16 w-16 rounded-full bg-[#C9A84C]/20 blur-2xl" />
      <motion.div
        animate={{ y: [-6, 6, -6] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-10 top-14 flex flex-col gap-2 rounded-2xl border border-[#C9A84C]/25 bg-white/[0.04] p-3"
      >
        <Clock3 className="h-6 w-6 text-[#C9A84C]" />
        <span className="h-px w-10 bg-[#C9A84C]/40" />
        <span className="h-px w-6 self-end bg-[#B76E79]/50" />
      </motion.div>
      <motion.div
        animate={{ y: [6, -6, 6] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        className="absolute bottom-14 right-8 rounded-2xl border border-[#B76E79]/25 bg-white/[0.04] p-3"
      >
        <CalendarHeart className="h-6 w-6 text-[#B76E79]" />
      </motion.div>
    </div>
  ),
  proposal: (
    <div className="pointer-events-none absolute right-0 top-0 h-full w-2/5" aria-hidden="true">
      <div className="absolute right-4 top-10 h-20 w-20 rounded-full bg-[#D8C49A]/12 blur-2xl" />
      <motion.div
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 3.5, repeat: Infinity }}
        className="absolute right-10 top-14 rounded-2xl border border-[#D8C49A]/25 bg-white/[0.03] p-3"
      >
        <MoonStar className="h-6 w-6 text-[#D8C49A]" />
      </motion.div>
      <motion.div
        animate={{ y: [-4, 4, -4], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        className="absolute bottom-14 right-7 rounded-2xl border border-[#5D2333]/60 bg-[#5D2333]/20 p-3"
      >
        <Gem className="h-6 w-6 text-[#D8C49A]" />
      </motion.div>
    </div>
  ),
};

function ExperienceCard({
  exp,
  index,
  reduce,
}: {
  exp: ExperienceData;
  index: number;
  reduce: boolean;
}) {
  const { colorScheme } = exp;

  return (
    <motion.article
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 60 }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden rounded-3xl border border-white/10 p-8 transition-transform duration-500 hover:-translate-y-2 sm:p-10"
      style={{
        background: `linear-gradient(165deg, ${colorScheme.surface} 0%, #0B0710 100%)`,
        boxShadow: "0 30px 80px rgba(0,0,0,0.45)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full blur-[70px]"
        style={{ background: `${colorScheme.primary}14` }}
      />
      {CARD_ARTWORK[exp.id]}

      <div className="relative z-10 flex h-full flex-col">
        <span className="text-[10px] font-bold uppercase tracking-[0.45em]" style={{ color: colorScheme.primary }}>
          {exp.theme}
        </span>
        <h3 className="mt-5 font-playfair text-3xl font-bold text-[#F4EFE6] sm:text-4xl">
          {exp.heading}
        </h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed" style={{ color: colorScheme.muted }}>
          {exp.subheading}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {exp.id === "birthday" && ["Countdown", "Photo reveal", "Message"].map((t) => <Tag key={t} t={t} color={colorScheme.primary} />)}
          {exp.id === "anniversary" && ["Timeline", "Photos", "Letter"].map((t) => <Tag key={t} t={t} color={colorScheme.primary} />)}
          {exp.id === "proposal" && ["Memory", "Letter", "The question"].map((t) => <Tag key={t} t={t} color={colorScheme.primary} />)}
        </div>

        <p className="luxury-serif mt-6 max-w-sm text-base leading-relaxed" style={{ color: colorScheme.muted }}>
          {exp.description}
        </p>

        <Link
          href={exp.route}
          className="group mt-8 inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-[#0B0710] transition-all hover:gap-3"
          style={{ background: `linear-gradient(120deg, ${colorScheme.primary}, ${colorScheme.secondary})` }}
        >
          {exp.cta}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </motion.article>
  );
}

function Tag({ t, color }: { t: string; color: string }) {
  return (
    <span
      className="rounded-full border px-3 py-1 text-[11px] font-medium"
      style={{ borderColor: `${color}33`, color }}
    >
      {t}
    </span>
  );
}

export default function ExperienceCards() {
  const reduce = useReducedMotion() ?? false;
  return (
    <section id="experiences" className="relative overflow-hidden bg-[#0B0710] px-4 py-20 sm:px-6 sm:py-28" aria-label="Three surprise experiences">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#C9A84C]">Choose the moment</p>
          <h2 className="mt-4 font-playfair text-4xl font-bold tracking-tight text-[#F4EFE6] sm:text-5xl">
            Three ways to make a moment unforgettable.
          </h2>
          <p className="luxury-serif mx-auto mt-5 max-w-xl text-lg text-[#A0927E]">
            Each experience is its own world with its own light, pacing and ending. Choose the one that matches what you want them to feel.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.id} exp={exp} index={i} reduce={reduce} />
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center gap-3 text-xs text-white/40">
          <Sparkles className="h-3.5 w-3.5 text-[#C9A84C]" />
          <p>Not sure? Use the selector below to feel your way in — then open the Live Lab.</p>
        </div>
      </div>
    </section>
  );
}