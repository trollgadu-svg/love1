"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { proposalTypes } from "../constants";
import type { ProposalType } from "../types";

export default function ProposalTypeSelector() {
  const [activeId, setActiveId] = useState(proposalTypes[0].id);
  const active: ProposalType = proposalTypes.find((t) => t.id === activeId) ?? proposalTypes[0];

  return (
    <section className="relative overflow-hidden px-4 py-24 sm:px-6" aria-label="Which proposal are you">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#c9a84c]">Find your angle</p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#f4efe6] sm:text-5xl">
            Which proposal are you?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#a0927e]">
            The tone is up to you. Pick the way you love, and we&apos;ll point you to the experience that fits.
          </p>
        </div>

        {/* tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {proposalTypes.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveId(t.id)}
              aria-pressed={activeId === t.id}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all ${
                activeId === t.id
                  ? "border-[#c9a84c]/60 bg-[#c9a84c]/15 text-[#e6cc8a]"
                  : "border-white/10 bg-white/[0.02] text-[#a0927e] hover:border-white/25"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>

        {/* preview panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-12 grid max-w-4xl gap-8 lg:grid-cols-2"
          >
            {/* live preview */}
            <div
              className="relative overflow-hidden rounded-[1.75rem] border p-8"
              style={{ background: "linear-gradient(150deg,#0e0a14,#171016)", borderColor: "rgba(255,255,255,0.1)" }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full blur-[60px]"
                style={{ background: `${active.accent}30` }}
              />
              <p className="text-[11px] uppercase tracking-[0.28em]" style={{ color: active.accent }}>
                {active.name}
              </p>
              <ul className="mt-6 space-y-3">
                {active.preview.map((line, i) => (
                  <motion.li
                    key={line}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.12 }}
                    className="flex items-center gap-3 border-b border-white/8 pb-3 text-[#d5c9b4]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: active.accent }} />
                    {line}
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* copy */}
            <div className="flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-[#f4efe6]">{active.tagline}</h3>
              <p className="mt-4 leading-relaxed text-[#a0927e]">{active.description}</p>
              <div className="mt-6 rounded-2xl border border-[#c9a84c]/25 bg-[#c9a84c]/5 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-[#8f8271]">Recommended for you</p>
                <p className="mt-2 text-lg font-semibold text-[#e6cc8a]">{active.recommended}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
