"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Heart, Clock3, Mail, Music, ArrowRight } from "lucide-react";
import { useSurpriseExperience } from "../hooks/useSurpriseExperience";
import type { DemoStepDef } from "../hooks/useSurpriseExperience";
import { DemoViewport, DemoControls } from "./DemoShell";

const steps: DemoStepDef[] = [
  { id: "open", durationMs: 2400 },
  { id: "story", durationMs: 2600 },
  { id: "first", durationMs: 3000 },
  { id: "timeline", durationMs: 3400 },
  { id: "gallery", durationMs: 3000 },
  { id: "letter", durationMs: 3200 },
  { id: "song", durationMs: 3000 },
  { id: "final", durationMs: 3000 },
  { id: "still", durationMs: 3200 },
  { id: "cta", durationMs: 6000 },
];

const ACCENT = "#C9A84C";

function SceneShell({ children, bg }: { children: React.ReactNode; bg: string }) {
  return (
    <div className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-6 text-center ${bg}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9A84C]/12 blur-[90px]"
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
    <SceneShell bg="bg-[#171210]">
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.75, rotate: -10 }}
        animate={{ opacity: 1, scale: 1, rotate: -5 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex h-24 w-24 items-center justify-center rounded-2xl border border-[#C9A84C]/40 bg-white/5 shadow-[0_20px_60px_rgba(201,168,76,0.12)]"
      >
        <Clock3 className="h-11 w-11 text-[#C9A84C]" />
      </motion.div>
      <h3 className="mt-6 text-2xl font-bold tracking-tight text-[#F7F1E6] sm:text-3xl">
        <Word delay={0.15} reduce={reduce}>Close your eyes.</Word>
      </h3>
      <p className="mt-3 text-sm text-[#B4A48E]">
        <Word delay={0.35} reduce={reduce}>Your story is about to unfold.</Word>
      </p>
    </SceneShell>
  );
}

function StoryScene({ reduce }: { reduce: boolean }) {
  return (
    <SceneShell bg="bg-[#1A1510]">
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl border border-[#C9A84C]/20 bg-[#C9A84C]/5 px-8 py-5"
      >
        <p className="text-[11px] uppercase tracking-[0.35em] text-[#C9A84C]">Chapter one</p>
        <h3 className="mt-3 font-playfair text-3xl font-semibold text-[#F7F1E6] sm:text-4xl">
          <Word delay={0.2} reduce={reduce}>Our Story</Word>
        </h3>
      </motion.div>
      <p className="mt-5 text-sm text-[#B4A48E]">
        <Word delay={0.5} reduce={reduce}>From two strangers to everything.</Word>
      </p>
    </SceneShell>
  );
}

function FirstScene({ reduce }: { reduce: boolean }) {
  return (
    <SceneShell bg="bg-[#171210]">
      <div className="flex flex-col items-center gap-3">
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#C9A84C]/30 to-[#B76E79]/20"
        >
          <Heart className="h-6 w-6 text-[#C9A84C]" />
        </motion.div>
        <motion.p
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-xs uppercase tracking-[0.25em] text-[#C9A84C]"
        >
          The first hello
        </motion.p>
        <motion.p
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="max-w-xs text-lg leading-relaxed text-[#B4A48E]"
        >
          &ldquo;Two strangers, one crowded place, and a smile that stopped time.&rdquo;
        </motion.p>
      </div>
    </SceneShell>
  );
}

function TimelineScene({ reduce }: { reduce: boolean }) {
  const points = ["2019", "2021", "2023", "2025"];
  return (
    <SceneShell bg="bg-[#1A1510]">
      <p className="text-[11px] uppercase tracking-[0.35em] text-[#C9A84C]">Every milestone</p>
      <div className="mt-6 flex items-center gap-2 sm:gap-4">
        {points.map((y, i) => (
          <motion.div
            key={y}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.18, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold"
            style={{ borderColor: i % 2 === 0 ? "#C9A84C" : "#B76E79", color: "#F7F1E6" }}
          >
            {y.slice(2)}
          </motion.div>
        ))}
      </div>
      <p className="mt-6 text-xs text-[#B4A48E]">The years in your timeline grow with every anniversary.</p>
    </SceneShell>
  );
}

function GalleryScene({ reduce }: { reduce: boolean }) {
  const photos = [1, 2, 3];
  return (
    <SceneShell bg="bg-[#171210]">
      <p className="text-[11px] uppercase tracking-[0.35em] text-[#C9A84C]">Your photos</p>
      <div className="mt-6 flex gap-2">
        {photos.map((p, i) => (
          <motion.div
            key={p}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, rotate: i === 0 ? -6 : i === 2 ? 6 : 0 }}
            animate={{ opacity: 1, y: 0, rotate: i === 0 ? -3 : i === 2 ? 3 : 0 }}
            transition={{ delay: i * 0.15, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="h-24 w-20 rounded-lg"
            style={{ background: "linear-gradient(135deg,#C9A84C,#B76E79)" }}
          />
        ))}
      </div>
      <p className="mt-6 text-sm text-[#B4A48E]"><Word delay={0.4} reduce={reduce}>Your gallery tells the whole story.</Word></p>
    </SceneShell>
  );
}

function LetterScene({ reduce }: { reduce: boolean }) {
  return (
    <SceneShell bg="bg-[#1A1510]">
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center"
      >
        <Mail className="h-10 w-10 text-[#C9A84C]" />
        <h3 className="mt-4 font-playfair text-2xl font-semibold text-[#F7F1E6] sm:text-3xl">
          <Word reduce={reduce}>A letter for you</Word>
        </h3>
        <p className="mt-4 max-w-sm text-sm italic leading-relaxed text-[#B4A48E]">
          &ldquo;I thought I knew what love was, until you showed me I had only been reading the preface.&rdquo;
        </p>
      </motion.div>
    </SceneShell>
  );
}

function SongScene({ reduce }: { reduce: boolean }) {
  return (
    <SceneShell bg="bg-[#171210]">
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-6 py-4"
      >
        <Music className="h-8 w-8 text-[#C9A84C]" />
        <div className="text-left">
          <p className="text-sm font-semibold text-[#F7F1E6]">Your Song</p>
          <p className="text-xs text-[#B4A48E]">From the first note — this one is ours.</p>
        </div>
      </motion.div>
      <p className="mt-5 text-xs text-[#B4A48E]">Your song plays the moment they&apos;re ready.</p>
    </SceneShell>
  );
}

function FinalScene({ reduce }: { reduce: boolean }) {
  return (
    <SceneShell bg="bg-[#1A1510]">
      <motion.p
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-xs uppercase tracking-[0.3em] text-[#C9A84C]"
      >
        A promise
      </motion.p>
      <h3 className="mt-5 max-w-sm font-playfair text-3xl font-bold leading-snug text-[#F7F1E6] sm:text-4xl">
        <Word reduce={reduce}>Still choosing you.</Word>
      </h3>
      <p className="mt-5 text-sm text-[#B4A48E]">
        <Word delay={0.3} reduce={reduce}>Every single day.</Word>
      </p>
    </SceneShell>
  );
}

function CtaScene({ reduce }: { reduce: boolean }) {
  return (
    <SceneShell bg="bg-[#171210]">
      <h3 className="text-2xl font-bold tracking-tight text-[#F7F1E6] sm:text-3xl">
        <Word reduce={reduce}>This, but with your story.</Word>
      </h3>
      <Link
        href="/anniversary-surprise"
        className="group mt-6 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-[#171210] transition-transform hover:scale-105"
        style={{ background: "linear-gradient(120deg,#C9A84C,#B76E79)" }}
      >
        Build an Anniversary Surprise
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
      <p className="mt-4 text-[11px] uppercase tracking-[0.25em] text-white/35">This is what they&apos;ll feel</p>
    </SceneShell>
  );
}

const scenes: Array<[string, (reduce: boolean) => React.ReactNode]> = [
  ["open", (r) => <OpeningScene reduce={r} />],
  ["story", (r) => <StoryScene reduce={r} />],
  ["first", (r) => <FirstScene reduce={r} />],
  ["timeline", (r) => <TimelineScene reduce={r} />],
  ["gallery", (r) => <GalleryScene reduce={r} />],
  ["letter", (r) => <LetterScene reduce={r} />],
  ["song", (r) => <SongScene reduce={r} />],
  ["final", (r) => <FinalScene reduce={r} />],
  ["still", (r) => <FinalScene reduce={r} />],
  ["cta", (r) => <CtaScene reduce={r} />],
];

export default function AnniversaryDemo() {
  const reduce = useReducedMotion() ?? false;
  const xp = useSurpriseExperience(steps, !reduce);
  const { index } = xp;

  return (
    <div className="flex h-full w-full flex-col bg-[#171210]">
      <DemoViewport
        scene={scenes[index][1](reduce)}
        sceneKey={steps[index].id}
      />
      <DemoControls
        {...xp}
        steps={steps}
        accent={ACCENT}
        label="Anniversary surprise demo"
        onStepSelect={xp.goTo}
      />
    </div>
  );
}