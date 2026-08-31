"use client";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, Diamond, Moon, Sparkles } from "lucide-react";
import DemoChrome from "./DemoChrome";
import { useProposalExperience } from "../hooks/useProposalExperience";

const CARDS = [
  { title: "Our First Date", text: "You made me laugh before the coffee arrived. I decided that night I wanted a hundred more like it." },
  { title: "Our Favorite Place", text: "The one spot we can't stop returning to. The view never changes; somehow we always do." },
  { title: "The Day I Knew", text: "No grand signal. You just turned around, and it was suddenly obvious." },
  { title: "What I Love About You", text: "The way you listen. The way you love people I love. The way you are exactly you at 2am." },
  { title: "Our Future", text: "I keep picturing it. Older, still us, still laughing at the same jokes." },
];

const TOTAL = CARDS.length + 5; // intro + 5 cards + somewhere + everywhere + question + celebration

export default function MidnightProposalDemo({ onClose }: { onClose: () => void }) {
  const reduce = useReducedMotion();
  const { index, playing, progress, toggle, next, prev, goTo } = useProposalExperience({
    total: TOTAL,
    stepMs: 4000,
  });

  const cardIndex = index >= 1 && index <= CARDS.length ? index - 1 : -1;

  return (
    <DemoChrome
      label="The Midnight Proposal"
      step={index}
      total={TOTAL}
      progress={progress}
      playing={playing}
      onToggle={toggle}
      onRestart={() => goTo(0)}
      onClose={onClose}
    >
      <div className="relative min-h-[330px] overflow-hidden rounded-2xl bg-gradient-to-b from-[#05070d] to-[#0a0f1c]">
        <StarField reduce={reduce} />
        {/* moonlight */}
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-40 w-72 -translate-x-1/2 rounded-full bg-[#3b4d7a]/30 blur-[60px]" />

        <div className="relative z-10 flex min-h-[330px] flex-col items-center justify-center px-5 py-8">
          <AnimatePresence mode="wait">
            {/* intro */}
            {index === 0 && (
              <Scene key="intro">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#3b4d7a]/30 text-[#aebfe0]">
                  <Moon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-2xl font-semibold text-[#ece5d8] sm:text-3xl">The Midnight Proposal</h3>
                <p className="mt-3 max-w-md text-center text-[#8d97ad]">
                  A quiet night, a low moon, and the places that made us.
                </p>
                <button
                  onClick={toggle}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#3b4d7a]/60 px-7 py-2.5 text-sm font-medium text-[#aebfe0] transition-colors hover:bg-[#3b4d7a]/20"
                >
                  <Sparkles className="h-4 w-4" /> Enter the night
                </button>
              </Scene>
            )}

            {/* memory cards */}
            {cardIndex >= 0 && (
              <Scene key={`card-${cardIndex}`}>
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#6f7ca0]">
                  Chapter {String(cardIndex + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-2xl font-bold text-[#ece5d8] sm:text-3xl">
                  {CARDS[cardIndex].title}
                </h3>
                <p className="mt-4 max-w-md text-center leading-relaxed text-[#8d97ad]">
                  {CARDS[cardIndex].text}
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <button
                    onClick={prev}
                    className="rounded-full border border-white/10 px-4 py-2 text-xs text-[#8d97ad] transition-colors hover:border-[#3b4d7a]/60 hover:text-[#aebfe0]"
                  >
                    Back
                  </button>
                  <button
                    onClick={next}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#3b4d7a]/60 px-5 py-2 text-xs font-medium text-[#e6e9f2] transition-colors hover:bg-[#3b4d7a]/80"
                  >
                    Next <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </Scene>
            )}
{/* somewhere */}
            {index === CARDS.length + 1 && (
              <Scene key="somewhere">
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#6f7ca0]">Final chapter</p>
                <h3 className="mt-4 text-3xl font-bold leading-snug text-[#ece5d8] sm:text-4xl">
                  There&apos;s somewhere I want to go with you.
                </h3>
                <button
                  onClick={next}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#3b4d7a]/60 px-7 py-2.5 text-sm font-medium text-[#aebfe0]"
                >
                  Where? <ArrowRight className="h-4 w-4" />
                </button>
              </Scene>
            )}

            {/* everywhere */}
            {index === CARDS.length + 2 && (
              <Scene key="everywhere">
                <h3 className="text-5xl font-bold text-[#ece5d8] sm:text-6xl">Everywhere.</h3>
                <p className="mt-4 max-w-sm text-center text-[#8d97ad]">
                  Every city, every quiet morning, every version of us still to come.
                </p>
                <button
                  onClick={next}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#c9a84c]/90 px-7 py-3 text-sm font-semibold text-[#14100a]"
                >
                  <Moon className="h-4 w-4" /> Ask the question
                </button>
              </Scene>
            )}

            {/* question */}
            {index === CARDS.length + 3 && (
              <Scene key="question">
                <motion.span
                  animate={reduce ? {} : { scale: [1, 1.08, 1] }}
                  transition={{ duration: 2.4, repeat: Infinity }}
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-[#c9a84c]/15 text-[#e6cc8a]"
                >
                  <Diamond className="h-9 w-9" />
                </motion.span>
                <h3 className="mt-6 text-3xl font-bold text-[#f4efe6] sm:text-5xl">Will you marry me?</h3>
                <button
                  onClick={() => goTo(TOTAL - 1)}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#c9a84c] to-[#a5792f] px-8 py-3 text-sm font-semibold text-[#17120a]"
                >
                  Yes, forever <ArrowRight className="h-4 w-4" />
                </button>
              </Scene>
            )}

            {/* celebration */}
            {index === TOTAL - 1 && (
              <Scene key="celebrate">
                <div className="relative flex flex-col items-center">
                  <RingGlowBLUE reduce={reduce} />
                  <span className="flex h-24 w-24 items-center justify-center rounded-full bg-[#c9a84c]/15 text-[#e6cc8a]">
                    <Diamond className="h-10 w-10" />
                  </span>
                  <h3 className="mt-6 text-3xl font-bold text-[#f4efe6] sm:text-4xl">Roll credits on this moment.</h3>
                  <p className="mt-3 max-w-md text-center text-[#8d97ad]">
                    This is the ending your real proposal can have — a moonlit reveal, held until you ask.
                  </p>
                  <a
                    href="#pricing"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#c9a84c] to-[#a5792f] px-7 py-3 text-sm font-semibold text-[#17120a]"
                  >
                    Create This Proposal <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </Scene>
            )}
          </AnimatePresence>
        </div>
      </div>
    </DemoChrome>
  );
}

function Scene({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="flex min-h-[300px] flex-col items-center justify-center text-center"
    >
      {children}
    </motion.div>
  );
}

function StarField({ reduce }: { reduce: boolean | null }) {
  if (reduce) return null;
  const stars = Array.from({ length: 40 });
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {stars.map((_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0.2 }}
          animate={{ opacity: [0.2, 0.9, 0.2] }}
          transition={{
            duration: 3 + (i % 4),
            repeat: Infinity,
            delay: (i % 10) * 0.4,
          }}
          className="absolute h-0.5 w-0.5 rounded-full bg-white/70"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 53) % 100}%`,
          }}
        />
      ))}
    </div>
  );
}

function RingGlowBLUE({ reduce }: { reduce: boolean | null }) {
  if (reduce) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <motion.div
        animate={{ opacity: [0.2, 0.7, 0.2], scale: [1, 1.2, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute left-1/2 top-6 h-40 w-40 -translate-x-1/2 rounded-full bg-[#c9a84c]/25 blur-[40px]"
      />
    </div>
  );
}