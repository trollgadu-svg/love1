"use client";

import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { X, Play, Sparkles, CakeSlice, CalendarHeart, Gem } from "lucide-react";
import { useAnalytics } from "@/modules/relationship/hooks/useAnalytics";
import { onDemoOpenRequest } from "../utils/demoBus";

type DemoId = "birthday" | "anniversary" | "proposal";

const BirthdayDemo = lazy(() => import("./BirthdayDemo"));
const AnniversaryDemo = lazy(() => import("./AnniversaryDemo"));
const ProposalDemo = lazy(() => import("./ProposalDemo"));

const DEMO_META: Record<
  DemoId,
  { label: string; accent: string; description: string; url: string }
> = {
  birthday: {
    label: "Birthday",
    accent: "#E8796B",
    description: "Countdown · photos · message · celebration",
    url: "/birthday-surprise",
  },
  anniversary: {
    label: "Anniversary",
    accent: "#C9A84C",
    description: "Story · timeline · letter · still choosing you",
    url: "/anniversary-surprise",
  },
  proposal: {
    label: "Proposal",
    accent: "#D8C49A",
    description: "Memories · letter · the question · yes",
    url: "/proposal-surprise",
  },
};

function DemoLoading({ accent }: { accent: string }) {
  return (
    <div className="flex h-full min-h-[380px] w-full items-center justify-center bg-[#0B0710] sm:min-h-[460px]" role="status" aria-live="polite">
      <motion.div
        aria-hidden="true"
        className="h-12 w-12 rounded-full border-2 border-white/10"
        style={{ borderTopColor: accent }}
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}

export default function SurpriseLab() {
  const [active, setActive] = useState<DemoId | null>(null);
  const reduce = useReducedMotion();
  const { track } = useAnalytics();

  const startDemo = useCallback(
    (id: DemoId) => {
      setActive(id);
      track({ name: `${id}_demo_started`, category: "engagement", label: "surprise_lab" });
    },
    [track]
  );

  const closeDemo = useCallback(() => setActive(null), []);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDemo();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, closeDemo]);

  useEffect(() => {
    const unsub = onDemoOpenRequest((id) => {
      setActive(id);
      track({ name: `${id}_demo_started`, category: "engagement", label: "surprise_lab" });
    });
    return unsub;
  }, [track]);

  return (
    <section id="lab" className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-28" aria-label="Live surprise lab demo">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#C9A84C]">
            The Live Surprise Lab
          </p>
          <h2 className="mt-4 font-playfair text-4xl font-bold tracking-tight text-[#F4EFE6] sm:text-5xl">
            Don&apos;t just imagine it. Open it.
          </h2>
          <p className="luxury-serif mx-auto mt-5 max-w-xl text-lg text-[#A0927E]">
            A real LoveVerse surprise you can play with — pick an experience below, then open, reveal and replay it. Exactly as your person will.
          </p>
        </div>

        <motion.div
          initial={reduce ? undefined : { opacity: 0, y: 40 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-14 max-w-4xl"
        >
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0B0710] shadow-[0_40px_120px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E8796B]/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#F6C15C]/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#8BBFA0]/70" />
              </div>
              <div className="flex min-w-0 flex-1 items-center justify-center">
                <div className="max-w-full truncate rounded-full bg-white/5 px-4 py-1 text-xs text-white/40">
                  {active ? `loveverse.app/u/our-${active}-moment` : "loveverse.app/u/choose"}
                </div>
              </div>
              <button
                type="button"
                onClick={closeDemo}
                aria-label="Close demo and choose another experience"
                className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                  active
                    ? "border-white/15 text-white/70 hover:border-white/40 hover:text-white"
                    : "pointer-events-none border-white/5 text-white/20"
                }`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="min-h-[560px] sm:min-h-[600px]">
              {active === null ? (
                <DemoChooser startDemo={startDemo} />
              ) : (
                <DemoStage active={active} onClose={closeDemo} />
              )}
            </div>
          </div>
          <p className="mt-5 text-center text-xs text-white/35">
            Each demo runs without audio unless you add your song — nothing ever plays on its own.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function DemoChooser({ startDemo }: { startDemo: (id: DemoId) => void }) {
  return (
    <div className="flex min-h-[560px] flex-col items-center justify-center px-6 py-14 text-center sm:min-h-[600px]">
      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C9A84C]/30 bg-[#C9A84C]/10">
        <Play className="h-7 w-7 text-[#C9A84C]" />
      </div>
      <h3 className="mt-6 text-2xl font-bold text-[#F4EFE6] sm:text-3xl">
        Choose an experience to open
      </h3>
      <p className="mt-3 max-w-md text-sm text-[#A0927E]">
        Each one is a real LoveVerse flow — different scenes, pacing and finale. Play, pause or skip through it.
      </p>
      <div className="mt-10 grid w-full max-w-md gap-3">
        {(Object.keys(DEMO_META) as DemoId[]).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => startDemo(id)}
            className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-left transition-all hover:border-white/25 hover:bg-white/[0.06]"
          >
            <span className="flex items-center gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: `${DEMO_META[id].accent}1a` }}>
                {id === "birthday" ? (
                  <CakeSlice className="h-5 w-5" style={{ color: DEMO_META[id].accent }} />
                ) : id === "anniversary" ? (
                  <CalendarHeart className="h-5 w-5" style={{ color: DEMO_META[id].accent }} />
                ) : (
                  <Gem className="h-5 w-5" style={{ color: DEMO_META[id].accent }} />
                )}
              </span>
              <span className="text-left">
                <span className="block text-sm font-semibold text-[#F4EFE6]">{DEMO_META[id].label}</span>
                <span className="block text-xs text-[#A0927E]">{DEMO_META[id].description}</span>
              </span>
            </span>
            <Play className="h-4 w-4 text-white/30 transition-colors group-hover:text-white" />
          </button>
        ))}
      </div>
    </div>
  );
}

function DemoStage({ active, onClose }: { active: DemoId; onClose: () => void }) {
  const accent = DEMO_META[active].accent;
  return (
    <div className="relative">
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="shrink-0 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em]"
            style={{ background: `${accent}1f`, color: accent }}
          >
            {DEMO_META[active].label}
          </span>
          <Link
            href={DEMO_META[active].url}
            className="hidden truncate text-[11px] text-white/40 underline-offset-2 hover:text-white/70 hover:underline sm:block"
          >
            Explore {DEMO_META[active].label} Surprise →
          </Link>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[11px] font-medium text-white/60 transition-colors hover:border-white/35 hover:text-white"
        >
          <Sparkles className="h-3 w-3" />
          Choose Experience
        </button>
      </div>

      <Suspense fallback={<DemoLoading accent={accent} />}>
        {active === "birthday" && <BirthdayDemo />}
        {active === "anniversary" && <AnniversaryDemo />}
        {active === "proposal" && <ProposalDemo />}
      </Suspense>
    </div>
  );
}