"use client";

import { surpriseEnquiryHref } from "@/lib/surprise-enquiry";
import { motion } from "framer-motion";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";
import { ArrowRight, Play, Instagram } from "lucide-react";
import { INSTAGRAM_URL } from "../constants";

export default function FinalCTA() {
  const reduce = useHydratedReducedMotion();

  return (
    <section className="relative overflow-hidden px-4 py-32 sm:px-6" aria-label="Final call to action">
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0710] via-[#06040a] to-[#0B0710]" />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 h-[420px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(201,168,76,0.18) 0%, transparent 65%)" }}
        />
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        {/* ring silhouette in spotlight */}
        <motion.div
          animate={reduce ? {} : { scale: [1, 1.03, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="relative mb-10 flex h-24 w-24 items-center justify-center"
        >
          <div aria-hidden="true" className="absolute inset-0 rounded-full bg-[#c9a84c]/15 blur-[30px]" />
          <svg viewBox="0 0 64 64" className="h-16 w-16" role="img" aria-label="A gold ring">
            <circle cx="32" cy="40" r="18" fill="none" stroke="#c9a84c" strokeWidth="3.5" />
            <path d="M32 6 L42 20 L32 36 L22 20 Z" fill="#e6cc8a" />
          </svg>
        </motion.div>

        <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#f4efe6] sm:text-6xl">
          One question can change everything.
        </h2>
        <p className="mt-5 text-xl italic text-[#e6cc8a]">Make the moment yours.</p>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <a
            href={surpriseEnquiryHref("proposal", "", "proposal-surprise")}
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#c9a84c] to-[#a5792f] px-8 py-4 text-base font-semibold text-[#17120a]"
          >
            Request My Proposal Website
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#experiences"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-8 py-4 text-base font-semibold text-[#f4efe6] transition-colors hover:border-[#c9a84c]/40"
          >
            <Play className="h-5 w-5 text-[#e6cc8a]" />
            Experience A Demo
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#c9a84c]/30 px-8 py-4 text-base font-medium text-[#c9bda9] transition-colors hover:border-[#c9a84c]/60 hover:text-[#e6cc8a]"
          >
            <Instagram className="h-5 w-5" />
            Chat With LoveVerse
          </a>
        </div>

        <p className="mt-8 text-sm text-[#8f8271]">Private • Personalized • Shareable</p>
      </motion.div>
    </section>
  );
}
