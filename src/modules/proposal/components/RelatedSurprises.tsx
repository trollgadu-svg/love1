"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const SURPRISES = [
  { href: "/birthday-surprise", title: "Birthday Surprise", note: "A celebration that starts the day right." },
  { href: "/anniversary-surprise", title: "Anniversary Surprise", note: "Relive your love story, beautifully told." },
  { href: "/love-letters", title: "Love Letters", note: "Words worth folding and keeping." },
  { href: "/love-stories", title: "Love Stories", note: "Real journeys, now yours to inspire from." },
  { href: "/relationship-advice", title: "Relationship Advice", note: "A little guidance for the road ahead." },
];

export default function RelatedSurprises() {
  return (
    <section className="relative overflow-hidden px-4 py-20 sm:px-6" aria-label="More surprises from LoveVerse">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#c9a84c]">Keep exploring</p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#f4efe6] sm:text-4xl">
            Built the same way, for other moments.
          </h2>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SURPRISES.map((item, i) => (
            <motion.a
              key={item.href}
              href={item.href}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-[#c9a84c]/30"
            >
              <div>
                <h3 className="text-lg font-bold text-[#f4efe6]">{item.title}</h3>
                <p className="mt-1 text-sm text-[#8f8271]">{item.note}</p>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#c9a84c]/60 transition-transform group-hover:translate-x-1" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
