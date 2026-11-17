"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  MousePointerClick, Wand2, Images, SlidersHorizontal, Eye, Link2, HeartHandshake,
} from "lucide-react";

const STEPS = [
  { icon: MousePointerClick, title: "Choose your moment", text: "Birthday, anniversary, proposal — or something with no name yet." },
  { icon: Wand2, title: "Choose your experience", text: "Pick the flow that matches the feeling you're going for." },
  { icon: Images, title: "Add your memories", text: "Photos and the little stories that go with them." },
  { icon: SlidersHorizontal, title: "Personalize everything", text: "Names, message, music, colors, typography, timing." },
  { icon: Eye, title: "Preview it", text: "Watch the whole thing exactly as they will — before anything is sent." },
  { icon: Link2, title: "Share the private link", text: "At the perfect moment, only you decide when." },
  { icon: HeartHandshake, title: "Watch their reaction", text: "The part you'll keep telling people about." },
];

export default function HowItWorks() {
  const reduce = useReducedMotion();
  return (
    <section id="how-it-works" className="relative overflow-hidden bg-[#0B0710] px-4 py-20 sm:px-6 sm:py-28" aria-label="How it works">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#C9A84C]">The journey</p>
          <h2 className="mt-4 font-playfair text-4xl font-bold tracking-tight text-[#F4EFE6] sm:text-5xl">
            From idea to &ldquo;open it.&rdquo;
          </h2>
          <p className="luxury-serif mx-auto mt-5 max-w-xl text-lg text-[#A0927E]">
            Seven small steps between now and their reaction — none of them need design skills.
          </p>
        </div>

        <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40 }}
                whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative border-t border-[#C9A84C]/20 pt-8"
              >
                <div className="flex items-center gap-4">
                  <span className="font-playfair text-3xl font-bold text-[#C9A84C]/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <Icon className="h-5 w-5 text-[#C9A84C]" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#F4EFE6]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A0927E]">{step.text}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="mx-auto mt-16 max-w-2xl text-center">
          <p className="luxury-serif text-lg italic text-[#A0927E]">
            Include your occasion, reveal date and time zone in an enquiry. Confirm the preview and delivery schedule with the team before ordering.
          </p>
        </div>
      </div>
    </section>
  );
}