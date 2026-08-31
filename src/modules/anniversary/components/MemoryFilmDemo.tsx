"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronRight, Play, RotateCcw, ArrowRight, Camera, Music } from "lucide-react";
import { memoryFilmSteps } from "../data/memory-film";
import { INSTAGRAM_URL } from "../data/config";

export default function MemoryFilmDemo() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const total = memoryFilmSteps.length;
  const step = memoryFilmSteps[Math.min(index, total - 1)];
  const isFinal = index === total - 1;
  const progress = ((index + 1) / total) * 100;

  const next = () => {
    if (index < total - 1) setIndex(index + 1);
  };
  const prev = () => {
    if (index > 0) setIndex(index - 1);
  };
  const restart = () => {
    setIndex(0);
    setPlaying(false);
  };

  return (
    <div className="relative overflow-hidden rounded-[1.5rem] border border-[#c9a84c]/20 bg-[#f7efe3]">
      {/* Film strip feel */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#9f6f4f] via-[#c9a84c] to-[#e9d9b4]" />
      <div className="flex items-center justify-between border-b border-[#c9a84c]/15 px-5 py-3">
        <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#a5792f]">
          <Camera className="h-3.5 w-3.5" /> The Memory Film
        </span>
        <span className="text-xs text-[#6d6455]">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>

      {/* Scene */}
      <div className="relative px-6 py-10 sm:px-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mx-auto flex h-44 w-40 items-center justify-center rounded-2xl border border-[#c9a84c]/30 bg-gradient-to-br from-[#e9d9b4] to-[#c9a84c]/40 shadow-inner">
              <span className="font-playfair text-6xl text-white/80">{step.emoji}</span>
            </div>

            <p className="mt-6 text-center text-[11px] font-semibold uppercase tracking-[0.28em] text-[#8b3a5a]">
              {step.chapter}
            </p>
            <h3 className="mt-2 text-center font-playfair text-2xl font-bold text-[#3a1726]">
              {step.title}
            </h3>
            <p className="mx-auto mt-3 max-w-sm text-center text-sm leading-relaxed text-[#5c4a43]">
              {step.description}
            </p>

            {step.year && (
              <p className="mt-4 text-center text-xs tracking-[0.2em] text-[#a5792f]">
                {step.year}
              </p>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Progress */}
        <div className="mx-auto mt-8 h-1 w-full max-w-sm overflow-hidden rounded-full bg-[#c9a84c]/15">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#9f6f4f] to-[#c9a84c]"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>

        {/* Controls */}
        {isFinal ? (
          <div className="mt-6 text-center">
            <p className="font-playfair text-xl italic text-[#8b3a5a]">
              Almost like reliving it.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#8b3a5a] px-6 py-3 text-sm font-semibold text-[#fff9f5] transition-colors hover:bg-[#7a2f4d]"
              >
                Create This Experience <ArrowRight className="h-4 w-4" />
              </a>
              <button
                onClick={restart}
                className="inline-flex items-center gap-2 rounded-full border border-[#a5792f]/30 px-6 py-3 text-sm font-semibold text-[#a5792f] transition-colors hover:bg-[#c9a84c]/10"
              >
                <RotateCcw className="h-4 w-4" /> Replay
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-6 flex items-center justify-between gap-3">
            <button
              onClick={prev}
              disabled={index === 0}
              className="rounded-full border border-[#a5792f]/30 px-4 py-2 text-sm font-medium text-[#a5792f] transition-colors enabled:hover:bg-[#c9a84c]/10 disabled:opacity-40"
            >
              Back
            </button>
            {index === 0 && !playing ? (
              <button
                onClick={() => setPlaying(true)}
                className="inline-flex items-center gap-2 rounded-full bg-[#8b3a5a] px-5 py-2.5 text-sm font-semibold text-[#fff9f5]"
              >
                <Play className="h-4 w-4" /> Begin
              </button>
            ) : (
              <button
                onClick={next}
                className="inline-flex items-center gap-1 rounded-full bg-[#8b3a5a] px-5 py-2.5 text-sm font-semibold text-[#fff9f5]"
              >
                Continue <ChevronRight className="h-4 w-4" />
              </button>
            )}
            <span className="w-14 text-right text-xs text-[#6d6455]">
              <Music className="mr-1 inline h-3 w-3" /> demo
            </span>
          </div>
        )}
      </div>
    </div>
  );
}