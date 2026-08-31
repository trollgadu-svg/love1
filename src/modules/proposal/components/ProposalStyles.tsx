"use client";

import { motion } from "framer-motion";
import { proposalStyles } from "../constants";
import type { ProposalStyle } from "../types";

export default function ProposalStyles() {
  return (
    <section className="relative overflow-hidden px-4 py-24 sm:px-6" aria-label="Proposal styles">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#c9a84c]">The looks</p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#f4efe6] sm:text-5xl">
            Six ways to ask.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#a0927e]">
            Not just different colors — different compositions, typography, pacing, and mood. Choose the world the question lives in.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {proposalStyles.map((style) => (
            <StyleCard key={style.id} style={style} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StyleCard({ style }: { style: ProposalStyle }) {
  const isWarm = ["champagne", "editorial", "minimal", "vintage"].includes(style.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className="group overflow-hidden rounded-[1.75rem] border border-white/10 transition-colors hover:border-[#c9a84c]/30"
    >
      {/* template preview */}
      <div className={`relative h-48 w-full overflow-hidden ${style.surface}`}>
        <div aria-hidden="true" className="absolute inset-0 opacity-60" style={{ background: isWarm ? "none" : "radial-gradient(circle at 30% 20%, rgba(230,204,138,0.12), transparent 60%)" }} />
        <TemplateMock style={style} />
        <span className="absolute left-4 top-4 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ background: "rgba(0,0,0,0.18)" }}>
          <span style={{ color: style.accent }}>{style.index}</span>
        </span>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold" style={{ color: "#f4efe6" }}>
            {style.name}
          </h3>
          <span className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${style.chip}`}>
            {style.purpose.split(",")[0].trim()}
          </span>
        </div>
        <p className="mt-1 text-sm italic" style={{ color: "#c9a84c" }}>
          {style.tagline}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#a0927e]">{style.description}</p>
        <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-[#8f8271]">{style.purpose}</p>
      </div>
    </motion.div>
  );
}

function TemplateMock({ style }: { style: ProposalStyle }) {
  const garish = style.id === "editorial" || style.id === "minimal";
  return (
    <div className="relative z-10 flex h-full w-full flex-col justify-center px-6" style={{ color: style.copy }}>
      <p className="text-[9px] uppercase tracking-[0.3em]" style={{ opacity: 0.6, color: style.accent }}>
        {style.id === "minimal" ? "A question" : "Will you"}
      </p>
      <p className="mt-1 font-playfair text-2xl font-extrabold leading-tight">
        {style.id === "minimal" ? "Marry me." : style.id === "midnight" ? "Marry me?" : style.name === "Champagne" ? "Say yes to us." : style.name === "Vintage" ? "Forever, yours." : "The moment."}
      </p>
      <div className="mt-3 flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: style.accent }} />
        <span className="h-px w-16" style={{ background: style.accent, opacity: 0.5 }} />
      </div>
      {!garish && (
        <p className="mt-4 max-w-[180px] text-[10px] leading-relaxed" style={{ opacity: 0.7 }}>
          {style.purpose}
        </p>
      )}
    </div>
  );
}