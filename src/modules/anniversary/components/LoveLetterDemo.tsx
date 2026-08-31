"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Mail, Play, Pause, RotateCcw, ArrowRight, Lock } from "lucide-react";
import { INSTAGRAM_URL } from "../data/config";

const LETTER_LINES = [
  "Dear you,",
  "I've started this letter a hundred times.",
  "Mostly because there's no right way to say what I feel.",
  "But I'll try, because it's our anniversary.",
  "Another year of you. Another year of us.",
  "Thank you for choosing me, quietly, every single day.",
  "This is our story so far — and I can't wait for the rest.",
  "Happy Anniversary, my love.",
];

export default function LoveLetterDemo() {
  const [phase, setPhase] = useState<"sealed" | "open">("sealed");
  const [visibleLines, setVisibleLines] = useState(1);
  const [playing, setPlaying] = useState(false);

  const openLetter = () => {
    setPhase("open");
    setVisibleLines(1);
  };

  const revealMore = () => {
    if (visibleLines < LETTER_LINES.length) setVisibleLines(visibleLines + 1);
  };

  const restart = () => {
    setPhase("sealed");
    setVisibleLines(1);
    setPlaying(false);
  };

  return (
    <div className="relative overflow-hidden rounded-[1.5rem] border border-[#c9a84c]/20 bg-[#fdf6f1]">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#8b3a5a] via-[#c77e9a] to-[#f2d9e0]" />
      <div className="flex items-center justify-between border-b border-[#c9a84c]/15 px-5 py-3">
        <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8b3a5a]">
          <Lock className="h-3.5 w-3.5" /> The Love Letter
        </span>
        <button
          onClick={() => setPlaying(!playing)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#8b3a5a]/20 px-3 py-1 text-xs font-medium text-[#8b3a5a] transition-colors hover:bg-[#8b3a5a]/10"
          aria-pressed={playing}
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {playing ? "Pause" : "Play demo music"}
        </button>
      </div>

      <div className="relative px-6 py-10 sm:px-10">
        <AnimatePresence mode="wait">
          {phase === "sealed" ? (
            <motion.div
              key="sealed"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center"
            >
              <motion.button
                onClick={openLetter}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.97 }}
                className="group relative flex items-center justify-center"
                aria-label="Open the letter"
              >
                <div className="relative h-44 w-64 overflow-hidden rounded-2xl border border-[#c9a84c]/30 bg-gradient-to-br from-[#f2d9e0] to-[#e3b6c4] shadow-[0_20px_40px_rgba(139,58,90,0.15)]">
                  <div className="absolute left-1/2 top-0 h-0 w-0 -translate-x-1/2 border-l-[130px] border-t-[80px] border-r-[130px] border-l-transparent border-r-transparent border-t-[#c77e9a]" />
                  <Mail className="absolute inset-0 m-auto h-10 w-10 text-[#8b3a5a]/50" />
                  <div className="absolute bottom-4 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-[#8b3a5a] shadow-[0_4px_12px_rgba(139,58,90,0.4)]">
                    <span className="text-sm text-[#f2d9e0]">♥</span>
                  </div>
                </div>
                <span className="absolute -bottom-6 rounded-full bg-[#8b3a5a]/10 px-4 py-1.5 text-xs font-medium text-[#8b3a5a]">
                  Open the letter
                </span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="paper"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto max-w-lg rounded-2xl border border-[#e7d3b8] bg-[#fffdf9] p-6 shadow-[0_16px_40px_rgba(93,35,51,0.08)] sm:p-8"
            >
              <p className="text-center text-[11px] uppercase tracking-[0.25em] text-[#a5792f]">
                Our Anniversary
              </p>
              <div className="mt-5 space-y-3 text-left">
                {LETTER_LINES.slice(0, Math.min(visibleLines, LETTER_LINES.length)).map(
                  (line, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.4 }}
                      className={`font-playfair text-[15px] leading-relaxed text-[#3a1726] ${
                        i === 0 ? "font-semibold" : ""
                      }`}
                    >
                      {line}
                    </motion.p>
                  )
                )}
              </div>

              {visibleLines < LETTER_LINES.length ? (
                <button
                  onClick={revealMore}
                  className="mt-6 mx-auto block rounded-full bg-[#8b3a5a] px-6 py-2.5 text-sm font-semibold text-[#fff9f5] transition-colors hover:bg-[#7a2f4d]"
                >
                  Reveal next line
                </button>
              ) : (
                <div className="mt-7 text-center">
                  <p className="font-playfair text-lg italic text-[#8b3a5a]">You, always.</p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#8b3a5a] px-6 py-2.5 text-sm font-semibold text-[#fff9f5]"
                    >
                      Create This Experience <ArrowRight className="h-4 w-4" />
                    </a>
                    <button
                      onClick={restart}
                      className="inline-flex items-center gap-2 rounded-full border border-[#8b3a5a]/20 px-6 py-2.5 text-sm font-medium text-[#8b3a5a]"
                    >
                      <RotateCcw className="h-4 w-4" /> Replay
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}