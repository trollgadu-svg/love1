"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { showcaseTemplates } from "./constants";

export default function ShowcaseCarousel() {
  const [index, setIndex] = useState(0);
  const template = showcaseTemplates[index];

  const next = () => setIndex((i) => (i + 1) % showcaseTemplates.length);
  const prev = () => setIndex((i) => (i - 1 + showcaseTemplates.length) % showcaseTemplates.length);

  return (
    <section className="relative overflow-hidden px-4 py-24 sm:px-6" aria-label="Luxury Template Showcase">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-pink-400">Showcase</span>
          <h2 className="font-playfair mt-4 text-3xl font-bold text-white sm:text-5xl">
            Seven Ways to Say I Love You
          </h2>
          <p className="luxury-serif mt-4 text-lg text-white/60">
            Every theme is hand-crafted by professional designers. Pick the one that feels like your story.
          </p>
        </div>

        <div className="relative mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={template.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5 }}
              className="luxury-media-frame"
            >
              <div className={`relative overflow-hidden rounded-[calc(1.75rem-4px)] bg-gradient-to-br ${template.gradient} p-8 sm:p-12`}>
                <div className="glass-sweep" aria-hidden="true" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Heart className="h-5 w-5 fill-pink-500 text-pink-500" />
                      <span className={`font-playfair text-lg font-semibold ${template.accent}`}>
                        {template.name}
                      </span>
                    </div>
                    <span className="text-xs text-white/50">{template.font}</span>
                  </div>

                  <div className="mt-8 flex flex-col items-center text-center">
                    <p className={`font-playfair text-3xl font-bold text-white sm:text-4xl`}>
                      Happy Anniversary
                    </p>
                    <p className="luxury-serif mt-4 max-w-md text-white/70">{template.tagline}</p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    {template.badges.map((badge) => (
                      <span key={badge} className="glass-premium rounded-full px-4 py-1.5 text-xs text-white/70">
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={prev}
            className="glass-premium-strong absolute -left-4 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-white transition-colors hover:bg-white/20 sm:-left-6"
            aria-label="Previous template"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={next}
            className="glass-premium-strong absolute -right-4 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-white transition-colors hover:bg-white/20 sm:-right-6"
            aria-label="Next template"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2">
          {showcaseTemplates.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all ${i === index ? "w-8 bg-pink-500" : "w-2 bg-white/20 hover:bg-white/40"}`}
              aria-label={`Go to ${t.name} template`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}