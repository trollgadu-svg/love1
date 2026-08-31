"use client";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, Camera, Heart, Sparkles, Diamond, Check } from "lucide-react";
import DemoChrome from "./DemoChrome";
import { useProposalExperience } from "../hooks/useProposalExperience";

const MEMORIES = [
  { step: "01", title: "The first time I saw you", text: "A crowded room that went quiet for a second. I still replay the way you looked before you knew I was looking." },
  { step: "02", title: "Our first photo together", text: "Both of us smiling too wide, not knowing yet. That camera caught the start of everything." },
  { step: "03", title: "The milestone that mattered", text: "The day we stopped planning trips and started planning us." },
  { step: "04", title: "My favorite memory", text: "The one I keep close — the laugh I'd give anything to hear again, and again." },
  { step: "05", title: "A message from the future", text: "If I could send you a note from the life I want to build with you, it would say: wait for the next screen." },
];

const TOTAL = MEMORIES.length + 4; // intro + 5 memories + the ask + celebration

export default function MemoryJourneyDemo({ onClose }: { onClose: () => void }) {
  const reduce = useReducedMotion();
  const { index, playing, progress, toggle, next, goTo } = useProposalExperience({
    total: TOTAL,
    stepMs: 3600,
  });

  const memoryIndex = index >= 1 && index <= MEMORIES.length ? index - 1 : -1;

  return (
    <DemoChrome
      label="The Memory Journey"
      step={index}
      total={TOTAL}
      progress={progress}
      playing={playing}
      onToggle={toggle}
      onRestart={() => goTo(0)}
      onClose={onClose}
    >
      <div className="min-h-[300px]">
        <AnimatePresence mode="wait">
          {/* intro */}
          {index === 0 && (
            <Scene key="intro">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#c9a84c]/15 text-[#e6cc8a]">
                <Heart className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-2xl font-semibold text-[#f4efe6] sm:text-3xl">The Memory Journey</h3>
              <p className="mt-3 max-w-md text-center text-[#a0927e]">
                A story that starts where you did — and ends with the only question that mattered.
              </p>
              <BeginButton onClick={toggle}>Begin their story</BeginButton>
            </Scene>
          )}

          {/* memories */}
          {memoryIndex >= 0 && (
            <Scene key={`memory-${memoryIndex}`}>
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#c9a84c]/15 text-[#e6cc8a]">
                {memoryIndex === 1 ? <Camera className="h-6 w-6" /> : <Sparkles className="h-6 w-6" />}
              </span>
              <p className="mt-5 text-[11px] uppercase tracking-[0.28em] text-[#c9a84c]">
                {MEMORIES[memoryIndex].step}
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-[#f4efe6] sm:text-3xl">
                {MEMORIES[memoryIndex].title}
              </h3>
              <p className="mt-4 max-w-md text-center leading-relaxed text-[#a0927e]">
                {MEMORIES[memoryIndex].text}
              </p>
              <button
                onClick={next}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#c9a84c]/30 px-5 py-2.5 text-sm font-medium text-[#e6cc8a] transition-colors hover:bg-[#c9a84c]/10"
              >
                Continue <ArrowRight className="h-4 w-4" />
              </button>
            </Scene>
          )}

          {/* the ask */}
          {index === MEMORIES.length + 1 && (
            <Scene key="ask" dark>
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#c9a84c]/15 text-[#e6cc8a]">
                <Diamond className="h-7 w-7" />
              </span>
              <p className="mt-5 text-[11px] uppercase tracking-[0.28em] text-[#c9a84c]">
                There&apos;s one more thing…
              </p>
              <h3 className="mt-3 text-3xl font-bold text-[#f4efe6] sm:text-4xl">Will you marry me?</h3>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={() => goTo(TOTAL - 1)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#c9a84c] to-[#a5792f] px-7 py-3 text-sm font-semibold text-[#17120a]"
                >
                  <Check className="h-4 w-4" /> Yes
                </button>
                <button
                  onClick={() => goTo(TOTAL - 1)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#c9a84c]/40 px-7 py-3 text-sm font-semibold text-[#e6cc8a]"
                >
                  I Will
                </button>
              </div>
            </Scene>
          )}

          {/* celebration */}
          {index === TOTAL - 1 && (
            <Scene key="celebration">
              <div className="relative flex flex-col items-center">
                <ParticleBurst reduce={reduce} />
                <span className="flex h-24 w-24 items-center justify-center rounded-full bg-[#c9a84c]/15 text-[#e6cc8a]">
                  <Diamond className="h-10 w-10" />
                </span>
                <h3 className="mt-6 text-3xl font-bold text-[#f4efe6] sm:text-4xl">They said yes.</h3>
                <p className="mt-3 max-w-md text-center text-[#a0927e]">
                  Now imagine this, built with your real photos, your real words, and the moment you choose.
                </p>
                <a
                  href="#pricing"
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#c9a84c] to-[#a5792f] px-7 py-3 text-sm font-semibold text-[#17120a]"
                >
                  Create This Proposal <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </Scene>
          )}
        </AnimatePresence>
      </div>
    </DemoChrome>
  );
}

function Scene({
  children,
  dark,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`flex min-h-[300px] flex-col items-center justify-center text-center ${dark ? "rounded-2xl bg-black/30 p-6" : ""}`}
    >
      {children}
    </motion.div>
  );
}

function BeginButton({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#c9a84c] to-[#a5792f] px-7 py-3 text-sm font-semibold text-[#17120a]"
    >
      {children}
    </button>
  );
}

function ParticleBurst({ reduce }: { reduce: boolean | null }) {
  if (reduce) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {Array.from({ length: 16 }).map((_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.2, 0.4],
            x: Math.cos((i / 16) * Math.PI * 2) * (70 + (i % 5) * 16),
            y: Math.sin((i / 16) * Math.PI * 2) * (70 + (i % 5) * 16),
          }}
          transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.14 }}
          className="absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-[#e6cc8a]"
        />
      ))}
    </div>
  );
}
