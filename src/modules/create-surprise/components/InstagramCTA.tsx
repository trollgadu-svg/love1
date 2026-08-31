"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Instagram, MessageCircle, ArrowRight } from "lucide-react";
import { INSTAGRAM_URL } from "../data/config";

export default function InstagramCTA() {
  const reduce = useReducedMotion();
  return (
    <section id="instagram" className="relative overflow-hidden bg-[#0B0710] px-4 py-20 sm:px-6" aria-label="Contact LoveVerse on Instagram">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40 }}
          whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-[#C9A84C]/25 p-8 text-center sm:p-14"
          style={{ background: "linear-gradient(150deg,#17120A,#0D0812 60%,#120B10)" }}
        >
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#C9A84C]/10 blur-[90px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-[#8B3A5A]/15 blur-[100px]" />

          <div className="relative z-10 flex flex-col items-center text-center">
            <motion.div
              animate={reduce ? undefined : { scale: [1, 1.05, 1] }}
              transition={{ duration: 2.4, repeat: Infinity }}
              className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#C9A84C] to-[#A5792F] text-[#17120A]"
            >
              <Instagram className="h-8 w-8" />
            </motion.div>

            <h2 className="mt-7 font-playfair text-3xl font-bold tracking-tight text-[#F4EFE6] sm:text-5xl">
              Have something different in mind?
            </h2>
            <p className="luxury-serif mx-auto mt-4 max-w-lg text-lg text-[#A0927E]">
              Tell us who you&apos;re surprising and what you&apos;re imagining. We&apos;ll help you turn it into a LoveVerse experience.
            </p>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                try {
                  (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.(
                    "event",
                    "instagram_contact_clicked",
                    { event_category: "conversion", event_label: "instagram_cta" }
                  );
                } catch {
                  /* noop */
                }
              }}
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#C9A84C] to-[#A5792F] px-9 py-4 text-base font-semibold text-[#17120A] shadow-[0_10px_34px_rgba(201,168,76,0.2)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_44px_rgba(201,168,76,0.3)]"
            >
              <MessageCircle className="h-5 w-5" />
              Chat With LoveVerse
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <p className="mt-5 text-sm text-[#8F8271]">@myloveverseofficial</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}