"use client";

import { useMemo } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Gift, Heart, Mail, Play, Sparkles } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import LazyThreeGift from "@/components/home/countdown/LazyThreeGift";
import { RevealPhase } from "@/components/home/countdown/types/RevealState";
import { DemoShell } from "@/modules/demo-engine/DemoShell";
import { useDemoExperience } from "@/modules/demo-engine/useDemoExperience";
import type { DemoExperienceProps, DemoStepDef } from "@/modules/demo-engine/types";
import { birthdayLetter, birthdayMemories, birthdayVideoTitle, birthdayWishes } from "./birthdayDemoData";

const steps: DemoStepDef[] = [
  { id: "intro", label: "Ready", durationMs: 2400 },
  { id: "gift", label: "Gift opens", durationMs: 4200 },
  { id: "name", label: "Name reveal", durationMs: 2600 },
  { id: "memory", label: "Photo memory", durationMs: 3600 },
  { id: "letter", label: "Letter", durationMs: 4200 },
  { id: "video", label: "Video", durationMs: 3200 },
  { id: "wishes", label: "Wishes", durationMs: 3600 },
  { id: "final", label: "Final reveal", durationMs: 6000 },
];

const accent = "#e6c46f";

export default function BirthdayGiftBoxDemo({
  personalization,
  onClose,
  onTryAnother,
  onCompleted,
}: DemoExperienceProps) {
  const reduce = useReducedMotion() ?? false;
  const controller = useDemoExperience(steps, !reduce, onCompleted);
  const lines = useMemo(() => birthdayLetter(personalization), [personalization]);
  const scene = renderScene(controller.index, personalization.name, lines);

  return (
    <DemoShell
      title="The Digital Gift Box"
      category="birthday"
      accent={accent}
      steps={steps}
      controller={controller}
      onClose={onClose}
      onTryAnother={onTryAnother}
    >
      {scene}
    </DemoShell>
  );
}

function renderScene(index: number, name: string, letterLines: string[]) {
  switch (index) {
    case 0:
      return <IntroScene name={name} />;
    case 1:
      return <GiftScene />;
    case 2:
      return <NameScene name={name} />;
    case 3:
      return <MemoryScene />;
    case 4:
      return <LetterScene lines={letterLines} />;
    case 5:
      return <VideoScene />;
    case 6:
      return <WishesScene />;
    default:
      return <FinalScene name={name} />;
  }
}

