"use client";

import { motion } from "framer-motion";
import { Instagram, ArrowRight, MessageCircle } from "lucide-react";
import { INSTAGRAM_URL } from "../constants";

export default function InstagramCTA() {
  return (
    <section id="instagram" className="relative overflow-hidden px-4 py-24 sm:px-6" aria-label="Contact on Instagram">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-white/10 p-8 sm:p-16"
          style={{ background: "linear-gradient(150deg,#140d16,#0d0810)" }}
        >
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#c9a84c]/10 blur-[90px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-[#5d2333]/15 blur-[100px]" />

          <div className="relative z-10 flex flex-col items-center text-center">
            <motion.span
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#c9a84c] to-[#a5792f] text-[#17120a]"
            >
              <Instagram className="h-8 w-8" />
            </motion.span>

            <h2 className="mt-8 text-3xl font-extrabold tracking-tight text-[#f4efe6] sm:text-4xl">
              Planning something unforgettable?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-lg text-[#a0927e]">
              Tell LoveVerse what you&apos;re imagining and we&apos;ll help you turn it into a proposal experience.
            </p>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#c9a84c] to-[#a5792f] px-8 py-4 text-base font-semibold text-[#17120a] shadow-[0_10px_34px_rgba(201,168,76,0.2)] transition-all hover:shadow-[0_14px_44px_rgba(201,168,76,0.3)]"
            >
              <MessageCircle className="h-5 w-5" />
              Chat With LoveVerse
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <p className="mt-5 text-sm text-[#8f8271]">@myloveverseofficial</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
