"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Sparkle, Mail, Pause, Gem, ArrowRight } from "lucide-react";
import { useSurpriseExperience } from "../hooks/useSurpriseExperience";
import type { DemoStepDef } from "../hooks/useSurpriseExperience";
import { DemoViewport, DemoControls } from "./DemoShell";

const steps: DemoStepDef[] = [
  { id: "open", durationMs: 2600 },
  { id: "memory", durationMs: 3000 },
  { id: "letter", durationMs: 3200 },
  { id: "seen", durationMs: 2800 },
  { id: "pause", durationMs: 3200 },
  { id: "ring", durationMs: 3400 },
  { id: "question", durationMs: 3000 },
  { id: "marry", durationMs: 3200 },
  { id: "celebrate", durationMs: 3000 },
  { id: "cta", durationMs: 6000 },
];

const ACCENT = "#D8C49A";

function SceneShell({ children, bg }: { children: React.ReactNode; bg: string }) {
  return (
    <div className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-6 text-center ${bg}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D8C49A]/10 blur-[90px]"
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
    <SceneShell bg="bg-[#0B0710]">
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex h-24 w-24 items-center justify-center rounded-full border border-[#D8C49A]/30 bg-white/5 shadow-[0_0_60px_rgba(216,196,154,0.12)]"
      >
        <Sparkle className="h-10 w-10 text-[#D8C49A]" />
      </motion.div>
      <h3 className="mt-6 text-2xl font-bold tracking-tight text-[#F4EFE6] sm:text-3xl">
        <Word delay={0.15} reduce={reduce}>Before you open this —</Word>
      </h3>
      <p className="mt-3 text-sm text-[#A0927E]">
        <Word delay={0.4} reduce={reduce}>take a breath.</Word>
      </p>
    </SceneShell>
  );
}

function MemoryScene({ reduce }: { reduce: boolean }) {
  return (
    <SceneShell bg="bg-[#0D0812]">
      <p className="text-[11px] uppercase tracking-[0.35em] text-[#D8C49A]">One memory</p>
      <h3 className="mt-5 max-w-md font-playfair text-2xl font-semibold leading-snug text-[#F4EFE6] sm:text-3xl">
        <Word reduce={reduce}>&ldquo;The day I met you, I forgot to be anyone else.&rdquo;</Word>
      </h3>
    </SceneShell>
  );
}

