"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { PartyPopper, Gift, Play, Heart, ArrowRight } from "lucide-react";
import { useSurpriseExperience } from "../hooks/useSurpriseExperience";
import type { DemoStepDef } from "../hooks/useSurpriseExperience";
import { DemoViewport, DemoControls } from "./DemoShell";

const steps: DemoStepDef[] = [
  { id: "open", durationMs: 2600 },
  { id: "countdown", durationMs: 3000 },
  { id: "photo", durationMs: 3000 },
  { id: "message", durationMs: 3000 },
  { id: "memories", durationMs: 3200 },
  { id: "video", durationMs: 2800 },
  { id: "celebrate", durationMs: 3000 },
  { id: "happy", durationMs: 3200 },
  { id: "cta", durationMs: 6000 },
];

const ACCENT = "#E8796B";

function SceneShell({ children, bg }: { children: React.ReactNode; bg: string }) {
  return (
    <div className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-6 text-center ${bg}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E8796B]/15 blur-[90px]"
      />
      {children}
    </div>
  );
}

function Word({ children, delay = 0, reduce }: { children: React.ReactNode; delay?: number; reduce: boolean }) {
  return (
    <motion.span
      className="inline-block"
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18, filter: "blur(3px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.span>
  );
}

function OpeningScene({ reduce }: { reduce: boolean }) {
  return (
    <SceneShell bg="bg-[#1C1213]">
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.7, rotate: -14 }}
        animate={{ opacity: 1, scale: 1, rotate: -6 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex h-24 w-24 items-center justify-center rounded-2xl border border-[#E8796B]/40 bg-white/5 shadow-[0_20px_60px_rgba(232,121,107,0.15)]"
      >
        <Gift className="h-11 w-11 text-[#F6C15C]" />
      </motion.div>
      <h3 className="mt-6 text-2xl font-bold tracking-tight text-[#FDF6EE] sm:text-3xl">
        <Word delay={0.15} reduce={reduce}>A surprise</Word> <Word delay={0.3} reduce={reduce}>for you —</Word>
      </h3>
      <p className="mt-3 text-sm text-[#D8B9A4]">
        <Word delay={0.45} reduce={reduce}>Open when you&apos;re ready.</Word>
      </p>
    </SceneShell>
  );
}

function CountdownScene({ reduce }: { reduce: boolean }) {
  const digits = ["3", "2", "1"];
  return (
    <SceneShell bg="bg-[#221110]">
      <p className="text-[11px] uppercase tracking-[0.35em] text-[#F6C15C]">It&apos;s almost time</p>
      <div className="mt-6 flex items-center gap-4">
        {digits.map((d, i) => (
          <motion.span
            key={d}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 2 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.7, duration: 0.5, ease: "easeOut" }}
            className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E8796B]/30 bg-white/5 text-3xl font-extrabold text-[#FDF6EE] sm:h-20 sm:w-20 sm:text-4xl"
          >
            {d}
          </motion.span>
        ))}
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reduce ? 0 : 2.1 }}
        className="mt-6 text-sm text-[#D8B9A4]"
      >
        Countdown in your surprise counts the real days.
      </motion.p>
    </SceneShell>
  );
}

