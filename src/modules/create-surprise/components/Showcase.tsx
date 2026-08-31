"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CakeSlice, CalendarHeart, Gem, Play } from "lucide-react";
import { experiences } from "../data/experiences";
import { requestDemoOpen } from "../utils/demoBus";

export default function Showcase() {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-[#0D0812] px-4 py-20 sm:px-6 sm:py-28" aria-label="Premium showcase">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#C9A84C]">The gallery</p>
          <h2 className="mt-4 font-playfair text-4xl font-bold tracking-tight text-[#F4EFE6] sm:text-5xl">
            Three worlds, one studio.
          </h2>
          <p className="luxury-serif mx-auto mt-5 max-w-xl text-lg text-[#A0927E]">
            Hover a panel — the light changes, the preview moves, and the way in appears.
          </p>
        </div>
      </div>

      <div className="scrollbar-hide mx-auto mt-14 flex max-w-full gap-5 overflow-x-auto px-6 pb-6 sm:px-10 snap-x snap-mandatory">
        {experiences.map((exp, i) => {
          const { colorScheme } = exp;
          return (
            <motion.div
              key={exp.id}
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: 60 }}
              whileInView={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group relative h-[440px] w-[82vw] shrink-0 snap-start overflow-hidden rounded-3xl border border-white/10 sm:w-[420px] lg:w-[460px]"
              style={{ background: colorScheme.surface }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-700 group-hover:opacity-100"
                style={{ background: `radial-gradient(circle at 70% 20%, ${colorScheme.primary}22, transparent 60%)` }}
              />

              <div className="relative z-10 flex h-full flex-col p-8 sm:p-10">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.4em]" style={{ color: colorScheme.primary }}>
                    {exp.theme}
                  </span>
                  {exp.id === "birthday" && <CakeSlice className="h-5 w-5" style={{ color: colorScheme.primary }} />}
                  {exp.id === "anniversary" && <CalendarHeart className="h-5 w-5" style={{ color: colorScheme.primary }} />}
                  {exp.id === "proposal" && <Gem className="h-5 w-5" style={{ color: colorScheme.primary }} />}
                </div>

                <div className="mt-14">
                  <motion.div
                    className="relative h-36 w-full overflow-hidden rounded-2xl border border-white/10 transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.03]"
                    style={{ background: `linear-gradient(140deg, ${colorScheme.primary}22, transparent)` }}
                  >
                    {exp.id === "birthday" && (
                      <div className="flex h-full items-center justify-center gap-3">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F6C15C]/40 bg-[#F6C15C]/10">
                          <Play className="h-6 w-6 text-[#F6C15C]" />
                        </div>
                        <span className="font-playfair text-xl font-bold text-[#FDF6EE]">03:02</span>
                      </div>
                    )}
                    {exp.id === "anniversary" && (
                      <div className="flex h-full flex-col justify-center gap-2 px-6">
                        {["2019", "2021", "2025"].map((y) => (
                          <div key={y} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full" style={{ background: colorScheme.primary }} />
                            <span className="text-xs text-[#F7F1E6]">{y}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    {exp.id === "proposal" && (
                      <div className="flex h-full items-center justify-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D8C49A] shadow-[0_0_40px_rgba(216,196,154,0.2)]">
                          <Gem className="h-6 w-6 text-[#D8C49A]" />
                        </div>
                      </div>
                    )}
                  </motion.div>
                </div>

                <h3 className="mt-7 font-playfair text-3xl font-bold text-[#F4EFE6]">{exp.heading}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed" style={{ color: colorScheme.muted }}>
                  {exp.subheading}
                </p>

                <div className="mt-auto flex items-center gap-3 pt-8 translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:opacity-100">
                  <Link
                    href={exp.route}
                    className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[#0B0710]"
                    style={{ background: `linear-gradient(120deg, ${colorScheme.primary}, ${colorScheme.secondary})` }}
                  >
                    {exp.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => requestDemoOpen(exp.id as "birthday" | "anniversary" | "proposal")}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2.5 text-xs font-medium text-white/70 transition-colors hover:border-white/40 hover:text-white"
                  >
                    <Play className="h-3 w-3" />
                    Demo
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}

        <div className="flex h-[440px] w-[72vw] shrink-0 snap-start flex-col items-center justify-center rounded-3xl border border-[#C9A84C]/25 bg-gradient-to-br from-[#C9A84C]/10 to-[#0B0710] px-8 text-center sm:w-[380px]">
          <h3 className="font-playfair text-2xl font-bold text-[#F4EFE6]">
            Can&apos;t decide?
          </h3>
          <p className="luxury-serif mt-3 max-w-xs text-base text-[#A0927E]">
            The personality selector points you to the experience built for how you love.
          </p>
          <a
            href="#personality"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C9A84C] to-[#A5792F] px-6 py-3 text-sm font-semibold text-[#17120A]"
          >
            Find my match
          </a>
        </div>
      </div>
    </section>
  );
}