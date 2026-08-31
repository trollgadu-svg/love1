"use client";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, Diamond, Mail, Sparkles } from "lucide-react";
import DemoChrome from "./DemoChrome";
import { useProposalExperience } from "../hooks/useProposalExperience";

const LINES_ONE = [
  "I've written this letter a hundred times in my head.",
  "Each time you appeared before I could finish a sentence.",
  "So I stopped planning what to say,",
  "and decided only that I needed to say it.",
];

const LINES_TWO = [
  "I don't want to leave this in the quiet.",
  "I want to say it out loud, to you, in front of everyone who matters.",
];

const TOTAL = 5; // envelope, letter 1, keep reading, the question, celebration

export default function SecretLetterDemo({ onClose }: { onClose: () => void }) {
  const reduce = useReducedMotion();
  const { index, playing, progress, toggle, next, goTo } = useProposalExperience({
    total: TOTAL,
    stepMs: 4200,
  });

  return (
    <DemoChrome
      label="The Secret Letter"
      step={index}
      total={TOTAL}
      progress={progress}
      playing={playing}
      onToggle={toggle}
      onRestart={() => goTo(0)}
      onClose={onClose}
    >
      <div className="min-h-[320px]">
        <AnimatePresence mode="wait">
          {/* sealed envelope */}
          {index === 0 && (
            <Scene key="sealed" center>
              <div className="relative flex h-40 w-64 items-center justify-center">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#3a1b2a] to-[#1d0d16] shadow-[0_18px_50px_rgba(0,0,0,0.5)]" />
                <div className="absolute inset-x-0 top-0 h-0 w-0 border-b-[70px] border-l-[128px] border-r-[128px] border-b-[#2a1320] border-l-transparent border-r-transparent" />
                <span className="relative flex h-14 w-14 items-center justify-center rounded-full wax-seal text-[#f6eee7]">
                  <Mail className="h-6 w-6" />
                </span>
              </div>
              <p className="mt-6 text-sm uppercase tracking-[0.28em] text-[#8f8271]">
                You have one private message
              </p>
              <button
                onClick={toggle}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#5d2333] px-7 py-3 text-sm font-semibold text-[#f6eee7] transition-colors hover:bg-[#7a3050]"
              >
                Open <ArrowRight className="h-4 w-4" />
              </button>
            </Scene>
          )}

          {/* letter one */}
          {index === 1 && (
            <Scene key="letter-one" center>
              <PaperCard lines={LINES_ONE} />
              <button
                onClick={next}
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#5d2333]/40 px-6 py-2.5 text-sm font-medium text-[#7a3050]"
              >
                Keep reading… <ArrowRight className="h-4 w-4" />
              </button>
            </Scene>
          )}

          {/* letter two — dark */}
          {index === 2 && (
            <Scene key="letter-two" center dark>
              <PaperCard lines={LINES_TWO} dark />
              <button
                onClick={next}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#5d2333] px-6 py-2.5 text-sm font-medium text-[#f6eee7]"
              >
                One final question <ArrowRight className="h-4 w-4" />
              </button>
            </Scene>
          )}

          {/* spotlight question */}
          {index === 3 && (
            <Scene key="spotlight" center spotlight>
              <motion.span
                animate={reduce ? {} : { scale: [1, 1.08, 1] }}
                transition={{ duration: 2.4, repeat: Infinity }}
                className="flex h-20 w-20 items-center justify-center rounded-full bg-[#c9a84c]/15 text-[#e6cc8a]"
              >
                <Diamond className="h-9 w-9" />
              </motion.span>
              <h3 className="mt-6 text-3xl font-bold text-[#f4efe6] sm:text-4xl">Will You Marry Me?</h3>
              <p className="mt-3 max-w-md text-center text-[#c9bda9]">
                Everything I wrote — this is what it was all leading to.
              </p>
              <button
                onClick={() => goTo(TOTAL - 1)}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#c9a84c] to-[#a5792f] px-8 py-3 text-sm font-semibold text-[#17120a]"
              >
                <Sparkles className="h-4 w-4" /> Say Yes
              </button>
            </Scene>
          )}

          {/* celebration */}
          {index === TOTAL - 1 && (
            <Scene key="celebration" center>
              <div className="relative flex flex-col items-center">
                <RingGlow reduce={reduce} />
                <h3 className="text-3xl font-bold text-[#f4efe6] sm:text-4xl">It&apos;s a yes.</h3>
                <p className="mt-3 max-w-md text-center text-[#a0927e]">
                  Your real letter — sealed, folded, and delivered — can end exactly this way.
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
    </DemoChrome>
  );
}

function Scene({
  children,
  center,
  dark,
  spotlight,
}: {
  children: React.ReactNode;
  center?: boolean;
  dark?: boolean;
  spotlight?: boolean;
}) {
  let wrap = "min-h-[320px] flex flex-col items-center";
  if (dark) wrap = "min-h-[320px] flex p-2 rounded-2xl bg-[#160b11]";
  if (spotlight) wrap = "relative min-h-[320px] flex flex-col items-center justify-center overflow-hidden rounded-2xl bg-black/80 p-6";
  const inner = `relative z-10 flex flex-col items-center text-center ${center ? "w-full" : ""}`;
  return (
    <div className={wrap}>
      {spotlight && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 42%, rgba(230,204,138,0.16) 0%, transparent 55%)",
          }}
        />
      )}
      <div className={inner}>{children}</div>
    </div>
  );
}

function PaperCard({ lines, dark }: { lines: string[]; dark?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-md rounded-xl p-6 pt-10 shadow-xl sm:p-7 sm:pt-12"
      style={{
        background: dark ? "linear-gradient(135deg,#2a1320,#1d0d16)" : "linear-gradient(135deg,#fbf5ec,#f1e6d6)",
      }}
    >
      <div className="absolute right-5 top-5 h-10 w-10 rounded-full bg-[#c9a84c]/30" aria-hidden="true" />
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={
          "mb-4 text-center text-[11px] uppercase tracking-[0.28em] " +
          (dark ? "text-[#e6cc8a]" : "text-[#8b3a5a]")
        }
      >
        My love,
      </motion.div>
      <div className="flex flex-col gap-3">
        {lines.map((line, i) => (
          <motion.p
            key={line}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.4, duration: 0.5 }}
            className={
              dark
                ? "luxury-serif text-lg italic leading-relaxed text-[#f1dfd2]"
                : "luxury-serif text-lg italic leading-relaxed text-[#3a2218]"
            }
          >
            {line}
          </motion.p>
        ))}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 + lines.length * 0.4 }}
          className={
            "mt-3 text-[11px] uppercase tracking-[0.25em] " +
            (dark ? "text-[#e6cc8a]" : "text-[#8b3a5a]")
          }
        >
          — yours, always
        </motion.p>
      </div>
    </motion.div>
  );
}

function RingGlow({ reduce }: { reduce: boolean | null }) {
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
