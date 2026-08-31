"use client";

import { motion } from "framer-motion";
import { howItWorksSteps } from "../data/how-it-works";
import { fadeUp, staggerContainer, viewportOnce } from "../utils/animations";

export default function HowItWorks() {
  return (
    <section
      aria-label="How it works"
      className="relative overflow-hidden px-4 py-20 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#a5792f]">
            How it works
          </p>
          <h2 className="mt-4 font-playfair text-4xl font-extrabold tracking-tight text-[#3a1726] sm:text-5xl">
            From your memories, in four steps.
          </h2>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative mt-16"
        >
          {/* Horizontal line (desktop) */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-[#c9a84c]/40 to-transparent lg:block"
          />
          <div className="grid gap-10 lg:grid-cols-4 lg:gap-6">
            {howItWorksSteps.map((step) => (
              <motion.div key={step.step} variants={fadeUp} className="relative text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start">
                  <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-[#c9a84c]/40 bg-white/80 font-playfair text-xl font-bold text-[#8b3a5a] shadow-[0_8px_24px_rgba(93,35,51,0.1)]">
                    {step.step}
                  </div>
                </div>
                <h3 className="mt-4 font-semibold text-lg text-[#3a1726]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5c4a43]">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}