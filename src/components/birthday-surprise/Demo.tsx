"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { ComponentType } from "react";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Camera,
  ChevronRight,
  Clock,
  Gift,
  Heart,
  Mail,
  MessageCircleHeart,
  PartyPopper,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  Users,
  Video,
} from "lucide-react";

type DemoId = "romantic" | "family" | "midnight";
type DemoStepId = "gift" | "gallery" | "timeline" | "letter" | "video" | "finale";

type DemoStep = {
  id: DemoStepId;
  label: string;
  icon: ComponentType<{ className?: string }>;
};

type DemoTheme = {
  id: DemoId;
  name: string;
  eyebrow: string;
  concept: string;
  signature: string;
  headline: string;
  description: string;
  recipient: string;
  bestFor: string;
  visual: "cinema" | "wishWall" | "midnight";
  accent: string;
  accentSoft: string;
  bg: string;
  features: string[];
  gallery: string[];
  galleryTitle: string;
  timelineTitle: string;
  letterTitle: string;
  timeline: Array<{ label: string; text: string }>;
  letter: string;
  video: string;
  finale: string;
  orderHook: string;
};

const steps: DemoStep[] = [
  { id: "gift", label: "Reveal", icon: Gift },
  { id: "gallery", label: "Photos", icon: Camera },
  { id: "timeline", label: "Story", icon: Clock },
  { id: "letter", label: "Letter", icon: Mail },
  { id: "video", label: "Video", icon: Video },
  { id: "finale", label: "Finale", icon: PartyPopper },
];

const demoThemes: DemoTheme[] = [
  {
    id: "romantic",
    name: "Love Story Cinema",
    eyebrow: "For boyfriend, girlfriend, husband, or wife",
    concept: "A private birthday film",
    signature: "Opening credits, photo reels, a handwritten letter, and an emotional final scene.",
    headline: "Their birthday opens like a romantic short film.",
    description:
      "Designed for couples who want the page to feel premium, intimate, and impossible to confuse with a basic template.",
    recipient: "Aanya",
    bestFor: "Couples and long-distance birthdays",
    visual: "cinema",
    accent: "#F472B6",
    accentSoft: "rgba(244,114,182,0.18)",
    bg: "from-[#2A0F2A] via-[#180A1B] to-[#0B0710]",
    features: ["Movie-style intro", "Couple gallery", "Final love scene"],
    gallery: ["Opening shot", "Favorite trip", "That laugh", "End credits"],
    galleryTitle: "A photo reel that feels like cinema",
    timelineTitle: "A scene-by-scene love story",
    letterTitle: "Voiceover letter",
    timeline: [
      { label: "Scene 01", text: "The first hello becomes the opening credit." },
      { label: "Scene 02", text: "Favorite photos appear as warm cinematic frames." },
      { label: "Finale", text: "The letter and song close the film with emotion." },
    ],
    letter:
      "You make ordinary days feel warm, bright, and worth remembering. Today is my favorite excuse to show you how loved you are.",
    video: "A private message from you, ready to play at the perfect moment.",
    finale: "Happy Birthday, my favorite person.",
    orderHook: "Perfect when the buyer wants romance, tears, and a page that feels custom-made.",
  },
  {
    id: "family",
    name: "Family Wish Wall",
    eyebrow: "For parents, siblings, best friends, and groups",
    concept: "A surprise from everyone",
    signature: "Guest notes, memory tiles, voice-style wishes, and a warm celebration wall.",
    headline: "A joyful page where every loved one gets a moment.",
    description:
      "Built for families and friend groups who want one beautiful link filled with wishes, photos, and shared memories.",
    recipient: "Riya",
    bestFor: "Parents, siblings, friends, and group surprises",
    visual: "wishWall",
    accent: "#FBBF24",
    accentSoft: "rgba(251,191,36,0.18)",
    bg: "from-[#2A1D0A] via-[#1B1115] to-[#0B0710]",
    features: ["Guest wish cards", "Family memory wall", "Group video"],
    gallery: ["Mom's note", "Best friends", "Family cake", "Old photos"],
    galleryTitle: "A memory wall from their people",
    timelineTitle: "The celebration builds person by person",
    letterTitle: "A note from everyone",
    timeline: [
      { label: "Family", text: "A wall of wishes from the people who matter." },
      { label: "Friends", text: "Tiny messages that make the page feel alive." },
      { label: "Reveal", text: "One shared link, one big birthday moment." },
    ],
    letter:
      "Every person on this page has one thing in common: we are lucky to have you. Today, we wanted you to feel that all at once.",
    video: "A group video stitched into the surprise, right after the wishes.",
    finale: "A birthday full of people, memories, and love.",
    orderHook: "Perfect when many people want to contribute and the buyer wants it to feel organized and premium.",
  },
  {
    id: "midnight",
    name: "Midnight Unlock",
    eyebrow: "For the dramatic birthday reveal",
    concept: "A locked midnight gift",
    signature: "Countdown lock, secret chapters, gift unlock, music drop, and confetti burst.",
    headline: "A suspenseful birthday page that unlocks at midnight.",
    description:
      "Made for buyers who want the reveal to feel exciting before it even opens, especially for WhatsApp and long-distance surprises.",
    recipient: "Kabir",
    bestFor: "Midnight launches and high-impact reveals",
    visual: "midnight",
    accent: "#A78BFA",
    accentSoft: "rgba(167,139,250,0.18)",
    bg: "from-[#14113A] via-[#130B23] to-[#0B0710]",
    features: ["Countdown lock", "Secret gift reveal", "Confetti ending"],
    gallery: ["00:00", "Secret note", "Gift unlock", "Final wish"],
    galleryTitle: "Locked chapters that open one by one",
    timelineTitle: "Anticipation before the surprise",
    letterTitle: "Midnight message",
    timeline: [
      { label: "3 days", text: "The private link starts building anticipation." },
      { label: "00:00", text: "The page unlocks with your birthday message." },
      { label: "Finale", text: "Music, lights, and confetti finish the moment." },
    ],
    letter:
      "I waited for midnight because you deserve the first minute of this day to feel special. Open this slowly. Every screen is for you.",
    video: "A cinematic birthday clip appears after the countdown unlocks.",
    finale: "The clock hits midnight. Their whole screen celebrates.",
    orderHook: "Perfect when the buyer wants drama, countdown excitement, and an instant wow moment.",
  },
];

