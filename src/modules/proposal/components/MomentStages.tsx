"use client";

import { motion } from "framer-motion";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";
import { momentStages } from "../constants";

export default function MomentStages() {
  const reduce = useHydratedReducedMotion();

  return (
    <section className="relative px-4 py-20 sm:px-6" aria-label="Before the question comes the moment">
      <div className="mx-auto max-w-4xl text-center">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="luxury-serif text-2xl italic leading-relaxed text-[#c9bda9] sm:text-3xl"
        >
          Before the question comes the moment.
        </motion.p>
      </div>

      <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
        {momentStages.map((stage, i) => (
          <motion.div
            key={stage.index}
            initial={reduce ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-2xl border border-white/8 bg-white/[0.02] p-8"
          >
            <span className="font-playfair text-4xl font-bold text-[#c9a84c]/50">{stage.index}</span>
            <h3 className="mt-3 text-xl font-semibold text-[#f4efe6]">{stage.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#9c8f7c]">{stage.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
