"use client";

import Link from "next/link";
import { surpriseEnquiryHref } from "@/lib/surprise-enquiry";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { INSTAGRAM_URL } from "../data/config";
import { useAnalytics } from "@/modules/relationship/hooks/useAnalytics";

const WORLDS = [
  { label: "Birthday", theme: "CELEBRATE", href: "/birthday-surprise", glow: "rgba(232,121,107,0.25)", color: "#E8796B" },
  { label: "Anniversary", theme: "REMEMBER", href: "/anniversary-surprise", glow: "rgba(201,168,76,0.22)", color: "#C9A84C" },
  { label: "Proposal", theme: "ASK", href: "/proposal-surprise", glow: "rgba(216,196,154,0.22)", color: "#D8C49A" },
];

export default function FinalCTA() {
  const reduce = useReducedMotion();
  const { track } = useAnalytics();

  return (
    <section id="final-cta" className="relative overflow-hidden bg-[#0B0710] px-4 py-24 sm:px-6 sm:py-36" aria-label="Start creating your surprise">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-[12%] top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-[#E8796B]/10 blur-[110px]" />
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9A84C]/10 blur-[120px]" />
        <div className="absolute right-[12%] top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-[#8B3A5A]/12 blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl">
        <div className="flex items-center justify-center gap-4 sm:gap-8" aria-hidden="true">
          {WORLDS.map((w, i) => (
            <motion.div
              key={w.label}
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: i === 0 ? -60 : i === 2 ? 60 : 0, scale: 0.8 }}
              whileInView={reduce ? { opacity: 1 } : { opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-16 w-16 flex-col items-center justify-center gap-1 rounded-full border border-white/15 sm:h-24 sm:w-24"
              style={{ background: `radial-gradient(circle, ${w.glow}, transparent 70%)`, boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}
            >
              <span className="text-[8px] font-bold uppercase tracking-[0.3em]" style={{ color: w.color }}>
                {w.theme}
              </span>
              <span className="text-[10px] font-medium text-white/50 sm:text-xs">{w.label}</span>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <motion.h2
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
            whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-playfair text-5xl font-extrabold tracking-tight text-[#F4EFE6] sm:text-7xl"
          >
            Whatever the moment,
            <span className="block bg-gradient-to-r from-[#C9A84C] via-[#F6C15C] to-[#E8796B] bg-clip-text text-transparent">
              make it yours.
            </span>
          </motion.h2>

          <motion.p
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
            whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="luxury-serif mx-auto mt-6 max-w-xl text-xl text-[#A0927E]"
          >
            Choose the story. Add the memories. Create something they&apos;ll remember.
          </motion.p>

          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
            whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap"
          >
            <a
              href={surpriseEnquiryHref("other", "", "create-surprise-page")}
              onClick={() => track({ name: "create_surprise_cta_clicked", category: "conversion", label: "start_creating_final" })}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C9A84C] to-[#A5792F] px-9 py-4 text-base font-semibold text-[#17120A] shadow-[0_12px_40px_rgba(201,168,76,0.25)] transition-all hover:-translate-y-0.5 sm:w-auto"
            >
              Request My Surprise
              <ArrowRight className="h-5 w-5" />
            </a>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {WORLDS.map((w) => (
                <Link
                  key={w.label}
                  href={w.href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-[#F4EFE6] transition-all hover:border-[#C9A84C]/40 hover:bg-white/[0.06]"
                >
                  Explore {w.label}
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0 }}
            whileInView={reduce ? { opacity: 1 } : { opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-8"
          >
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                try {
                  (window as unknown as { gtag?: (...args: unknown[]) => void })?.gtag?.("event", "instagram_contact_clicked", { event_category: "conversion", event_label: "final_cta" });
                } catch {
                  /* noop */
                }
              }}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#A0927E] underline-offset-4 transition-colors hover:text-[#C9A84C] hover:underline"
            >
              <MessageCircle className="h-4 w-4" />
              Chat With LoveVerse on Instagram
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}