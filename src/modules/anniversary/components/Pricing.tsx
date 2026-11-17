"use client";

import { surpriseEnquiryHref } from "@/lib/surprise-enquiry";
import SurprisePriceNote, { SurpriseUsdPrice } from "@/components/surprise/SurprisePriceNote";
import { motion } from "framer-motion";
import { Check, Crown, Sparkles } from "lucide-react";
import { packages } from "../data/pricing";
import { fadeUp, staggerContainer, viewportOnce } from "../utils/animations";

export default function Pricing() {
  return (
    <section
      id="pricing"
      aria-label="Pricing"
      className="relative overflow-hidden px-4 py-20 sm:px-6"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-[#c9a84c]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#a5792f]">
            Packages
          </p>
          <h2 className="mt-4 font-playfair text-4xl font-extrabold tracking-tight text-[#3a1726] sm:text-5xl">
            Choose the gift that fits your story.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#5c4a43]">
            One-time pricing. No subscriptions. Just a surprise they&rsquo;ll keep.
          </p>
        </div>

        <SurprisePriceNote />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4"
        >
          {packages.map((pkg) => (
            <motion.div
              key={pkg.name}
              variants={fadeUp}
              className={`relative flex flex-col rounded-3xl border p-7 ${
                pkg.popular
                  ? "border-[#c9a84c]/50 bg-gradient-to-b from-[#f7efe3] to-[#f0e2c8] shadow-[0_20px_50px_rgba(165,121,47,0.18)]"
                  : "border-[#c9a84c]/20 bg-white/60 shadow-[0_12px_30px_rgba(93,35,51,0.06)]"
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#8b3a5a] px-4 py-1 text-xs font-semibold text-[#fff9f5] shadow">
                    <Crown className="h-3 w-3" /> Most Popular
                  </span>
                </div>
              )}
              <h3 className="font-playfair text-xl font-bold text-[#3a1726]">{pkg.name}</h3>
              <p className="mt-1 text-sm text-[#6d6455]">{pkg.tagline}</p>

              <p className="mt-6 font-playfair text-4xl font-extrabold text-[#3a1726]">
                {pkg.price}<SurpriseUsdPrice plan={pkg.name} />
                {pkg.price !== "Custom" && <span className="text-base font-normal text-[#6d6455]"> / one-time</span>}
              </p>

              <ul className="mt-6 flex-1 space-y-2.5">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-[#5c4a43]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8b3a5a]" />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href={surpriseEnquiryHref("anniversary", pkg.name, "anniversary-surprise")}
                className={`mt-7 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
                  pkg.popular
                    ? "bg-[#8b3a5a] text-[#fff9f5] hover:bg-[#7a2f4d]"
                    : "border border-[#8b3a5a]/25 text-[#8b3a5a] hover:bg-[#8b3a5a]/5"
                }`}
              >
                <Sparkles className="h-4 w-4" /> {pkg.cta}
              </a>
            </motion.div>
          ))}
        </motion.div>

        <p className="mt-8 text-center text-sm text-[#6d6455]">
          Live in a different region or need something bespoke?{" "}
          <a href="#instagram" className="font-medium text-[#8b3a5a] underline underline-offset-4">
            Message us on Instagram
          </a>{" "}
          and we&rsquo;ll craft a price around your story.
        </p>
      </div>
    </section>
  );
}