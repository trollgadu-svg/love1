"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowRight, Play, Lock, Sparkles } from "lucide-react";
import ProposalObject from "./ProposalObject";
import { trustLine } from "../constants";

export default function ProposalHero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [glow, setGlow] = useState({ x: 50, y: 30 });

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (reduce) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setGlow({ x: 50 + px * 60, y: 30 + py * 40 });
  }

  return (
    <section
      ref={ref}
      onMouseMove={handleMouseMove}
      aria-label="Proposal Surprise introduction"
      className="relative overflow-hidden px-4 pb-24 pt-28 sm:px-6 sm:pt-32 lg:pb-28"
    >
      {/* backdrop */}
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#07050b] via-[#0B0710] to-[#0B0710]" />
        <div className="absolute -top-40 left-1/2 h-[560px] w-[820px] -translate-x-1/2 rounded-full bg-[#c9a84c]/10 blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-[#5d2333]/15 blur-[130px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.45)_100%)]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_1fr_0.8fr]">
        {/* Left — editorial typography */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#c9a84c]">
            LoveVerse — Proposal Surprise
          </p>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight text-[#f4efe6] sm:text-6xl lg:text-[4.25rem]">
            One question.
            <span className="block italic text-[#e6cc8a]">Every answer waits for it.</span>
          </h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-[#c9bda9]">
            LoveVerse turns your proposal into a private digital experience — your photos, your
            words, your song, and the moment itself. Built so that when you ask, they&apos;re
            already ready to say yes.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#pricing"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#c9a84c] to-[#a5792f] px-7 py-3.5 text-sm font-semibold text-[#17120a] shadow-[0_10px_34px_rgba(201,168,76,0.25)] transition-all hover:shadow-[0_14px_44px_rgba(201,168,76,0.35)]"
            >
              Create My Proposal
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#experiences"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-[#f4efe6] transition-colors hover:border-[#c9a84c]/40 hover:bg-white/10"
            >
              <Play className="h-4 w-4 text-[#e6cc8a]" />
              Experience A Demo
            </a>
          </div>

          <p className="mt-6 flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#8f8271]">
            <Lock className="h-3.5 w-3.5 text-[#c9a84c]/70" />
            {trustLine}
          </p>
        </motion.div>

        {/* Center — interactive proposal object */}
        <div className="order-first lg:order-none">
          <ProposalObject glowX={glow.x} glowY={glow.y} />
        </div>

        {/* Right — floating moment detail cards */}
        <motion.div
          initial={reduce ? false : { opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-4"
        >
          <MomentCard title="The date, reserved" note="A countdown only they'll see" icon="clock" />
          <MomentCard title="Their first word" note="The say-yes, captured forever" icon="heart" />
          <MomentCard title="Your story, scored" note="A private page that feels made for two" icon="ring" />
        </motion.div>
      </div>
    </section>
  );
}
type MomentCardIcon = "clock" | "heart" | "ring";

function MomentCard({ title, note, icon }: { title: string; note: string; icon: MomentCardIcon }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 backdrop-blur-sm transition-colors hover:border-[#c9a84c]/30">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#c9a84c]/30 bg-[#c9a84c]/10 text-[#e6cc8a]">
          {icon === "clock" && <Sparkles className="h-4 w-4" />}
          {icon === "heart" && <HeartGlyph />}
          {icon === "ring" && <RingGlyph />}
        </span>
        <div>
          <p className="text-sm font-semibold text-[#f4efe6]">{title}</p>
          <p className="text-xs text-[#8f8271]">{note}</p>
        </div>
      </div>
    </div>
  );
}

function HeartGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M12 21s-6.7-4.3-9.3-8.2C.6 9.7 1.6 5.9 4.8 4.7c2.2-.8 4.6.1 5.8 1.8l1.4 2 1.4-2c1.2-1.7 3.6-2.6 5.8-1.8 3.2 1.2 4.2 5 2.1 8.1C18.7 16.7 12 21 12 21z" />
    </svg>
  );
}

function RingGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="10" r="6" />
      <path d="M12 16v6M9 22h6" />
    </svg>
  );
}