"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Play, ArrowRight, CakeSlice, CalendarHeart, Gem, Compass } from "lucide-react";
import { requestDemoOpen } from "../utils/demoBus";
import { useAnalytics } from "@/modules/relationship/hooks/useAnalytics";
import { INSTAGRAM_URL } from "../data/config";

type SelectorId = "birthday" | "anniversary" | "proposal" | "custom";

const OPTIONS: Array<{ id: SelectorId; label: string; icon: React.ReactNode }> = [
  { id: "birthday", label: "Birthday", icon: <CakeSlice className="h-5 w-5" /> },
  { id: "anniversary", label: "Anniversary", icon: <CalendarHeart className="h-5 w-5" /> },
  { id: "proposal", label: "Proposal", icon: <Gem className="h-5 w-5" /> },
  { id: "custom", label: "Custom", icon: <Compass className="h-5 w-5" /> },
];

const CONTENT: Record<
  SelectorId,
  {
    heading: string;
    description: string;
    accent: string;
    cta: { label: string; href: string };
    chips: string[];
    previewBg: string;
    previewInner: React.ReactNode;
  }
> = {
  birthday: {
    heading: "A birthday they'll replay more than once.",
    description:
      "A countdown that starts the moment they open the link, their photos revealing one by one, a message from you — and a finale that feels like a room full of people cheering for them.",
    accent: "#E8796B",
    cta: { label: "Create This Surprise", href: "/birthday-surprise" },
    chips: ["Countdown", "Photo reveal", "Memory cards", "Celebration finale"],
    previewBg: "linear-gradient(150deg,#221110,#1C1213)",
    previewInner: (
      <>
        <div className="absolute right-6 top-6 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-[#F6C15C]/30 bg-[#F6C15C]/10">
          <span className="font-playfair text-2xl font-bold leading-none text-[#F6C15C]">02</span>
          <span className="text-[9px] uppercase tracking-[0.2em] text-[#F6C15C]/70">days</span>
        </div>
        <div className="absolute bottom-8 left-8 right-8">
          <div className="flex gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-14 flex-1 rounded-lg border border-white/10 bg-white/[0.04]" style={{ transform: `rotate(${(i - 1) * 4}deg)` }} />
            ))}
          </div>
          <p className="mt-4 text-sm text-[#D8B9A4]">For the person who makes ordinary days brighter.</p>
        </div>
      </>
    ),
  },
  anniversary: {
    heading: "Their whole story with you, in one link.",
    description:
      "A cinematic timeline from the first hello to right now — your photos along the way, a letter they'll read slowly, and a final line that makes everything else land.",
    accent: "#C9A84C",
    cta: { label: "Create This Surprise", href: "/anniversary-surprise" },
    chips: ["Memory timeline", "Photo gallery", "Love letter", "Your song"],
    previewBg: "linear-gradient(150deg,#1A1510,#171210)",
    previewInner: (
      <>
        <div className="absolute left-6 top-6 h-px w-24 bg-gradient-to-r from-[#C9A84C]/70 to-transparent" />
        <p className="absolute right-6 top-6 font-playfair text-sm italic text-[#C9A84C]">Still choosing you.</p>
        <div className="absolute bottom-8 left-8 right-8 space-y-2.5">
          {[
            { y: "2019", c: "#C9A84C" },
            { y: "2021", c: "#B76E79" },
            { y: "2025", c: "#C9A84C" },
          ].map((m) => (
            <div key={m.y} className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full border" style={{ borderColor: m.c }}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: m.c }} />
              </span>
              <span className="text-xs font-medium text-[#F7F1E6]">{m.y}</span>
              <span className="h-px flex-1 bg-white/10" />
            </div>
          ))}
        </div>
      </>
    ),
  },
  proposal: {
    heading: "A question they'll remember the way they'll say yes.",
    description:
      "Quiet memories. A sealed letter. Then the room falls still and one question arrives — followed by the celebration you've both imagined.",
    accent: "#D8C49A",
    cta: { label: "Create This Surprise", href: "/proposal-surprise" },
    chips: ["Memory", "Sealed letter", "The pause", "The question"],
    previewBg: "linear-gradient(150deg,#0D0812,#0B0710)",
    previewInner: (
      <>
        <span className="absolute left-6 top-6 text-[10px] uppercase tracking-[0.3em] text-[#A0927E]">One question</span>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#D8C49A] shadow-[0_0_40px_rgba(216,196,154,0.25)]">
            <Gem className="h-7 w-7 text-[#D8C49A]" />
          </div>
        </div>
        <p className="absolute inset-x-6 bottom-8 text-center font-playfair text-lg text-[#F4EFE6]">Will you marry me?</p>
      </>
    ),
  },
  custom: {
    heading: "Something no template has a name for.",
    description:
      "Long distance, a first date, an apology, a just-because. Tell us who you're surprising and what you're imagining — we'll build the moment with you.",
    accent: "#8B3A5A",
    cta: { label: "Chat With LoveVerse", href: INSTAGRAM_URL },
    chips: ["Long distance", "Just because", "Apology", "Fully bespoke"],
    previewBg: "linear-gradient(150deg,#1A0F15,#120B10)",
    previewInner: (
      <>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#C9A84C]/30 bg-[#C9A84C]/10">
            <Compass className="h-6 w-6 text-[#C9A84C]" />
          </div>
          <p className="mt-4 max-w-[190px] font-playfair text-base text-[#F4EFE6]">Made entirely around your story.</p>
        </div>
      </>
    ),
  },
};

