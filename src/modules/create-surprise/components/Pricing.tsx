"use client";

import { surpriseEnquiryHref } from "@/lib/surprise-enquiry";
import SurprisePriceNote, { SurpriseUsdPrice } from "@/components/surprise/SurprisePriceNote";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Crown, Sparkles, Gift, Compass } from "lucide-react";
import { packages } from "../data/pricing";
import { INSTAGRAM_URL } from "../data/config";

const ICONS: Record<string, React.ReactNode> = {
  gift: <Gift className="h-5 w-5" />,
  sparkles: <Sparkles className="h-5 w-5" />,
  crown: <Crown className="h-5 w-5" />,
  compass: <Compass className="h-5 w-5" />,
};

export default function PricingSection() {
  const reduce = useReducedMotion();

  return (
    <section id="pricing" className="relative overflow-hidden bg-[#0B0710] px-4 py-20 sm:px-6 sm:py-28" aria-label="Plans and pricing">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#C9A84C]">Pricing</p>
          <h2 className="mt-4 font-playfair text-4xl font-bold tracking-tight text-[#F4EFE6] sm:text-5xl">
            One moment, four ways to build it.
          </h2>
          <p className="luxury-serif mx-auto mt-5 max-w-xl text-lg text-[#A0927E]">
            Start small and grow the experience. Nothing is rushed, and nothing expires while you decide.
          </p>
        </div>

        <SurprisePriceNote />

        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40 }}
          whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative flex flex-col rounded-3xl p-7 ${
                pkg.highlighted
                  ? "border border-[#C9A84C]/50 bg-gradient-to-b from-[#C9A84C]/15 to-[#0B0710] shadow-[0_0_70px_rgba(201,168,76,0.12)]"
                  : "border border-white/10 bg-white/[0.02]"
              }`}
            >
              {pkg.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="flex items-center gap-1 rounded-full bg-gradient-to-r from-[#C9A84C] to-[#A5792F] px-4 py-1.5 text-xs font-semibold text-[#17120A]">
                    <Crown className="h-3 w-3" /> Most chosen
                  </span>
                </div>
              )}

              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C9A84C]/10 text-[#C9A84C]">
                  {ICONS[pkg.icon]}
                </span>
                <h3 className="font-playfair text-xl font-bold text-[#F4EFE6]">{pkg.name}</h3>
              </div>

              <p className="mt-4 font-playfair text-4xl font-bold text-[#F4EFE6]">
                {pkg.price}<SurpriseUsdPrice plan={pkg.name} />
                <span className="text-sm font-normal text-[#8F8271]"> {pkg.period}</span>
              </p>
              <p className="mt-1 text-sm italic text-[#C9A84C]">{pkg.description}</p>

              <ul className="mt-6 flex-1 space-y-3">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-[#D5C9B4]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A84C]" />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href={surpriseEnquiryHref("other", pkg.name, "create-surprise-page")}
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all ${
                  pkg.highlighted
                    ? "bg-gradient-to-r from-[#C9A84C] to-[#A5792F] text-[#17120A] hover:shadow-[0_8px_30px_rgba(201,168,76,0.25)]"
                    : "border border-white/15 text-[#F4EFE6] hover:border-[#C9A84C]/40"
                }`}
              >
                {pkg.name === "Custom" ? "Talk to us" : pkg.cta}
              </a>
            </div>
          ))}
        </motion.div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center text-sm text-[#8F8271]">
          <p>Confirm the hosting period, access controls and delivery date with your quote.</p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C9A84C] underline-offset-2 hover:underline"
          >
            Not sure which fits? Ask us →
          </a>
        </div>
      </div>
    </section>
  );
}