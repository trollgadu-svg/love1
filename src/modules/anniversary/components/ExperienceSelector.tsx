"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { Clapperboard, Mail, Vault, ArrowRight, X } from "lucide-react";
import { experiences } from "../data/experiences";
import { fadeUp, staggerContainer, viewportOnce } from "../utils/animations";

const MemoryFilmDemo = dynamic(() => import("./MemoryFilmDemo"), {
  ssr: false,
  loading: () => <p className="py-10 text-center text-sm text-[#6d6455]">Loading preview…</p>,
});
const LoveLetterDemo = dynamic(() => import("./LoveLetterDemo"), {
  ssr: false,
  loading: () => <p className="py-10 text-center text-sm text-[#6d6455]">Loading preview…</p>,
});
const MemoryVaultDemo = dynamic(() => import("./MemoryVaultDemo"), {
  ssr: false,
  loading: () => <p className="py-10 text-center text-sm text-[#6d6455]">Loading preview…</p>,
});

const ICONS = {
  film: Clapperboard,
  mail: Mail,
  vault: Vault,
} as const;

export default function ExperienceSelector() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      id="experiences"
      aria-label="Choose your anniversary experience"
      className="relative overflow-hidden px-4 py-20 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center"
        >
          <motion.p
            variants={fadeUp}
            className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#a5792f]"
          >
            Choose your experience
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-4 font-playfair text-4xl font-extrabold tracking-tight text-[#3a1726] sm:text-5xl"
          >
            How would you tell your love story?
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-4 max-w-2xl text-lg text-[#5c4a43]"
          >
            Three ways to give them the same thing — a year of love, held beautifully.
            Try each one here, before you create it.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 lg:grid-cols-3"
        >
          {experiences.map((exp) => {
            const Icon = ICONS[exp.icon as keyof typeof ICONS];
            const isOpen = openId === exp.id;
            return (
              <motion.div
                key={exp.id}
                variants={fadeUp}
                className={`flex flex-col rounded-3xl border p-6 transition-shadow duration-500 ${
                  isOpen
                    ? "border-[#c9a84c]/50 shadow-[0_20px_50px_rgba(93,35,51,0.12)]"
                    : "border-[#c9a84c]/20 bg-white/55 shadow-[0_12px_30px_rgba(93,35,51,0.06)] hover:shadow-[0_20px_50px_rgba(93,35,51,0.1)]"
                } backdrop-blur-sm`}
              >
                <div
                  className={`relative flex h-40 flex-col justify-end overflow-hidden rounded-2xl bg-gradient-to-br ${exp.gradient} p-5`}
                >
                  <Icon
                    className="absolute right-4 top-4 h-7 w-7 text-white/80"
                    aria-hidden="true"
                  />
                  <p className="font-playfair text-2xl font-bold text-white drop-shadow">
                    {exp.title}
                  </p>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/80">
                    {exp.subtitle}
                  </p>
                </div>

                <p className="mt-5 flex-1 text-sm leading-relaxed text-[#5c4a43]">
                  {exp.description}
                </p>

                {!isOpen ? (
                  <button
                    onClick={() => setOpenId(exp.id)}
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#8b3a5a] px-5 py-3 text-sm font-semibold text-[#fff9f5] transition-colors hover:bg-[#7a2f4d]"
                  >
                    {exp.previewLabel} <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => setOpenId(null)}
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-[#8b3a5a]/25 px-5 py-3 text-sm font-medium text-[#8b3a5a] transition-colors hover:bg-[#8b3a5a]/5"
                  >
                    <X className="h-4 w-4" /> Close preview
                  </button>
                )}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Lazy-loaded demo panel */}
        <AnimatePresence mode="wait">
          {openId && (
            <motion.div
              key={openId}
              initial={{ opacity: 0, height: 0, y: 12 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: 12 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-8 max-w-3xl overflow-hidden"
            >
              {openId === "memory-film" && <MemoryFilmDemo />}
              {openId === "love-letter" && <LoveLetterDemo />}
              {openId === "memory-vault" && <MemoryVaultDemo />}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}