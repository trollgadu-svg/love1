"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Lock, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { liveDemoStory } from "../data/live-demo";
import { INSTAGRAM_URL } from "../data/config";

export default function LiveExperience() {
  const { coupleName, years, timeline, finalMessage } = liveDemoStory;
  const [index, setIndex] = useState(0);
  const [showLetter, setShowLetter] = useState(false);
  const year = timeline[index];

  const next = () => setIndex((i) => (i + 1) % timeline.length);
  const prev = () => setIndex((i) => (i - 1 + timeline.length) % timeline.length);

  return (
    <section
      id="live-experience"
      aria-label="See what your anniversary could feel like"
      className="relative overflow-hidden px-4 py-20 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#a5792f]">
            Live experience
          </p>
          <h2 className="mt-4 font-playfair text-4xl font-extrabold tracking-tight text-[#3a1726] sm:text-5xl">
            See what your anniversary could feel like.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#5c4a43]">
            This is a real surprise experience — exactly the kind your partner opens.
            Scroll their story, tap the photos, and sit with the ending.
          </p>
        </div>

        {/* Browser frame */}
        <div className="mx-auto mt-12 max-w-4xl">
          <div className="overflow-hidden rounded-[1.75rem] border border-[#c9a84c]/25 bg-white shadow-[0_40px_90px_rgba(93,35,51,0.14)]">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 border-b border-[#c9a84c]/15 bg-[#fbf5ec] px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#e0b7bb]" />
              <span className="h-3 w-3 rounded-full bg-[#c9a84c]/60" />
              <span className="h-3 w-3 rounded-full bg-[#aec9ad]" />
              <div className="mx-4 flex-1 truncate rounded-full bg-white/80 px-4 py-1 text-center text-xs text-[#6d6455]">
                a-private-love-link.loveverse.com/
              </div>
            </div>

            {/* Surprise screen */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#fbf5ec] to-[#f4e8da]">
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#c77e9a]/25 blur-[100px]"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[#c9a84c]/25 blur-[100px]"
              />

              <div className="relative z-10 px-6 py-10 sm:px-12">
                {/* Header */}
                <div className="text-center">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#c9a84c]/30 bg-white/60 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8b3a5a]">
                    <Heart className="h-3 w-3 fill-[#8b3a5a] text-[#8b3a5a]" />
                    {coupleName} • {years}
                  </span>
                  <h3 className="mt-4 font-playfair text-3xl font-extrabold tracking-tight text-[#3a1726] sm:text-4xl">
                    Our Story <span className="italic text-[#8b3a5a]">so far</span>
                  </h3>

                  {/* Year nav */}
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                    <button
                      onClick={prev}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#a5792f]/30 text-[#a5792f] transition-colors hover:bg-[#c9a84c]/10"
                      aria-label="Previous year"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    {timeline.map((t) => (
                      <button
                        key={t.year}
                        onClick={() => setIndex(timeline.indexOf(t))}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                          t.year === year.year
                            ? "bg-[#8b3a5a] text-[#fff9f5]"
                            : "text-[#8b3a5a]/70 hover:bg-[#8b3a5a]/10"
                        }`}
                        aria-current={t.year === year.year ? "step" : undefined}
                      >
                        {t.year}
                      </button>
                    ))}
                    <button
                      onClick={next}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#a5792f]/30 text-[#a5792f] transition-colors hover:bg-[#c9a84c]/10"
                      aria-label="Next year"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                {/* Year card */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={year.year}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5 }}
                    className="mx-auto mt-8 grid max-w-3xl gap-6 sm:grid-cols-2 sm:items-center"
                  >
                    <div
                      className={`relative flex h-56 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${year.imageGradient} sm:h-64`}
                    >
                      <span className="text-7xl drop-shadow">{year.emoji}</span>
                      <span className="absolute left-3 top-3 rounded-full bg-black/20 px-3 py-1 text-xs text-white backdrop-blur">
                        {year.year}
                      </span>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.25em] text-[#a5792f]">
                        {year.year}
                      </p>
                      <h4 className="mt-1 font-playfair text-2xl font-bold text-[#3a1726]">
                        {year.title}
                      </h4>
                      <p className="mt-3 leading-relaxed text-[#5c4a43]">{year.description}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Final message */}
                {!showLetter ? (
                  <div className="mt-10 text-center">
                    <button
                      onClick={() => setShowLetter(true)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#8b3a5a] px-8 py-3.5 text-sm font-semibold text-[#fff9f5] transition-colors hover:bg-[#7a2f4d]"
                    >
                      <Lock className="h-4 w-4" /> Open your letter
                    </button>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mx-auto mt-10 max-w-xl rounded-2xl border border-[#c9a84c]/25 bg-white/80 p-7 text-center backdrop-blur"
                  >
                    <Heart className="mx-auto h-6 w-6 fill-[#8b3a5a] text-[#8b3a5a]" />
                    <p className="mt-3 font-playfair text-xl italic leading-relaxed text-[#3a1726]">
                      {finalMessage}
                    </p>
                    <p className="mt-4 text-xs uppercase tracking-[0.25em] text-[#8b3a5a]">
                      — with all my love
                    </p>
                    <div className="mt-6">
                      <a
                        href={INSTAGRAM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#8b3a5a] px-6 py-2.5 text-sm font-semibold text-[#fff9f5] transition-colors hover:bg-[#7a2f4d]"
                      >
                        Create their surprise <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}