function PhotoScene({ reduce }: { reduce: boolean }) {
  const cards = [
    { t: "That laugh", deg: -10 },
    { t: "That day", deg: 8 },
    { t: "Just us", deg: -3 },
  ];
  return (
    <SceneShell bg="bg-[#1C1213]">
      <div className="flex items-end justify-center gap-2 sm:gap-3">
        {cards.map((c, i) => (
          <motion.div
            key={c.t}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 60, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: c.deg }}
            transition={{ delay: i * 0.22, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-24 rounded-lg bg-[#FDF6EE] p-2 shadow-xl sm:w-28"
          >
            <div
              aria-hidden="true"
              className="flex h-20 items-center justify-center rounded-sm sm:h-24"
              style={{
                background:
                  i === 0
                    ? "linear-gradient(135deg,#F6C15C,#E8796B)"
                    : i === 1
                      ? "linear-gradient(135deg,#E8796B,#B76E79)"
                      : "linear-gradient(135deg,#C9A84C,#E8796B)",
              }}
            >
              <Heart className="h-6 w-6 text-[#FDF6EE]/90" />
            </div>
            <p className="mt-1 text-center text-[10px] font-semibold text-[#3a1726]">{c.t}</p>
          </motion.div>
        ))}
      </div>
      <p className="mt-6 text-sm text-[#D8B9A4]">
        <Word delay={0.5} reduce={reduce}>Your photos, exactly where they matter most.</Word>
      </p>
    </SceneShell>
  );
}

function MessageScene({ reduce }: { reduce: boolean }) {
  return (
    <SceneShell bg="bg-[#1C1213]">
      <p className="text-[11px] uppercase tracking-[0.35em] text-[#F6C15C]">A note for you</p>
      <h3 className="mt-5 max-w-xl text-2xl font-bold leading-snug tracking-tight text-[#FDF6EE] sm:text-3xl">
        <Word reduce={reduce}>For the person who makes ordinary days brighter.</Word>
      </h3>
      <div className="mt-8 h-px w-24 bg-gradient-to-r from-transparent via-[#E8796B]/60 to-transparent" />
    </SceneShell>
  );
}

function MemoriesScene({ reduce }: { reduce: boolean }) {
  const items = ["That laugh", "That trip", "That quiet Tuesday"];
  return (
    <SceneShell bg="bg-[#221110]">
      <p className="text-[11px] uppercase tracking-[0.35em] text-[#F6C15C]">Little moments</p>
      <div className="mt-6 flex flex-col gap-3">
        {items.map((m, i) => (
          <motion.div
            key={m}
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.2, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-5 py-3"
          >
            <Heart className="h-4 w-4 text-[#E8796B]" />
            <span className="text-sm font-medium text-[#FDF6EE]">{m}</span>
          </motion.div>
        ))}
      </div>
      <p className="mt-6 text-xs text-[#D8B9A4]">Memory cards in your surprise scroll the way your stories do.</p>
    </SceneShell>
  );
}

function VideoScene({ reduce }: { reduce: boolean }) {
  return (
    <SceneShell bg="bg-[#1C1213]">
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex h-36 w-56 items-center justify-center rounded-2xl border border-[#E8796B]/30 bg-gradient-to-br from-[#E8796B]/20 to-[#1C1213] sm:h-44 sm:w-64"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E8796B] shadow-[0_0_30px_rgba(232,121,107,0.4)]">
          <Play className="ml-0.5 h-5 w-5 text-[#1C1213]" fill="currentColor" />
        </div>
        <span className="absolute bottom-2 right-2 rounded bg-black/50 px-1.5 py-0.5 text-[9px] text-white/70">02:14</span>
      </motion.div>
      <p className="mt-6 text-sm text-[#D8B9A4]">
        <Word delay={0.2} reduce={reduce}>Your video message plays right here.</Word>
      </p>
    </SceneShell>
  );
}

function CelebrateScene({ reduce }: { reduce: boolean }) {
  const flakes = Array.from({ length: 14 }, (_, i) => i);
  return (
    <SceneShell bg="bg-[#221110]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {flakes.map((i) => (
          <motion.span
            key={i}
            className="absolute h-2 w-2 rounded-sm"
            style={{
              left: `${(i * 137) % 100}%`,
              top: "-5%",
              background: ["#F6C15C", "#E8796B", "#B76E79", "#C9A84C"][i % 4],
            }}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 0 }}
            animate={reduce ? { opacity: 0.6 } : { opacity: 0.9, y: 420, rotate: 360 }}
            transition={{ duration: 2.6, repeat: Infinity, delay: (i % 7) * 0.25, ease: "linear" }}
          />
        ))}
      </div>
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#F6C15C] to-[#E8796B] shadow-[0_0_50px_rgba(246,193,92,0.35)]"
      >
        <PartyPopper className="h-9 w-9 text-[#221110]" />
      </motion.div>
      <h3 className="mt-6 text-xl font-bold text-[#FDF6EE] sm:text-2xl">
        <Word delay={0.15} reduce={reduce}>The celebration begins here.</Word>
      </h3>
    </SceneShell>
  );
}

function HappyScene({ reduce }: { reduce: boolean }) {
  return (
    <SceneShell bg="bg-[#1C1213]">
      <motion.h3
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9, filter: "blur(6px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl"
        style={{
          backgroundImage: "linear-gradient(120deg,#F6C15C,#E8796B 60%,#B76E79)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
        }}
      >
        Happy Birthday
      </motion.h3>
      <p className="mt-5 text-sm text-[#D8B9A4]">
        <Word delay={0.4} reduce={reduce}>To the one who makes a year feel like a gift.</Word>
      </p>
    </SceneShell>
  );
}

function CtaScene({ reduce }: { reduce: boolean }) {
  return (
    <SceneShell bg="bg-[#1C1213]">
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center"
      >
        <h3 className="text-2xl font-bold tracking-tight text-[#FDF6EE] sm:text-3xl">
          <Word reduce={reduce}>Now imagine it with their photos.</Word>
        </h3>
        <Link
          href="/birthday-surprise"
          className="group mt-6 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-[#1C1213] transition-transform hover:scale-105"
          style={{ background: "linear-gradient(120deg,#F6C15C,#E8796B)" }}
        >
          Build a Birthday Surprise
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
        <p className="mt-4 text-[11px] uppercase tracking-[0.25em] text-white/35">This is what your person will feel</p>
      </motion.div>
    </SceneShell>
  );
}

const scenes: Array<[string, (reduce: boolean) => React.ReactNode]> = [
  ["open", (r) => <OpeningScene reduce={r} />],
  ["countdown", (r) => <CountdownScene reduce={r} />],
  ["photo", (r) => <PhotoScene reduce={r} />],
  ["message", (r) => <MessageScene reduce={r} />],
  ["memories", (r) => <MemoriesScene reduce={r} />],
  ["video", (r) => <VideoScene reduce={r} />],
  ["celebrate", (r) => <CelebrateScene reduce={r} />],
  ["happy", (r) => <HappyScene reduce={r} />],
  ["cta", (r) => <CtaScene reduce={r} />],
];

export default function BirthdayDemo() {
  const reduce = useReducedMotion() ?? false;
  const xp = useSurpriseExperience(steps, !reduce);
  const { index } = xp;

  return (
    <div className="flex h-full w-full flex-col bg-[#1C1213]">
      <DemoViewport
        scene={scenes[index][1](reduce)}
        sceneKey={steps[index].id}
      />
      <DemoControls
        {...xp}
        steps={steps}
        accent={ACCENT}
        label="Birthday surprise demo"
        onStepSelect={xp.goTo}
      />
    </div>
  );
}