function nextStep(current: DemoStepId) {
  const index = steps.findIndex((step) => step.id === current);
  return steps[Math.min(index + 1, steps.length - 1)].id;
}

function DemoSelector({
  selected,
  onSelect,
}: {
  selected: DemoTheme;
  onSelect: (theme: DemoTheme) => void;
}) {
  return (
    <div className="grid gap-3 lg:grid-cols-3">
      {demoThemes.map((theme) => {
        const active = selected.id === theme.id;

        return (
          <button
            key={theme.id}
            type="button"
            onClick={() => onSelect(theme)}
            className={`group min-h-[156px] rounded-3xl border p-5 text-left transition-all ${
              active
                ? "border-white/25 bg-white/[0.1] shadow-[0_18px_60px_rgba(0,0,0,0.26)]"
                : "border-white/10 bg-white/[0.04] hover:border-white/20 hover:bg-white/[0.07]"
            }`}
            style={{
              boxShadow: active ? `0 18px 70px ${theme.accentSoft}` : undefined,
            }}
            aria-pressed={active}
          >
            <span
              className="inline-flex rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em]"
              style={{ background: theme.accentSoft, color: theme.accent }}
            >
              Demo {demoThemes.findIndex((item) => item.id === theme.id) + 1}
            </span>
            <h3 className="mt-4 font-playfair text-xl font-semibold text-white">
              {theme.name}
            </h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: theme.accent }}>
              {theme.concept}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/62">
              {theme.signature}
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-white/55">
              View concept
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </button>
        );
      })}
    </div>
  );
}

function StepButton({
  step,
  active,
  done,
  accent,
  onClick,
}: {
  step: DemoStep;
  active: boolean;
  done: boolean;
  accent: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-w-[72px] flex-1 flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-3 text-center transition hover:bg-white/[0.08] sm:min-w-0"
      aria-current={active ? "step" : undefined}
    >
      <span
        className="flex h-9 w-9 items-center justify-center rounded-full"
        style={{
          background: active || done ? accent : "rgba(255,255,255,0.08)",
          color: active || done ? "#120A12" : "rgba(255,255,255,0.64)",
        }}
      >
        <step.icon className="h-4 w-4" />
      </span>
      <span className="text-[11px] font-medium text-white/70">{step.label}</span>
    </button>
  );
}

function MiniPhoto({
  label,
  index,
  accent,
}: {
  label: string;
  index: number;
  accent: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="rounded-2xl bg-white/[0.08] p-2"
    >
      <div
        className="flex aspect-[4/3] items-center justify-center rounded-xl"
        style={{
          background: `linear-gradient(135deg, ${accent}, rgba(255,255,255,0.12))`,
        }}
      >
        <Heart className="h-5 w-5 fill-white/70 text-white/80" />
      </div>
      <p className="mt-2 truncate text-center text-[11px] font-medium text-white/65">
        {label}
      </p>
    </motion.div>
  );
}

