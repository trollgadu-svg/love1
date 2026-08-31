"use client";

import { motion } from "framer-motion";
import { Package, Palette, Eye, Send, PartyPopper, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: Package,
    step: "01",
    title: "Choose Package",
    description:
      "Select the package that matches how extraordinary you want their birthday to be.",
  },
  {
    icon: Palette,
    step: "02",
    title: "Customize",
    description:
      "Upload photos, write your love letter, add music, and pick a theme that feels like you.",
  },
  {
    icon: Eye,
    step: "03",
    title: "Review",
    description:
      "Preview your surprise and make sure every detail is perfect before the big reveal.",
  },
  {
    icon: Send,
    step: "04",
    title: "Send",
    description:
      "Share the secret link on their birthday. Watch their face light up with joy.",
  },
  {
    icon: PartyPopper,
    step: "05",
    title: "Celebrate",
    description:
      "They experience the magic — countdown, gallery, letter, music, and confetti.",
  },
];

export default function HowItWorks() {
  return (
    <section
      className="relative overflow-hidden px-4 py-24 sm:px-6 sm:py-32"
      aria-label="How to Create a Digital Birthday Surprise"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-0 left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-[#E91E63]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="editorial-subheading mb-4 text-pink-400">
            Simple As 1-2-3
          </p>
          <h2 className="font-playfair text-3xl font-bold text-white sm:text-5xl">
            Create Their Surprise in Minutes
          </h2>
          <p className="luxury-serif mt-6 text-lg text-white/70">
            No technical skills needed. No complicated tools. Just love, and a
            few simple steps to turn it into something unforgettable.
          </p>
        </motion.div>

        <div className="relative mt-20">
          {/* Horizontal line */}
          <div
            className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-pink-500/40 to-transparent lg:block"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 shadow-[0_8px_32px_rgba(236,72,153,0.3)]">
                    <step.icon className="h-7 w-7 text-white" />
                  </div>
                  <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[10px] font-bold text-[#1A0B2E]">
                    {step.step}
                  </span>
                </div>

                <h3 className="font-playfair mt-4 text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="luxury-serif mt-2 max-w-[220px] text-sm text-white/60">
                  {step.description}
                </p>

                {index < steps.length - 1 && (
                  <ArrowRight className="mt-4 hidden h-5 w-5 text-pink-400/50 lg:block" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}