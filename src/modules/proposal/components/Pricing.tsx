"use client";

import { surpriseEnquiryHref } from "@/lib/surprise-enquiry";
import SurprisePriceNote, { SurpriseUsdPrice } from "@/components/surprise/SurprisePriceNote";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { Check, Crown, Sparkles } from "lucide-react";
import { packages } from "../constants";

export default function Pricing() {
  return (
    <section id="pricing" className="relative overflow-hidden px-4 py-24 sm:px-6" aria-label="Plans and pricing">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#c9a84c]">Pricing</p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#f4efe6] sm:text-5xl">
            Choose how deep to go.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#a0927e]">
            One moment, four ways to build it. Start small and grow the experience — nothing here is rushed, and nothing expires while you decide.
          </p>
        </div>

        <SurprisePriceNote />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {packages.map((pkg) => (
            <motion.div
              key={pkg.name}
              variants={fadeUp}
              className={`relative flex flex-col rounded-3xl p-7 ${
                pkg.highlight
                  ? "border border-[#c9a84c]/50 bg-gradient-to-b from-[#c9a84c]/15 to-[#0B0710] shadow-[0_0_70px_rgba(201,168,76,0.12)]"
                  : "border border-white/10 bg-white/[0.02]"
              }`}
            >
              {pkg.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="flex items-center gap-1 rounded-full bg-gradient-to-r from-[#c9a84c] to-[#a5792f] px-4 py-1.5 text-xs font-semibold text-[#17120a]">
                    <Crown className="h-3 w-3" /> Most chosen
                  </span>
                </div>
              )}
              <h3 className="text-2xl font-bold text-[#f4efe6]">{pkg.name}</h3>
              <p className="mt-1 text-sm italic text-[#c9a84c]">{pkg.tagline}</p>
              <p className="mt-4 font-playfair text-4xl font-bold text-[#f4efe6]">{pkg.price}<SurpriseUsdPrice plan={pkg.name} /></p>
              <p className="mt-2 text-sm text-[#8f8271]">{pkg.description}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-[#d5c9b4]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a84c]" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={surpriseEnquiryHref("proposal", pkg.name, "proposal-surprise")}
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all ${
                  pkg.highlight
                    ? "bg-gradient-to-r from-[#c9a84c] to-[#a5792f] text-[#17120a] hover:shadow-[0_8px_30px_rgba(201,168,76,0.25)]"
                    : "border border-white/15 text-[#f4efe6] hover:border-[#c9a84c]/40"
                }`}
              >
                <Sparkles className="h-4 w-4" />
                {pkg.cta}
              </a>
            </motion.div>
          ))}
        </motion.div>

        <p className="mt-10 text-center text-sm text-[#8f8271]">
          Not sure which fits? Tell us what you&apos;re imagining and we&apos;ll help you choose.
        </p>
      </div>
    </section>
  );
}

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};