export default function ExperienceSelector() {
  const [selected, setSelected] = useState<SelectorId>("birthday");
  const reduce = useReducedMotion();
  const { track } = useAnalytics();
  const content = CONTENT[selected];

  return (
    <section id="selector" className="relative overflow-hidden bg-[#0D0812] px-4 py-20 sm:px-6 sm:py-28" aria-label="Interactive surprise selector">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-64 w-[560px] -translate-x-1/2 rounded-full bg-[#8B3A5A]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#C9A84C]">Not ready to pick? Explore first.</p>
          <h2 className="mt-4 font-playfair text-4xl font-bold tracking-tight text-[#F4EFE6] sm:text-5xl">
            Start with the moment.
          </h2>
          <p className="luxury-serif mx-auto mt-5 max-w-xl text-lg text-[#A0927E]">
            Choose what you&apos;re imagining and watch the preview change. Nothing happens until you&apos;re ready.
          </p>
        </div>

        <div className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-2" role="tablist" aria-label="Surprise type">
          {OPTIONS.map((opt) => {
            const isActive = selected === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelected(opt.id);
                  track({ name: "experience_selected", category: "engagement", label: opt.id });
                }}
                className={`flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all ${
                  isActive
                    ? "border-transparent text-[#17120A]"
                    : "border-white/10 bg-white/[0.03] text-white/60 hover:text-white"
                }`}
                style={isActive ? { background: `linear-gradient(120deg, ${content.accent}, ${content.accent}CC)` } : undefined}
              >
                {opt.icon}
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <h3 className="font-playfair text-3xl font-bold leading-tight text-[#F4EFE6] sm:text-4xl">
                {content.heading}
              </h3>
              <p className="luxury-serif mt-5 max-w-lg text-lg text-[#A0927E]">
                {content.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {content.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border px-3 py-1 text-[11px] font-medium"
                    style={{ borderColor: `${content.accent}40`, color: content.accent }}
                  >
                    {chip}
                  </span>
                ))}
              </div>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    if (selected === "custom") return;
                    track({ name: "experience_selected", category: "conversion", label: `${selected}_experience_it` });
                    requestDemoOpen(selected);
                    document.getElementById("lab")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
                  }}
                  disabled={selected === "custom"}
                  className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-[#17120A] transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40"
                  style={{ background: `linear-gradient(120deg, ${content.accent}, ${content.accent}CC)` }}
                >
                  <Play className="h-4 w-4" />
                  {selected === "custom" ? "Custom builds are bespoke" : "Experience It"}
                </button>
                <Link
                  href={content.cta.href}
                  {...(content.cta.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  onClick={() => track({ name: "create_surprise_cta_clicked", category: "conversion", label: `${selected}_create` })}
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-[#F4EFE6] transition-all hover:border-white/35"
                >
                  {content.cta.label}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="relative mx-auto h-72 w-full max-w-md sm:h-80">
            <AnimatePresence mode="wait">
              <motion.div
                key={`preview-${selected}`}
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative h-full w-full overflow-hidden rounded-2xl border"
                style={{ background: content.previewBg, borderColor: `${content.accent}30` }}
              >
                {content.previewInner}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}