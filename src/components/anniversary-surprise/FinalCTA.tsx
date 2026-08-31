"use client";

import { motion } from "framer-motion";
import { Instagram, Gift, ArrowRight } from "lucide-react";
import { INSTAGRAM_URL } from "./constants";
import { fadeUp, viewportOnce } from "./Animations";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden px-4 py-32 sm:px-6" aria-label="Final Call to Action">
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0710] via-[#1A0B2E] to-[#0B0710]" />
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/15 blur-[120px] glow-pulse" />
      </div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center"
      >
        <h2 className="font-playfair text-4xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
          Make This Anniversary
          <span className="gold-shimmer mt-2 block">The One They Never Forget</span>
        </h2>
        <p className="luxury-serif mt-6 max-w-2xl text-lg text-white/70 sm:text-xl">
          In 30 minutes, you can create the most thoughtful gift your partner has ever received.
          In 5 seconds, they'll be in tears. Forever, they'll remember.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="#pricing"
            className="btn-gold group flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-10 py-5 text-lg font-semibold text-white shadow-[0_8px_32px_rgba(236,72,153,0.3)]"
          >
            <Gift className="h-5 w-5" />
            Create Their Surprise
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-pink-400/30 bg-pink-500/10 px-8 py-5 text-lg font-semibold text-pink-200 transition-colors hover:bg-pink-500/20"
          >
            <Instagram className="h-5 w-5" />
            Message Us on Instagram
          </a>
        </div>

        <p className="mt-8 text-sm text-white/40">
          Join 25,000+ couples who chose love, delivered beautifully.
        </p>
      </motion.div>
    </section>
  );
}