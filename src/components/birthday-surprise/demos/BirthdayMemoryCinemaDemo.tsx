"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Film, Heart, Pause, Sparkles } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { DemoShell } from "@/modules/demo-engine/DemoShell";
import { useDemoExperience } from "@/modules/demo-engine/useDemoExperience";
import type { DemoExperienceProps, DemoStepDef } from "@/modules/demo-engine/types";
import { birthdayMemories } from "./birthdayDemoData";

const steps: DemoStepDef[] = [
  { id: "black", label: "Opening", durationMs: 3000 },
  { id: "chapter-one", label: "Chapter 01", durationMs: 3600 },
  { id: "chapter-two", label: "Favorite moments", durationMs: 4400 },
  { id: "chapter-three", label: "What we love", durationMs: 4200 },
  { id: "chapter-four", label: "One more thing", durationMs: 3600 },
  { id: "finale", label: "Happy birthday", durationMs: 6000 },
];

const accent = "#f0b35a";

export default function BirthdayMemoryCinemaDemo({
  personalization,
  onClose,
  onTryAnother,
  onCompleted,
}: DemoExperienceProps) {
  const reduce = useReducedMotion() ?? false;
  const controller = useDemoExperience(steps, !reduce, onCompleted);

  return (
    <DemoShell
      title="The Memory Cinema"
      category="birthday"
      accent={accent}
      steps={steps}
      controller={controller}
      onClose={onClose}
      onTryAnother={onTryAnother}
    >
      <CinemaScene index={controller.index} name={personalization.name} from={personalization.from} />
    </DemoShell>
  );
}

function CinemaFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex h-full min-h-[560px] flex-col justify-center overflow-hidden bg-[#120915] px-5 py-8 text-[#fff7ee] sm:min-h-[620px] sm:px-8">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-10 bg-black" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-10 bg-black" />
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f0b35a]/10 blur-[100px]" />
      <div className="relative z-10 mx-auto w-full max-w-6xl">{children}</div>
    </div>
  );
}

function CinemaScene({ index, name, from }: { index: number; name: string; from: string }) {
  switch (index) {
    case 0:
      return (
        <CinemaFrame>
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2 }}
              className="mx-auto h-px w-28 bg-gradient-to-r from-transparent via-[#f0b35a] to-transparent"
            />
            <p className="mt-8 text-sm uppercase tracking-[0.32em] text-[#f0b35a]">
              Tonight, we are celebrating someone extraordinary.
            </p>
            <h3 className="mt-7 font-playfair text-4xl font-semibold leading-tight text-[#fff7ee] sm:text-6xl">
              A birthday film for {name}
            </h3>
          </div>
        </CinemaFrame>
      );
    case 1:
      return (
        <CinemaFrame>
          <div className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <ChapterLabel chapter="Chapter 01" title="The Day You Came Into Our Lives" />
            <div className="relative aspect-[16/10] overflow-hidden rounded-[1rem] border border-[#f0b35a]/18 bg-black shadow-[0_30px_110px_rgba(0,0,0,0.45)]">
              <SmartImage
                src="/og/birthday-messages-for-girlfriend-og.jpg"
                alt="Warm birthday memory"
                fill
                variant="featured"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25" />
              <p className="absolute bottom-5 left-5 max-w-md text-sm leading-relaxed text-white/82">
                June 14, 2021. The rainy evening when everyone still remembers your laugh first.
              </p>
            </div>
          </div>
        </CinemaFrame>
      );
    case 2:
      return (
        <CinemaFrame>
          <ChapterLabel chapter="Chapter 02" title="Our Favorite Moments" centered />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {birthdayMemories.map((memory, memoryIndex) => (
              <motion.div
                key={memory.title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: memoryIndex * 0.12 }}
                className="group overflow-hidden rounded-[1rem] border border-white/10 bg-white/[0.04]"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <SmartImage
                    src={memory.src}
                    alt={memory.title}
                    fill
                    variant="card"
                    sizes="(max-width: 768px) 100vw, 30vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-playfair text-xl font-semibold text-[#fff7ee]">{memory.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#c8ada6]">{memory.caption}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </CinemaFrame>
      );
    case 3:
      return (
        <CinemaFrame>
          <div className="mx-auto max-w-4xl text-center">
            <ChapterLabel chapter="Chapter 03" title="Things We Love About You" centered />
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {["Your timing", "Your kindness", "Your impossible laugh"].map((line, lineIndex) => (
                <motion.div
                  key={line}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: lineIndex * 0.18 }}
                  className="rounded-[1rem] border border-[#f0b35a]/18 bg-black/30 px-5 py-8"
                >
                  <Heart className="mx-auto h-5 w-5 text-[#f0b35a]" />
                  <p className="mt-5 font-playfair text-2xl font-semibold text-[#fff7ee]">{line}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </CinemaFrame>
      );
    case 4:
      return (
        <CinemaFrame>
          <div className="mx-auto max-w-2xl text-center">
            <Pause className="mx-auto h-8 w-8 text-[#f0b35a]/80" />
            <p className="mt-7 text-[11px] uppercase tracking-[0.36em] text-[#f0b35a]">
              Chapter 04
            </p>
            <h3 className="mt-5 font-playfair text-5xl font-semibold leading-tight text-[#fff7ee] sm:text-7xl">
              One more thing...
            </h3>
            <p className="mt-6 text-base leading-relaxed text-[#c8ada6]">
              {from} saved the quietest line for the end.
            </p>
          </div>
        </CinemaFrame>
      );
    default:
      return (
        <CinemaFrame>
          <div className="mx-auto max-w-3xl text-center">
            <Sparkles className="mx-auto h-10 w-10 text-[#f0b35a]" />
            <p className="mt-8 text-[11px] uppercase tracking-[0.36em] text-[#f0b35a]">
              Final scene
            </p>
            <h3 className="mt-5 font-playfair text-5xl font-extrabold leading-tight text-[#fff7ee] sm:text-7xl">
              Happy Birthday, {name}.
            </h3>
            <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-[#c8ada6]">
              Roll credits on another year of being loved this loudly.
            </p>
            <Link
              href="#packages"
              className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f0b35a] px-6 py-3 text-sm font-semibold text-[#170d11]"
            >
              Create Your Own <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </CinemaFrame>
      );
  }
}

function ChapterLabel({
  chapter,
  title,
  centered,
}: {
  chapter: string;
  title: string;
  centered?: boolean;
}) {
  return (
    <div className={centered ? "text-center" : ""}>
      <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.32em] text-[#f0b35a]">
        <Film className="h-4 w-4" />
        {chapter}
      </span>
      <h3 className="mt-4 font-playfair text-4xl font-bold leading-tight text-[#fff7ee] sm:text-5xl">
        {title}
      </h3>
    </div>
  );
}