function LetterScene({ reduce }: { reduce: boolean }) {
  return (
    <SceneShell bg="bg-[#0B0710]">
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative mx-auto w-44 rounded-md bg-[#F1E7D3] p-5 text-left shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
      >
        <div className="h-1.5 w-full rounded-full bg-[#5D2333]/15" />
        <div className="mt-3 h-1 w-4/5 rounded-full bg-[#5D2333]/10" />
        <div className="mt-1.5 h-1 w-full rounded-full bg-[#5D2333]/10" />
        <div className="mt-1.5 h-1 w-3/5 rounded-full bg-[#5D2333]/10" />
        <Mail className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-[#5D2333] p-1 text-[#F1E7D3]" />
      </motion.div>
      <p className="mt-6 text-sm text-[#A0927E]">
        <Word delay={0.25} reduce={reduce}>A sealed letter, written in my own handwriting.</Word>
      </p>
    </SceneShell>
  );
}

function SeenScene({ reduce }: { reduce: boolean }) {
  return (
    <SceneShell bg="bg-[#0D0812]">
      <h3 className="max-w-md font-playfair text-2xl font-semibold leading-snug text-[#F4EFE6] sm:text-3xl">
        <Word reduce={reduce}>You&apos;ve seen our story.</Word>
      </h3>
      <p className="mt-4 text-sm text-[#A0927E]">
        <Word delay={0.25} reduce={reduce}>The first hello. The thousand mornings. The everything in between.</Word>
      </p>
    </SceneShell>
  );
}

function PauseScene({ reduce }: { reduce: boolean }) {
  return (
    <SceneShell bg="bg-[#0B0710]">
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Pause className="h-10 w-10 text-[#D8C49A]/70" />
      </motion.div>
      <h3 className="mt-5 text-xl font-bold tracking-tight text-[#F4EFE6] sm:text-2xl">
        <Word delay={0.2} reduce={reduce}>This is the part where everything goes quiet.</Word>
      </h3>
      <p className="mt-4 text-xs uppercase tracking-[0.3em] text-[#A0927E]">Hold on to this moment</p>
    </SceneShell>
  );
}

function RingScene({ reduce }: { reduce: boolean }) {
  return (
    <SceneShell bg="bg-[#0D0812]">
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.5, rotate: -30 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#D8C49A] shadow-[0_0_50px_rgba(216,196,154,0.35)]"
      >
        <Gem className="h-9 w-9 text-[#D8C49A]" />
      </motion.div>
      <p className="mt-6 text-sm text-[#A0927E]">
        <Word delay={0.3} reduce={reduce}>There&apos;s only one thing left to ask.</Word>
      </p>
    </SceneShell>
  );
}

function QuestionScene({ reduce }: { reduce: boolean }) {
  return (
    <SceneShell bg="bg-[#0B0710]">
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center"
      >
        <p className="text-xs uppercase tracking-[0.3em] text-[#D8C49A]">One question</p>
        <h3 className="mt-6 font-playfair text-3xl font-bold text-[#F4EFE6] sm:text-4xl">
          <Word reduce={reduce}>Will you marry me?</Word>
        </h3>
      </motion.div>
    </SceneShell>
  );
}

function CelebrateScene({ reduce }: { reduce: boolean }) {
  const sparkles = Array.from({ length: 10 }, (_, i) => i);
  return (
    <SceneShell bg="bg-[#0D0812]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {sparkles.map((i) => (
          <motion.span
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full"
            style={{
              left: `${(i * 73 + 20) % 100}%`,
              top: "-4%",
              background: i % 3 === 0 ? "#D8C49A" : i % 3 === 1 ? "#5D2333" : "#F4EFE6",
            }}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 0 }}
            animate={reduce ? { opacity: 0.5 } : { opacity: 1, y: 380, scale: 0 }}
            transition={{ duration: 2.2, repeat: Infinity, delay: (i % 5) * 0.3, ease: "linear" }}
          />
        ))}
      </div>
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#D8C49A] to-[#5D2333] shadow-[0_0_50px_rgba(216,196,154,0.3)]"
      >
        <Sparkle className="h-9 w-9 text-[#0B0710]" />
      </motion.div>
      <h3 className="mt-6 text-2xl font-bold text-[#F4EFE6]">
        <Word delay={0.15} reduce={reduce}>They said yes.</Word>
      </h3>
    </SceneShell>
  );
}

function CtaScene({ reduce }: { reduce: boolean }) {
  return (
    <SceneShell bg="bg-[#0B0710]">
      <h3 className="text-2xl font-bold tracking-tight text-[#F4EFE6] sm:text-3xl">
        <Word reduce={reduce}>Now let it be real.</Word>
      </h3>
      <Link
        href="/proposal-surprise"
        className="group mt-6 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-[#0B0710] transition-transform hover:scale-105"
        style={{ background: "linear-gradient(120deg,#D8C49A,#5D2333)" }}
      >
        Build a Proposal Surprise
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
      <p className="mt-4 text-[11px] uppercase tracking-[0.25em] text-white/35">This is the moment they&apos;ll remember</p>
    </SceneShell>
  );
}

const scenes: Array<[string, (reduce: boolean) => React.ReactNode]> = [
  ["open", (r) => <OpeningScene reduce={r} />],
  ["memory", (r) => <MemoryScene reduce={r} />],
  ["letter", (r) => <LetterScene reduce={r} />],
  ["seen", (r) => <SeenScene reduce={r} />],
  ["pause", (r) => <PauseScene reduce={r} />],
  ["ring", (r) => <RingScene reduce={r} />],
  ["question", (r) => <QuestionScene reduce={r} />],
  ["marry", (r) => <QuestionScene reduce={r} />],
  ["celebrate", (r) => <CelebrateScene reduce={r} />],
  ["cta", (r) => <CtaScene reduce={r} />],
];

export default function ProposalDemo() {
  const reduce = useReducedMotion() ?? false;
  const xp = useSurpriseExperience(steps, !reduce);
  const { index } = xp;

  return (
    <div className="flex h-full w-full flex-col bg-[#0B0710]">
      <DemoViewport
        scene={scenes[index][1](reduce)}
        sceneKey={steps[index].id}
      />
      <DemoControls
        {...xp}
        steps={steps}
        accent={ACCENT}
        label="Proposal surprise demo"
        onStepSelect={xp.goTo}
      />
    </div>
  );
}