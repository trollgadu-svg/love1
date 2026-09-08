"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Check, Crown, Sparkles } from "lucide-react";
import { packages, comparisonMatrix } from "./constants";
import { fadeUp, staggerContainer, viewportOnce } from "./Animations";

function CheckIcon({ value }: { value: boolean | string }) {
  if (value === false) return <span className="text-white/20">—</span>;
  if (typeof value === "string") return <span className="text-sm text-pink-300">{value}</span>;
  return <Check className="h-5 w-5 text-emerald-400" />;
}

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="relative overflow-hidden px-4 py-24 sm:px-6" aria-label="Pricing">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-pink-400">Pricing</span>
          <h2 className="font-playfair mt-4 text-3xl font-bold text-white sm:text-5xl">
            Invest in Forever
          </h2>
          <p className="luxury-serif mt-4 text-lg text-white/60">
            Less than a dinner date. Worth a lifetime of memories.
          </p>

          <div className="mt-8 inline-flex items-center gap-4 rounded-full glass-premium px-6 py-3">
            <span className={`text-sm ${!yearly ? "text-white" : "text-white/50"}`}>Monthly</span>
            <button
              onClick={() => setYearly(!yearly)}
              className={`relative h-7 w-14 rounded-full transition-colors ${yearly ? "bg-pink-500" : "bg-white/20"}`}
              aria-label="Toggle yearly pricing"
            >
              <motion.span
                animate={{ x: yearly ? 28 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="absolute left-1 top-1 h-5 w-5 rounded-full bg-white"
              />
            </button>
            <span className={`text-sm ${yearly ? "text-white" : "text-white/50"}`}>
              Yearly <span className="text-emerald-400">Save 20%</span>
            </span>
          </div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-16 grid gap-6 lg:grid-cols-3"
        >
          {packages.map((pkg) => (
            <motion.div
              key={pkg.name}
              variants={fadeUp}
              className={`relative rounded-3xl p-8 ${
                pkg.highlight
                  ? "bg-gradient-to-b from-pink-500/20 to-rose-500/5 border border-pink-400/30 shadow-[0_0_60px_rgba(236,72,153,0.15)]"
                  : "glass-premium"
              }`}
            >
              {pkg.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="flex items-center gap-1 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-4 py-1.5 text-xs font-semibold text-white">
                    <Crown className="h-3 w-3" /> Most Popular
                  </span>
                </div>
              )}
              <h3 className="font-playfair text-2xl font-semibold text-white">{pkg.name}</h3>
              <p className="mt-1 text-sm text-white/50">{pkg.tagline}</p>
              <p className="mt-6 font-playfair text-4xl font-bold text-white">
                {yearly ? pkg.yearlyPrice : pkg.price}
                <span className="text-sm font-normal text-white/40"> / one-time</span>
              </p>
              <ul className="mt-8 space-y-3">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-white/70">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-pink-400" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#instagram"
                className={`mt-8 flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all ${
                  pkg.highlight
                    ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:shadow-[0_8px_32px_rgba(236,72,153,0.3)]"
                    : "glass-premium-strong text-white hover:bg-white/10"
                }`}
              >
                <Sparkles className="h-4 w-4" />
                {pkg.cta}
              </a>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-20 overflow-x-auto">
          <table className="w-full min-w-[600px] text-left">
            <thead>
              <tr className="border-b border-white/10">
                <th className="pb-4 text-sm font-semibold text-white/60">Feature</th>
                <th className="pb-4 text-sm font-semibold text-white">Starter</th>
                <th className="pb-4 text-sm font-semibold text-pink-400">Premium</th>
                <th className="pb-4 text-sm font-semibold text-white">Luxury</th>
              </tr>
            </thead>
            <tbody>
              {comparisonMatrix.map((row) => (
                <tr key={row.feature} className="border-b border-white/5">
                  <td className="py-3 text-sm text-white/70">{row.feature}</td>
                  <td className="py-3"><CheckIcon value={row.starter} /></td>
                  <td className="py-3"><CheckIcon value={row.premium} /></td>
                  <td className="py-3"><CheckIcon value={row.luxury} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}