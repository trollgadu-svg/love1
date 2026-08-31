"use client";

import { motion } from "framer-motion";
import { howItWorks } from "./constants";
import { fadeUp, staggerContainer, viewportOnce } from "./Animations";

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden px-4 py-24 sm:px-6" aria-label="How It Works">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-pink-400">How It Works</span>
          <h2 className="font-playfair mt-4 text-3xl font-bold text-white sm:text-5xl">
            From Idea to Tears of Joy
          </h2>
          <p className="luxury-serif mt-4 text-lg text-white/60">
            Six simple steps. Thirty minutes. A lifetime of memories.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative mt-16"
        >
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-pink-500/40 via-rose-500/20 to-transparent" aria-hidden="true" />
          <div className="space-y-12">
            {howItWorks.map((item, i) => (
              <motion.div
                key={item.step}
                variants={fadeUp}
                className={`relative flex items-center gap-6 ${
                  i % 2 === 0 ? "flex-row" : "flex-row-reverse"
                }`}
              >
                <div className="flex-1" />
                <div className="glass-premium-strong flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-2xl">
                  {item.emoji}
                </div>
                <div className="flex-1">
                  <div className="glass-premium card-lift rounded-2xl p-6">
                    <span className="text-xs font-semibold uppercase tracking-wider text-pink-400">
                      Step {item.step}
                    </span>
                    <h3 className="font-playfair mt-2 text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm text-white/60">{item.text}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}