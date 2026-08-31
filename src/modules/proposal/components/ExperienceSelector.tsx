"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { Loader, Play } from "lucide-react";
import { experiences } from "../constants";
import type { ExperienceId } from "../types";

const demoLoaders: Record<ExperienceId, React.ComponentType<{ onClose: () => void }>> = {
  "memory-journey": dynamic(() => import("./MemoryJourneyDemo"), {
    ssr: false,
    loading: () => <InsetLoader />,
  }),
  "secret-letter": dynamic(() => import("./SecretLetterDemo"), {
    ssr: false,
    loading: () => <InsetLoader />,
  }),
  "midnight-proposal": dynamic(() => import("./MidnightProposalDemo"), {
    ssr: false,
    loading: () => <InsetLoader />,
  }),
};

export default function ExperienceSelector() {
  const [activeId, setActiveId] = useState<ExperienceId | null>(null);
  const ActiveDemo = activeId ? demoLoaders[activeId] : null;

  return (
    <section id="experiences" className="relative overflow-hidden px-4 py-24 sm:px-6" aria-label="Choose how the moment unfolds">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#c9a84c]">The experiences</p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#f4efe6] sm:text-5xl">
            Choose how the moment unfolds.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#a0927e]">
            Three completely different proposal experiments. Pick the world that fits your story and experience how a LoveVerse proposal lands before you build yours.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {experiences.map((exp) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className={`relative overflow-hidden rounded-[1.75rem] border border-white/10 ${exp.surface} p-7 transition-colors hover:border-[#c9a84c]/30`}
            >
              <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${exp.accent}`} />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c9a84c]/70">{exp.index}</p>
              <h3 className="mt-3 text-2xl font-bold text-[#f4efe6]">{exp.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#a0927e]">{exp.tagline}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#8f8271]">{exp.description}</p>
              <span className={`mt-5 inline-flex rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#c9a84c] ${exp.accent.includes("c9a84c") ? "bg-[#c9a84c]/15" : "bg-white/8"}`}>
                {exp.chip}
              </span>
              <div className="mt-6">
                <button
                  onClick={() => setActiveId(exp.id)}
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#c9a84c] to-[#a5792f] px-6 py-2.5 text-sm font-semibold text-[#17120a] transition-all hover:shadow-[0_8px_28px_rgba(201,168,76,0.2)]"
                >
                  <Play className="h-4 w-4 transition-transform group-hover:scale-110" />
                  Experience
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Demo overlay */}
        <AnimatePresence>
          {activeId && ActiveDemo && (
            <motion.div
              key={activeId + "-modal"}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-14 max-w-lg"
            >
              <ActiveDemo onClose={() => setActiveId(null)} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function InsetLoader() {
  return (
    <div className="flex min-h-[300px] items-center justify-center rounded-[1.5rem] border border-white/10 bg-[#0d0912]">
      <div className="flex flex-col items-center gap-3 text-sm text-[#8f8271]">
        <Loader className="h-6 w-6 animate-spin text-[#c9a84c]" />
        Preparing experience…
      </div>
    </div>
  );
}