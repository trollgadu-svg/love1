"use client";

import { surprisePrices, surpriseEnquiryHref } from "@/lib/surprise-enquiry";
import SurprisePriceNote, { SurpriseUsdPrice } from "@/components/surprise/SurprisePriceNote";
import { motion } from "framer-motion";
import { Check, Crown, Sparkles, Gift, ArrowRight } from "lucide-react";

const packages = [
  {
    name: "Basic",
    price: `₹${surprisePrices.Essential.toLocaleString("en-IN")}`,
    period: "one-time",
    icon: Gift,
    description: "A beautiful start to your surprise journey.",
    features: [
      "Live countdown timer",
      "Photo gallery (up to 20 photos)",
      "Birthday love letter",
      "Music player",
      "Secret link access",
      "Mobile optimized",
      "Delivery date confirmed before ordering",
      "Hosting duration confirmed with your quote",
    ],
    highlighted: false,
    cta: "Start with Basic",
  },
  {
    name: "Premium",
    price: `₹${surprisePrices.Premium.toLocaleString("en-IN")}`,
    period: "one-time",
    icon: Sparkles,
    description: "The most popular choice for unforgettable surprises.",
    features: [
      "Everything in Basic",
      "Unlimited photos",
      "Memory timeline",
      "Video surprise",
      "Guest wishes",
      "Confetti effects",
      "Theme selection",
      "Password protection",
      "Cloud backup",
      "Priority support",
    ],
    highlighted: true,
    cta: "Choose Premium",
  },
  {
    name: "Luxury",
    price: `₹${surprisePrices.Signature.toLocaleString("en-IN")}`,
    period: "one-time",
    icon: Crown,
    description: "The ultimate premium birthday experience.",
    features: [
      "Everything in Premium",
      "Custom domain",
      "Advanced animations",
      "Multiple video messages",
      "Personalized design consultation",
      "Dedicated support manager",
      "Priority hosting",
      "Extended cloud storage",
      "Premium themes",
      "White-glove setup",
    ],
    highlighted: false,
    cta: "Go Luxury",
  },
];

export default function Packages() {
  return (
    <section
      id="packages"
      className="relative overflow-hidden px-4 py-24 sm:px-6 sm:py-32"
      aria-label="Birthday Surprise Packages and Pricing"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-0 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[#E91E63]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="editorial-subheading mb-4 text-pink-400">
            Simple, Transparent Pricing
          </p>
          <h2 className="font-playfair text-3xl font-bold text-white sm:text-5xl">
            Choose How Much Magic You Want
          </h2>
          <p className="luxury-serif mt-6 text-lg text-white/70">
            Choose a package for their birthday, then request a preview and confirm delivery and hosting with the team.
          </p>
        </motion.div>
        <SurprisePriceNote />

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className={`relative rounded-3xl p-8 ${
                pkg.highlighted
                  ? "bg-gradient-to-b from-pink-500/20 to-purple-600/20 border border-pink-500/30 shadow-[0_20px_80px_rgba(236,72,153,0.2)] lg:-mt-4 lg:mb-4"
                  : "glass-premium"
              }`}
            >
              {pkg.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="flex items-center gap-1 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-4 py-1.5 text-xs font-semibold text-white shadow-lg">
                    <Sparkles className="h-3 w-3" />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="flex items-center gap-3">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                    pkg.highlighted
                      ? "bg-gradient-to-br from-pink-500 to-rose-500"
                      : "bg-white/10"
                  }`}
                >
                  <pkg.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-playfair text-2xl font-bold text-white">
                  {pkg.name}
                </h3>
              </div>

              <p className="luxury-serif mt-4 text-sm text-white/60">
                {pkg.description}
              </p>

              <div className="mt-6 flex items-baseline gap-2">
                <span className="font-playfair text-5xl font-bold text-white">
                  {pkg.price}
                  <SurpriseUsdPrice plan={pkg.name} />
                </span>
                <span className="text-sm text-white/50">{pkg.period}</span>
              </div>

              <ul className="mt-8 space-y-3">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check
                      className={`mt-0.5 h-5 w-5 shrink-0 ${
                        pkg.highlighted ? "text-pink-400" : "text-white/40"
                      }`}
                    />
                    <span className="text-sm text-white/70">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={surpriseEnquiryHref("birthday", pkg.name, "birthday-surprise")}
                className={`mt-8 flex items-center justify-center gap-2 rounded-full py-4 text-sm font-semibold transition-all ${
                  pkg.highlighted
                    ? "btn-gold bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-[0_8px_32px_rgba(236,72,153,0.3)]"
                    : "bg-white/5 text-white hover:bg-white/10"
                }`}
              >
                {pkg.cta}
                <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 text-center text-sm text-white/50"
        >
          Request a quote before paying. Confirm the features, delivery date, revision scope and cancellation terms for your surprise.
        </motion.p>
      </div>
    </section>
  );
}