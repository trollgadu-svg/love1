"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const STEPS = [
  { n: "01", title: "Choose your experience", text: "Pick the world your proposal lives in — a story, a letter, or a midnight scene." },
  { n: "02", title: "Add your memories", text: "The photos and moments only you two would think to include." },
  { n: "03", title: "Personalize the story", text: "Your names, your words, your song, your colors." },
  { n: "04", title: "Preview everything", text: "Walk through it exactly as they will, and adjust until it's right." },
  { n: "05", title: "Share your private link", text: "The moment you choose, and only the moment you choose." },
  { n: "06", title: "Ask the question", text: "Watch it land. The question finally gets to be asked." },
];

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden px-4 py-24 sm:px-6" aria-label="How it works">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#c9a84c]">The path</p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#f4efe6] sm:text-5xl">
            From idea to the question.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#a0927e]">
            Six steps, one forward direction — the same journey you&apos;d want the moment itself to take.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-colors hover:border-[#c9a84c]/25"
            >
              <span className="font-playfair text-3xl font-bold text-[#c9a84c]/50">{step.n}</span>
              <h3 className="mt-3 text-lg font-bold text-[#f4efe6]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#8f8271]">{step.text}</p>
              {i < STEPS.length - 1 && (
                <ArrowRight className="absolute -right-3 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-[#c9a84c]/40 lg:block" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
