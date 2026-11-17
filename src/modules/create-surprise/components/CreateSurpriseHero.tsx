"use client";

import { useState } from "react";
import { surpriseEnquiryHref } from "@/lib/surprise-enquiry";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import SurpriseCapsule from "./SurpriseCapsule";
import type { CapsuleVariant } from "./SurpriseCapsule";
import { useAnalytics } from "@/modules/relationship/hooks/useAnalytics";

const CAPSULE_MODES: Array<{ id: CapsuleVariant; label: string }> = [
  { id: "birthday", label: "Celebrate" },
  { id: "anniversary", label: "Remember" },
  { id: "proposal", label: "Ask" },
];

function RevealWords({
  words,
  reduce,
  delayBase = 0.1,
}: {
  words: string[];
  reduce: boolean;
  delayBase?: number;
}) {
  return (
    <span className="inline">
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          className="inline-block whitespace-pre"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: "0.5em", filter: "blur(4px)" }}
          animate={{ opacity: 1, y: "0em", filter: "blur(0px)" }}
          transition={{ duration: 0.7, delay: delayBase + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          {word}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </span>
  );
}

export default function CreateSurpriseHero() {
  const [mode, setMode] = useState<CapsuleVariant>("birthday");
  const reduce = useReducedMotion() ?? false;
  const { track } = useAnalytics();

  return (
    <section className="relative overflow-hidden bg-[#0B0710] px-4 pb-24 pt-16 sm:px-6 sm:pb-32 sm:pt-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-[#C9A84C]/8 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#8B3A5A]/10 blur-[110px]" />
        <div className="absolute bottom-16 left-0 h-72 w-72 rounded-full bg-[#3B4D7A]/10 blur-[110px]" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <div className="text-center lg:text-left">
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#C9A84C]/25 bg-[#C9A84C]/5 px-4 py-1.5"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C9A84C]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C9A84C]">
              LoveVerse Surprise Studio
            </span>
          </motion.div>

          <h1 className="mt-7 font-playfair text-5xl font-extrabold leading-[1.05] tracking-tight text-[#F4EFE6] sm:text-6xl lg:text-7xl">
            <RevealWords reduce={reduce} delayBase={0.15} words={["Create", "a", "Personalized", "Surprise", "Website"]} />
          </h1>

          <motion.p
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="luxury-serif mx-auto mt-7 max-w-xl text-xl text-[#A0927E] lg:mx-0"
          >
            Create a beautiful digital surprise built around your story, your memories and the moment you want them to remember.
          </motion.p>

          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
          >
            <a
              href={surpriseEnquiryHref("other", "", "create-surprise-page")}
              onClick={() => track({ name: "create_surprise_cta_clicked", category: "conversion", label: "start_creating_hero" })}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C9A84C] to-[#A5792F] px-9 py-4 text-base font-semibold text-[#17120A] shadow-[0_12px_40px_rgba(201,168,76,0.25)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_50px_rgba(201,168,76,0.35)] sm:w-auto"
            >
              Request My Surprise
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#experiences"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-9 py-4 text-base font-semibold text-[#F4EFE6] transition-all hover:border-[#C9A84C]/40 hover:bg-white/[0.06] sm:w-auto"
            >
              Explore Experiences
            </a>
          </motion.div>

          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.35, duration: 0.8 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/35 lg:justify-start"
          >
            {["Private links", "Your photos & words", "Any phone opens it"].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-[#C9A84C]" />
                {t}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Visual: interactive capsule */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto flex w-full max-w-sm flex-col items-center justify-center"
        >
          <SurpriseCapsule variant={mode} />

          <div
            className="mt-8 inline-flex rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur-sm"
            role="group"
            aria-label="Preview capsule mode"
          >
            {CAPSULE_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setMode(m.id);
                  track({ name: "experience_selected", category: "engagement", label: m.id });
                }}
                aria-pressed={mode === m.id}
                className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
                  mode === m.id
                    ? "bg-gradient-to-r from-[#C9A84C] to-[#A5792F] text-[#17120A]"
                    : "text-white/55 hover:text-white"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
          <p className="mt-4 text-[11px] uppercase tracking-[0.25em] text-white/30">
            One capsule · three feelings
          </p>
        </motion.div>
      </div>
    </section>
  );
}