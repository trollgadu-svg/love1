"use client";

import { motion } from "framer-motion";
import { Instagram, ArrowRight } from "lucide-react";
import { INSTAGRAM_URL } from "../data/config";
import { fadeUp, viewportOnce } from "../utils/animations";

export default function InstagramCTA() {
  return (
    <section
      id="instagram"
      aria-label="Contact on Instagram"
      className="relative overflow-hidden px-4 py-20 sm:px-6"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative overflow-hidden rounded-[2rem] border border-[#c9a84c]/25 bg-gradient-to-br from-[#fbf5ec] to-[#f2e6d8] p-8 text-center shadow-[0_30px_70px_rgba(93,35,51,0.1)] sm:p-12"
        >
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#c77e9a]/20 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-[#c9a84c]/25 blur-[90px]"
          />

          <div className="relative z-10 flex flex-col items-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-[#8b3a5a] to-[#5d2333] text-[#f2e6d8] shadow-[0_10px_30px_rgba(93,35,51,0.3)]">
              <Instagram className="h-8 w-8" />
            </div>

            <h2 className="mt-6 font-playfair text-4xl font-extrabold tracking-tight text-[#3a1726] sm:text-5xl">
              Want us to create something completely yours?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-[#5c4a43]">
              Tell us who you&rsquo;re surprising, what you&rsquo;re celebrating, and the
              memories you want to include. We&rsquo;ll shape it with you.
            </p>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#8b3a5a] px-9 py-4 text-base font-semibold text-[#fff9f5] shadow-[0_12px_32px_rgba(139,58,90,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#7a2f4d]"
            >
              <Instagram className="h-5 w-5" />
              Chat With LoveVerse on Instagram
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <p className="mt-4 text-sm text-[#6d6455]">
              We aim to reply within 1?2 business days.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}