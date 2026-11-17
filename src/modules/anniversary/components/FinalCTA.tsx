"use client";

import { surpriseEnquiryHref } from "@/lib/surprise-enquiry";
import { motion } from "framer-motion";
import { ArrowRight, Play, Instagram, Sparkles } from "lucide-react";
import { fadeUp, viewportOnce } from "../utils/animations";
import { INSTAGRAM_URL } from "../data/config";

export default function FinalCTA() {
  return (
    <section
      aria-label="Create your anniversary surprise"
      className="relative overflow-hidden px-4 py-28 sm:px-6"
    >
      {/* Background */}
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#f6efe4] via-[#f2e6d8] to-[#e9dcc8]" />
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c77e9a]/20 blur-[130px]" />
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 1.4 }}
          className="absolute left-1/2 top-10 flex -translate-x-1/2 items-center gap-2 opacity-70"
        >
          <Sparkles className="h-4 w-4 text-[#c9a84c]" />
          <span className="text-[11px] uppercase tracking-[0.35em] text-[#a5792f]">
            A LoveVerse Surprise
          </span>
        </motion.div>
      </div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center"
      >
        <h2 className="font-playfair text-5xl font-extrabold leading-[1.1] tracking-tight text-[#3a1726] sm:text-6xl lg:text-7xl">
          Your story deserves more
          <span className="block italic text-[#8b3a5a]">than a message.</span>
        </h2>

        <p className="mt-6 max-w-2xl font-playfair text-xl italic leading-relaxed text-[#5c4a43]">
          Turn the memories you&rsquo;ve collected into something they&rsquo;ll open, feel,
          and remember.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={surpriseEnquiryHref("anniversary", "", "anniversary-surprise")}
            className="group inline-flex items-center gap-2 rounded-full bg-[#8b3a5a] px-9 py-4 text-base font-semibold text-[#fff9f5] shadow-[0_12px_32px_rgba(139,58,90,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#7a2f4d]"
          >
            Request Your Anniversary Surprise
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#live-experience"
            className="inline-flex items-center gap-2 rounded-full border border-[#a5792f]/30 bg-white/60 px-8 py-4 text-base font-semibold text-[#a5792f] transition-colors hover:bg-[#c9a84c]/10"
          >
            <Play className="h-4 w-4" /> Explore The Demos
          </a>
        </div>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-base font-medium text-[#8b3a5a] underline-offset-4 transition-colors hover:underline"
        >
          <Instagram className="h-5 w-5" /> Talk To LoveVerse
        </a>

        <p className="mt-8 text-sm uppercase tracking-[0.25em] text-[#6d6455]/80">
          Private • Personalized • Shareable
        </p>
      </motion.div>

      {/* End slate */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 1.2, delay: 0.6 }}
        className="relative z-10 mt-16 text-center font-playfair text-sm italic tracking-[0.2em] text-[#a5792f]/70"
      >
        Fin.
      </motion.p>
    </section>
  );
}