function ConceptVisual({ theme }: { theme: DemoTheme }) {
  if (theme.visual === "cinema") {
    return (
      <div className="w-full max-w-md">
        <div className="rounded-[2rem] border border-white/12 bg-black/30 p-3 shadow-[0_24px_90px_rgba(0,0,0,0.35)]">
          <div className="overflow-hidden rounded-[1.55rem] border border-white/10 bg-[#120912]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/48">
                LoveVerse Cinema
              </span>
              <span className="rounded-full px-3 py-1 text-[10px] font-bold text-[#120A12]" style={{ background: theme.accent }}>
                Premiere
              </span>
            </div>
            <div className="relative flex aspect-video items-center justify-center bg-gradient-to-br from-pink-400/35 via-white/10 to-rose-950">
              <div className="absolute inset-x-0 top-0 grid grid-cols-10 gap-1 p-2 opacity-45">
                {Array.from({ length: 20 }).map((_, index) => (
                  <span key={index} className="h-2 rounded-sm bg-white/50" />
                ))}
              </div>
              <div className="relative text-center">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/62">
                  Starring
                </p>
                <p className="mt-2 font-playfair text-3xl font-bold text-white">
                  {theme.recipient}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 p-3">
              {["Intro", "Memories", "Finale"].map((item) => (
                <span key={item} className="rounded-xl bg-white/[0.06] px-3 py-2 text-center text-[11px] text-white/62">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (theme.visual === "wishWall") {
    return (
      <div className="grid w-full max-w-md grid-cols-2 gap-3 sm:grid-cols-3">
        {[
          ["Mom", "So proud of you"],
          ["Bestie", "Cake soon"],
          ["Brother", "Legend day"],
          ["Team", "You are loved"],
          ["Dad", "Blessings"],
          ["Cousins", "Party time"],
        ].map(([name, wish], index) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, y: 18, rotate: index % 2 === 0 ? -3 : 3 }}
            animate={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? -2 : 2 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
            className="rounded-2xl border border-white/10 bg-white/[0.08] p-3 text-left"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold text-[#120A12]" style={{ background: theme.accent }}>
                {name[0]}
              </span>
              <span className="truncate text-xs font-semibold text-white">{name}</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-white/62">{wish}</p>
          </motion.div>
        ))}
      </div>
    );
  }

  return (
    <div className="w-full max-w-md rounded-[2rem] border border-white/12 bg-black/30 p-4 text-center shadow-[0_24px_90px_rgba(0,0,0,0.35)]">
      <div className="rounded-[1.5rem] bg-white/[0.06] p-5">
        <p className="text-[10px] font-bold uppercase tracking-[0.28em]" style={{ color: theme.accent }}>
          Unlocks at
        </p>
        <div className="mt-4 grid grid-cols-4 gap-2">
          {["00", "00", "00", "01"].map((item, index) => (
            <div key={`${item}-${index}`} className="rounded-2xl bg-black/30 px-2 py-4">
              <p className="font-playfair text-2xl font-bold text-white">{item}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.05] p-4">
          <Gift className="mx-auto h-9 w-9" style={{ color: theme.accent }} />
          <p className="mt-3 text-sm font-semibold text-white">Secret gift locked</p>
          <p className="mt-1 text-xs text-white/48">Countdown, reveal, music, then confetti.</p>
        </div>
      </div>
    </div>
  );
}

function DemoScene({
  theme,
  stepId,
  onNext,
  onReset,
}: {
  theme: DemoTheme;
  stepId: DemoStepId;
  onNext: () => void;
  onReset: () => void;
}) {
  const content = useMemo(() => {
    if (stepId === "gift") {
      return (
        <div className="flex min-h-[430px] flex-col items-center justify-center px-4 py-10 text-center sm:min-h-[500px]">
          <ConceptVisual theme={theme} />
          <p className="mt-7 text-[11px] font-bold uppercase tracking-[0.28em]" style={{ color: theme.accent }}>
            {theme.concept}
          </p>
          <h3 className="mt-3 max-w-xl font-playfair text-3xl font-bold leading-tight text-white sm:text-5xl">
            {theme.recipient}&apos;s birthday surprise is ready.
          </h3>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/62 sm:text-base">
            {theme.signature}
          </p>
        </div>
      );
    }

    if (stepId === "gallery") {
      return (
        <div className="min-h-[430px] px-4 py-7 sm:min-h-[500px] sm:px-8 sm:py-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.25em]" style={{ color: theme.accent }}>
                Photo chapter
              </p>
              <h3 className="mt-2 font-playfair text-2xl font-semibold text-white sm:text-3xl">
                {theme.galleryTitle}
              </h3>
            </div>
            <span className="w-fit rounded-full bg-white/[0.08] px-3 py-1 text-xs text-white/60">
              4 sample frames
            </span>
          </div>
          <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-4">
            {theme.gallery.map((item, index) => (
              <MiniPhoto key={item} label={item} index={index} accent={theme.accent} />
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4">
            <p className="text-sm leading-relaxed text-white/70">
              Real orders can replace every sample with their photos, captions, hidden notes, and favorite memories.
            </p>
          </div>
        </div>
      );
    }

    if (stepId === "timeline") {
      return (
        <div className="min-h-[430px] px-4 py-7 sm:min-h-[500px] sm:px-8 sm:py-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.25em]" style={{ color: theme.accent }}>
            Story flow
          </p>
          <h3 className="mt-2 font-playfair text-2xl font-semibold text-white sm:text-3xl">
            {theme.timelineTitle}
          </h3>
          <div className="mt-7 space-y-4">
            {theme.timeline.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="grid grid-cols-[auto_1fr] gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4"
              >
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-full text-xs font-bold text-[#120A12]"
                  style={{ background: theme.accent }}
                >
                  {index + 1}
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: theme.accent }}>
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-white/72">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      );
    }

    if (stepId === "letter") {
      return (
        <div className="flex min-h-[430px] items-center px-4 py-7 sm:min-h-[500px] sm:px-8 sm:py-10">
          <div className="w-full rounded-[2rem] border border-white/12 bg-[#FFF8F1] p-6 text-[#29151C] shadow-[0_28px_90px_rgba(0,0,0,0.26)] sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8F465C]">
                  {theme.letterTitle}
                </p>
                <h3 className="mt-2 font-playfair text-2xl font-bold">
                  Dear {theme.recipient},
                </h3>
              </div>
              <MessageCircleHeart className="h-8 w-8 text-[#8F465C]" />
            </div>
            <p className="luxury-serif mt-6 text-lg leading-relaxed text-[#4B2C33]">
              {theme.letter}
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {theme.features.map((item) => (
                <span key={item} className="rounded-full bg-[#8F465C]/10 px-3 py-1 text-xs font-medium text-[#8F465C]">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (stepId === "video") {
      return (
        <div className="flex min-h-[430px] flex-col items-center justify-center px-4 py-10 text-center sm:min-h-[500px]">
          <div className="relative flex aspect-video w-full max-w-xl items-center justify-center overflow-hidden rounded-[2rem] border border-white/12 bg-black/30">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12),transparent_58%)]" />
            <button
              type="button"
              onClick={onNext}
              className="relative flex h-20 w-20 items-center justify-center rounded-full text-[#120A12] shadow-[0_0_70px_rgba(255,255,255,0.2)] transition-transform hover:scale-105"
              style={{ background: theme.accent }}
              aria-label="Play video and continue"
            >
              <Play className="ml-1 h-8 w-8" fill="currentColor" />
            </button>
            <span className="absolute bottom-4 right-4 rounded-full bg-black/50 px-3 py-1 text-xs text-white/65">
              02:18
            </span>
          </div>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-white/68">
            {theme.video}
          </p>
        </div>
      );
    }

    return (
      <div className="relative flex min-h-[430px] flex-col items-center justify-center overflow-hidden px-4 py-10 text-center sm:min-h-[500px]">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {Array.from({ length: 28 }).map((_, index) => (
            <motion.span
              key={index}
              className="absolute h-2.5 w-1.5 rounded-sm"
              initial={{ opacity: 0, y: -20, rotate: 0 }}
              animate={{ opacity: [0, 1, 0], y: 520, rotate: 220 }}
              transition={{
                duration: 2.7 + (index % 4) * 0.25,
                delay: index * 0.05,
                repeat: Infinity,
                repeatDelay: 0.8,
              }}
              style={{
                left: `${(index * 41) % 100}%`,
                background: [theme.accent, "#FFFFFF", "#FBBF24", "#FB7185"][index % 4],
              }}
            />
          ))}
        </div>
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="relative flex h-24 w-24 items-center justify-center rounded-full"
          style={{ background: theme.accentSoft }}
        >
          <Heart className="h-12 w-12 fill-white text-white" />
        </motion.div>
        <h3 className="relative mt-7 max-w-xl font-playfair text-3xl font-bold leading-tight text-white sm:text-5xl">
          {theme.finale}
        </h3>
        <p className="relative mt-5 max-w-md text-sm leading-relaxed text-white/68 sm:text-base">
          This is the feeling people buy: a private page that makes their person stop, smile, and remember it.
          <span className="mt-3 block text-white/52">{theme.orderHook}</span>
        </p>
        <div className="relative mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#packages"
            className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-[#120A12] transition-transform hover:scale-105"
            style={{ background: theme.accent }}
          >
            Choose This Style
            <ArrowRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/[0.1]"
          >
            <RotateCcw className="h-4 w-4" />
            Replay
          </button>
        </div>
      </div>
    );
  }, [onNext, onReset, stepId, theme]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`${theme.id}-${stepId}`}
        initial={{ opacity: 0, y: 12, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -12, scale: 0.99 }}
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      >
        {content}
      </motion.div>
    </AnimatePresence>
  );
}

export default function Demo() {
  const [selected, setSelected] = useState<DemoTheme>(demoThemes[0]);
  const [stepId, setStepId] = useState<DemoStepId>("gift");
  const activeIndex = steps.findIndex((step) => step.id === stepId);

  const selectTheme = (theme: DemoTheme) => {
    setSelected(theme);
    setStepId("gift");
  };

  const goNext = () => {
    setStepId((current) => nextStep(current));
  };

  const reset = () => {
    setStepId("gift");
  };

  return (
    <section
      id="demo"
      className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-28 lg:py-32"
      aria-label="Three interactive birthday surprise demos"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-[420px] w-[min(900px,100vw)] -translate-x-1/2 rounded-full bg-[#E91E63]/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[380px] w-[min(560px,90vw)] rounded-full bg-[#A78BFA]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.75 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="editorial-subheading mb-4 text-pink-400">
            Three Birthday Demo Styles
          </p>
          <h2 className="font-playfair text-3xl font-bold leading-tight text-white sm:text-5xl">
            Three Demos, Three Completely Different Birthday Worlds
          </h2>
          <p className="luxury-serif mt-5 text-base text-white/70 sm:text-lg">
            Pick a concept and move through the reveal. Each one sells a different emotion: cinematic romance, everyone-together warmth, or midnight suspense.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.75, delay: 0.12 }}
          className="mt-10"
        >
          <DemoSelector selected={selected} onSelect={selectTheme} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.18 }}
          className="luxury-media-frame mt-8"
        >
          <div className={`relative overflow-hidden rounded-[calc(1.75rem-4px)] bg-gradient-to-br ${selected.bg}`}>
            <div className="glass-sweep" aria-hidden="true" />

            <div className="relative z-10 grid gap-0 lg:grid-cols-[0.88fr_1.12fr]">
              <aside className="border-b border-white/10 p-5 sm:p-7 lg:border-b-0 lg:border-r">
                <div className="flex flex-col gap-5">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.24em]" style={{ color: selected.accent }}>
                      {selected.eyebrow}
                    </p>
                    <h3 className="mt-3 font-playfair text-2xl font-bold leading-tight text-white sm:text-4xl">
                      {selected.headline}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-white/64 sm:text-base">
                      {selected.description}
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                    {selected.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-3">
                        <Star className="h-4 w-4 shrink-0" style={{ color: selected.accent }} />
                        <span className="text-sm font-medium text-white/72">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="flex items-center gap-3">
                      <Users className="h-5 w-5" style={{ color: selected.accent }} />
                      <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-white/42">Best for</p>
                        <p className="mt-1 text-sm font-medium text-white/75">{selected.bestFor}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </aside>

              <div className="min-w-0">
                <div className="border-b border-white/10 p-4 sm:p-5">
                  <div className="scrollbar-hide flex gap-2 overflow-x-auto pb-1">
                    {steps.map((step, index) => (
                      <StepButton
                        key={step.id}
                        step={step}
                        active={step.id === stepId}
                        done={index < activeIndex}
                        accent={selected.accent}
                        onClick={() => setStepId(step.id)}
                      />
                    ))}
                  </div>
                </div>

                <DemoScene theme={selected} stepId={stepId} onNext={goNext} onReset={reset} />

                {stepId !== "finale" && (
                  <div className="flex flex-col gap-3 border-t border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                    <p className="text-center text-xs text-white/45 sm:text-left">
                      Step {activeIndex + 1} of {steps.length}: {steps[activeIndex].label}
                    </p>
                    <button
                      type="button"
                      onClick={goNext}
                      className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-[#120A12] transition-transform hover:scale-[1.02]"
                      style={{ background: selected.accent }}
                    >
                      Continue Demo
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
