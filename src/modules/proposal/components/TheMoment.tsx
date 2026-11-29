"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";
import { useRef } from "react";
import { ArrowRight, Diamond } from "lucide-react";

export default function TheMoment() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

  return (
    <section
      ref={ref}
      aria-label="The moment"
      className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-4 py-28 sm:px-6"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#0B0710] via-[#0d0813] to-[#0B0710]" />
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[420px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c9a84c]/8 blur-[120px]" />

      <motion.div
        style={reduce ? {} : { y, opacity }}
        className="relative z-10 mx-auto max-w-3xl text-center"
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#c9a84c]">
          The moment
        </p>
        <h2 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-[#f4efe6] sm:text-6xl">
          You&apos;ve planned the place.
          <br />
          You&apos;ve chosen the ring.
          <br />
          <span className="italic text-[#e6cc8a]">Now create the moment.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-[#a0927e]">
          The place, the ring, the moment — two of those you already have. LoveVerse builds the third, so the question lives exactly the way you dreamed it.
        </p>

        <motion.div
          initial={reduce ? false : { scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-10 flex h-20 w-20 items-center justify-center rounded-full border border-[#c9a84c]/30 bg-[#c9a84c]/10 text-[#e6cc8a]"
        >
          <Diamond className="h-8 w-8" />
        </motion.div>

        <a
          href="#pricing"
          className="group mt-10 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#c9a84c] to-[#a5792f] px-8 py-3.5 text-sm font-semibold text-[#17120a]"
        >
          Start Building It
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </motion.div>
    </section>
  );
}
