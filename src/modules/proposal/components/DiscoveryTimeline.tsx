"use client";

import { motion } from "framer-motion";
import { discoverItems } from "../constants";

export default function DiscoveryTimeline() {
  return (
    <section className="relative overflow-hidden px-4 py-24 sm:px-6" aria-label="What they'll discover">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#c9a84c]">In their hands</p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#f4efe6] sm:text-5xl">
            What they&apos;ll discover.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#a0927e]">
            A proposal isn&apos;t one page — it&apos;s a sequence of quiet reveals, each one drawing them closer to the question.
          </p>
        </div>

        <div className="relative mt-16">
          {/* rail */}
          <div aria-hidden="true" className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-[#c9a84c]/0 via-[#c9a84c]/40 to-[#c9a84c]/0" />

          <div className="space-y-12">
            {discoverItems.map((item, i) => {
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={item.index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative flex items-center ${left ? "justify-start" : "justify-end"}`}
                >
                  {/* node */}
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 z-10 flex h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c9a84c] bg-[#0B0710]"
                  />
                  <div className={`w-full sm:w-[46%] ${left ? "sm:pr-0" : "sm:pl-0"}`}>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-[#c9a84c]/25">
                      <div className={`flex items-center gap-3 ${left ? "" : "sm:flex-row-reverse sm:text-right"}`}>
                        <span className="text-sm font-semibold tracking-widest text-[#c9a84c]/70">{item.index}</span>
                        <span className="text-[11px] uppercase tracking-[0.18em] text-[#8f8271]">{item.caption}</span>
                      </div>
                      <h3 className="mt-2 text-xl font-bold text-[#f4efe6]">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#a0927e]">{item.blurb}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