function SceneSurface({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative flex h-full min-h-[560px] flex-col items-center justify-center overflow-hidden bg-[#fff8ef] px-5 py-8 text-center text-[#3a2418] sm:min-h-[620px] sm:px-8 ${className}`}>
      <div aria-hidden="true" className="absolute left-1/2 top-16 h-72 w-72 -translate-x-1/2 rounded-full bg-[#e6c46f]/30 blur-[90px]" />
      <div aria-hidden="true" className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#d9879b]/22 blur-[90px]" />
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}

function IntroScene({ name }: { name: string }) {
  return (
    <SceneSurface>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-xl"
      >
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#c9a84c]/35 bg-white/60 text-[#9c7030] shadow-[0_20px_80px_rgba(201,168,76,0.25)]">
          <Gift className="h-7 w-7" />
        </span>
        <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#9c7030]">
          Private birthday link
        </p>
        <h3 className="mt-4 font-playfair text-4xl font-extrabold leading-tight text-[#3a2418] sm:text-6xl">
          Someone has a birthday surprise for {name}.
        </h3>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-[#7a5d4f]">
          Ready?
        </p>
        <p className="mt-8 text-xs uppercase tracking-[0.24em] text-[#9c7030]/70">
          Press Next or Play to open your gift
        </p>
      </motion.div>
    </SceneSurface>
  );
}

function GiftScene() {
  const reduce = useReducedMotion() ?? false;
  return (
    <SceneSurface className="bg-[#120c0b] text-[#f8f1e7]">
      <div className="mx-auto grid max-w-5xl items-center gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative h-[330px] overflow-hidden rounded-[1.25rem] border border-[#e6c46f]/20 bg-black/20 sm:h-[420px]">
          {reduce ? (
            <div className="flex h-full items-center justify-center">
              <Gift className="h-24 w-24 text-[#e6c46f]" />
            </div>
          ) : (
            <LazyThreeGift phase={RevealPhase.LIGHT_BLOOM} />
          )}
        </div>
        <div className="text-left">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#e6c46f]">
            Opening
          </p>
          <h3 className="mt-4 font-playfair text-4xl font-bold leading-tight text-[#fff8ef] sm:text-5xl">
            The lid lifts. The light finds the room.
          </h3>
          <p className="mt-5 text-sm leading-relaxed text-[#d9c6ad]">
            A luxury gift reveal loads only after the experience begins, keeping the landing page fast while making this moment feel real.
          </p>
        </div>
      </div>
    </SceneSurface>
  );
}

function NameScene({ name }: { name: string }) {
  return (
    <SceneSurface>
      <Sparkles className="mx-auto h-10 w-10 text-[#c9a84c]" />
      <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.32em] text-[#9c7030]">
        From inside the gift
      </p>
      <h3 className="mx-auto mt-4 max-w-2xl font-playfair text-5xl font-extrabold leading-tight text-[#3a2418] sm:text-7xl">
        Happy Birthday, {name}
      </h3>
      <p className="mx-auto mt-6 max-w-lg text-base text-[#7a5d4f]">
        The surprise becomes personal before it becomes full.
      </p>
    </SceneSurface>
  );
}

function MemoryScene() {
  return (
    <SceneSurface>
      <div className="mx-auto max-w-5xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#9c7030]">
          Photo memory
        </p>
        <div className="mt-6 grid gap-5 md:grid-cols-[1.15fr_0.85fr] md:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] shadow-[0_30px_90px_rgba(58,36,24,0.18)]">
            <SmartImage
              src={birthdayMemories[0].src}
              alt={birthdayMemories[0].title}
              fill
              variant="featured"
              sizes="(max-width: 768px) 100vw, 55vw"
              className="object-cover"
            />
          </div>
          <div className="rounded-[1.25rem] border border-[#c9a84c]/20 bg-white/55 p-6 text-left">
            <h3 className="font-playfair text-3xl font-bold text-[#3a2418]">
              {birthdayMemories[0].title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-[#7a5d4f]">
              {birthdayMemories[0].caption}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {birthdayMemories.slice(1).map((memory) => (
                <div key={memory.title} className="overflow-hidden rounded-xl border border-[#c9a84c]/15 bg-white/70">
                  <div className="relative aspect-[4/3]">
                    <SmartImage
                      src={memory.src}
                      alt={memory.title}
                      fill
                      variant="thumbnail"
                      sizes="160px"
                      className="object-cover"
                    />
                  </div>
                  <p className="px-3 py-2 text-xs font-semibold text-[#6c4938]">
                    {memory.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SceneSurface>
  );
}

function LetterScene({ lines }: { lines: string[] }) {
  return (
    <SceneSurface className="bg-[#fbf0e7]">
      <div className="mx-auto max-w-2xl rounded-[1.25rem] border border-[#c9a84c]/20 bg-[#fffdf8] p-7 text-left shadow-[0_30px_100px_rgba(58,36,24,0.12)] sm:p-10">
        <Mail className="h-8 w-8 text-[#9c7030]" />
        <div className="mt-6 space-y-4">
          {lines.map((line) => (
            <p key={line} className="luxury-serif text-xl leading-relaxed text-[#3a2418]">
              {line}
            </p>
          ))}
        </div>
      </div>
    </SceneSurface>
  );
}

function VideoScene() {
  return (
    <SceneSurface className="bg-[#211412] text-[#fff8ef]">
      <div className="mx-auto max-w-3xl">
        <div className="relative aspect-video overflow-hidden rounded-[1.25rem] border border-[#e6c46f]/25 bg-gradient-to-br from-[#3a2418] to-[#120c0b] shadow-[0_30px_100px_rgba(0,0,0,0.35)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(230,196,111,0.25),transparent_48%)]" />
          <button
            type="button"
            className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#e6c46f] text-[#211412] shadow-[0_0_60px_rgba(230,196,111,0.35)]"
            aria-label="Play birthday video preview"
          >
            <Play className="ml-1 h-8 w-8" fill="currentColor" />
          </button>
          <span className="absolute bottom-4 right-4 rounded bg-black/45 px-2 py-1 text-xs text-white/70">
            01:48
          </span>
        </div>
        <p className="mt-6 text-sm uppercase tracking-[0.28em] text-[#e6c46f]">
          {birthdayVideoTitle({ name: "Emma", from: "Daniel", relationship: "Partner" })}
        </p>
      </div>
    </SceneSurface>
  );
}

function WishesScene() {
  return (
    <SceneSurface className="bg-[#fff8ef]">
      <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2">
        {birthdayWishes.map((wish, index) => (
          <motion.div
            key={wish}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.12 }}
            className="rounded-[1.25rem] border border-[#c9a84c]/20 bg-white/65 p-5 text-left shadow-[0_18px_55px_rgba(58,36,24,0.08)]"
          >
            <Heart className="h-5 w-5 text-[#d9879b]" />
            <p className="mt-4 text-base leading-relaxed text-[#6c4938]">{wish}</p>
          </motion.div>
        ))}
      </div>
    </SceneSurface>
  );
}

function FinalScene({ name }: { name: string }) {
  return (
    <SceneSurface className="bg-[#120c0b] text-[#fff8ef]">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {Array.from({ length: 24 }, (_, index) => (
          <motion.span
            key={index}
            className="absolute h-2 w-1.5 rounded-full"
            style={{
              left: `${(index * 41) % 100}%`,
              top: "-4%",
              background: ["#e6c46f", "#d9879b", "#fff8ef", "#b9854d"][index % 4],
            }}
            animate={{ y: 700, opacity: [0, 0.9, 0], rotate: 220 }}
            transition={{ duration: 3.4, delay: (index % 8) * 0.12, ease: "easeOut" }}
          />
        ))}
      </div>
      <div className="mx-auto max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#e6c46f]">
          Today is yours
        </p>
        <h3 className="mt-5 font-playfair text-5xl font-extrabold leading-tight text-[#fff8ef] sm:text-7xl">
          Happy Birthday, {name}
        </h3>
        <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-[#d9c6ad]">
          The gift settles into a page they can revisit, share, and keep.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="#packages"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#e6c46f] px-6 py-3 text-sm font-semibold text-[#17120a]"
          >
            Create Your Own <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </SceneSurface>
  );
}

