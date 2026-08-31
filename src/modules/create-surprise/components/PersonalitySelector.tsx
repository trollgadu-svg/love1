"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";
import { personalityTraits, getPersonality, getExperience } from "../data/experiences";
import { useAnalytics } from "@/modules/relationship/hooks/useAnalytics";
import { requestDemoOpen } from "../utils/demoBus";
import { INSTAGRAM_URL } from "../data/config";

export default function PersonalitySelector() {
  const [selected, setSelected] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const { track } = useAnalytics();
  const trait = selected ? getPersonality(selected) : null;
  const rec = trait ? getExperience(trait.recommendation) : null;

  return (
    <section
      id="personality"
      className="relative overflow-hidden bg-[#FBF5EC] px-4 py-20 sm:px-6 sm:py-28"
      aria-label="Find your surprise style"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#8B3A5A]">Find your fit</p>
          <h2 className="mt-4 font-playfair text-4xl font-bold tracking-tight text-[#3A1726] sm:text-5xl">
            Which one feels like you?
          </h2>
          <p className="luxury-serif mx-auto mt-5 max-w-xl text-lg text-[#5C4A43]">
            Six ways of loving, one of them is yours. Pick one and see which experience was built for it.
          </p>
        </div>

        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" role="radiogroup" aria-label="Personality types">
          {personalityTraits.map((p) => {
            const isSelected = selected === p.id;
            return (
              <button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => {
                  setSelected(p.id);
                  track({ name: "experience_selected", category: "engagement", label: `personality_${p.id}` });
                }}
                className={`group relative overflow-hidden rounded-2xl border p-6 text-left transition-all duration-300 ${
                  isSelected
                    ? "border-[#8B3A5A]/40 bg-white shadow-[0_20px_60px_rgba(93,35,51,0.12)]"
                    : "border-[#C9A84C]/20 bg-white/60 hover:border-[#C9A84C]/50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-bold text-white"
                    style={{ background: p.accent }}
                    aria-hidden="true"
                  >
                    {p.name.charAt(0)}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8B3A5A]">
                    {p.tagline}
                  </span>
                </div>
                <h3 className="mt-4 font-playfair text-xl font-bold text-[#3A1726]">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C4A43]">{p.description}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-10 min-h-[180px]">
          <AnimatePresence mode="wait">
            {trait && rec ? (
              <motion.div
                key={trait.id}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative overflow-hidden rounded-3xl border border-[#C9A84C]/30 bg-white p-8 shadow-[0_20px_70px_rgba(93,35,51,0.08)] sm:p-10"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-[80px]"
                  style={{ background: `${trait.accent}1a` }}
                />
                <div className="relative z-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="max-w-xl">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#8B3A5A]">
                      Your match — {trait.recommendation === "custom" ? "Custom" : `${rec.heading} · ${rec.theme}`}
                    </p>
                    <h3 className="mt-3 font-playfair text-2xl font-bold text-[#3A1726] sm:text-3xl">
                      {trait.recommendation === "custom" ? "A custom experience" : `The ${rec.heading} experience`}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C4A43]">{trait.why}</p>
                  </div>
                  <div className="flex shrink-0 flex-col gap-3">
                    {trait.recommendation !== "custom" ? (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            track({ name: "experience_selected", category: "conversion", label: `${trait.recommendation}_experience_it` });
                            requestDemoOpen(trait.recommendation as "birthday" | "anniversary" | "proposal");
                            document.getElementById("lab")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
                          }}
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#8B3A5A] px-6 py-3 text-sm font-semibold text-[#FFF9F5] transition-all hover:-translate-y-0.5 hover:bg-[#7A2F4D]"
                        >
                          Experience It
                        </button>
                        <Link
                          href={rec.route}
                          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#8B3A5A]/30 px-6 py-3 text-sm font-semibold text-[#8B3A5A] transition-colors hover:bg-[#8B3A5A]/5"
                        >
                          {rec.cta}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </>
                    ) : (
                      <a
                        href={INSTAGRAM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#8B3A5A] px-6 py-3 text-sm font-semibold text-[#FFF9F5] transition-all hover:-translate-y-0.5 hover:bg-[#7A2F4D]"
                      >
                        <Compass className="h-4 w-4" />
                        Start a Custom Build
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ) : (
              <p className="text-center text-sm text-[#8F8271]">
                Pick a personality above — or keep scrolling, the Live Lab is below.
              </p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}