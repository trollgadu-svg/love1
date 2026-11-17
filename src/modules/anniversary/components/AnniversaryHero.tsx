"use client";

import { surpriseEnquiryHref } from "@/lib/surprise-enquiry";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { fadeUp, fadeUpDelay } from "../utils/animations";
import { PRIMARY_CTA, SECONDARY_CTA } from "../data/config";
import { AmbientParticles, InteractiveCard } from "./HeroScene";

function GoldLightPass() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ x: "-120%", opacity: 0 }}
      animate={{ x: "120%", opacity: [0, 0.6, 0] }}
      transition={{ duration: 1.8, delay: 0.6, ease: "easeInOut" }}
      className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[40vw] -translate-x-1/2 rotate-[12deg] lg:block"
    >
      <div className="h-full w-full bg-gradient-to-r from-transparent via-[#c9a84c]/25 to-transparent" />
    </motion.div>
  );
}

export default function AnniversaryHero() {
  return (
    <section
      aria-label="Anniversary Hero"
      className="relative overflow-hidden px-4 pt-28 pb-20 sm:px-6 lg:pt-36"
    >
      {/* Background */}
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#fff9f5] via-[#fbf5ec] to-[#f4ebde]" />
        <div className="absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full bg-[#c9a84c]/20 blur-[120px]" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[380px] w-[380px] rounded-full bg-[#c77e9a]/20 blur-[120px]" />
      </div>
      <GoldLightPass />
      <AmbientParticles />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        {/* Text column */}
        <motion.div initial="hidden" animate="visible" className="text-center lg:text-left">
          <motion.div variants={fadeUp} className="inline-flex items-center justify-center lg:justify-start">
            <span className="rounded-full border border-[#8b3a5a]/20 bg-white/60 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8b3a5a]">
              Your Love Story <span className="text-[#c9a84c]">•</span> Digitally Reimagined
            </span>
          </motion.div>

          <h1 className="mt-6 font-playfair text-5xl font-extrabold leading-[1.05] tracking-tight text-[#3a1726] sm:text-6xl lg:text-7xl">
            <span className="block">Anniversary Surprise Website</span>
            <span className="block italic text-[#8b3a5a]">Still you.</span>
          </h1>

          <motion.p
            variants={fadeUpDelay(0.25)}
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#5c4a43] sm:text-xl lg:mx-0"
          >
            Turn your memories, moments and love story into a beautiful digital
            anniversary surprise they&rsquo;ll never forget.
          </motion.p>

          <motion.div
            variants={fadeUpDelay(0.4)}
            className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
          >
            <a
              href={surpriseEnquiryHref("anniversary", "", "anniversary-surprise")}
              className="group inline-flex items-center gap-2 rounded-full bg-[#8b3a5a] px-8 py-4 text-base font-semibold text-[#fff9f5] shadow-[0_12px_32px_rgba(139,58,90,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#7a2f4d]"
            >
              {PRIMARY_CTA}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#live-experience"
              className="inline-flex items-center gap-2 rounded-full border border-[#a5792f]/30 bg-white/60 px-8 py-4 text-base font-semibold text-[#a5792f] transition-colors hover:bg-[#c9a84c]/10"
            >
              <Play className="h-4 w-4" />
              {SECONDARY_CTA}
            </a>
          </motion.div>

          <motion.p
            variants={fadeUpDelay(0.55)}
            className="mt-6 text-xs font-medium uppercase tracking-[0.25em] text-[#6d6455]/80"
          >
            Private <span className="mx-1 text-[#c9a84c]">•</span> Personalized{" "}
            <span className="mx-1 text-[#c9a84c]">•</span> Shareable
          </motion.p>
        </motion.div>

        {/* Interactive scene */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mx-auto flex w-full justify-center"
        >
          <InteractiveCard />
        </motion.div>
      </div>
    </section>
  );
}