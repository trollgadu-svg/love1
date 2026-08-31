"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { anniversaryStyles } from "../data/styles";
import { fadeUp, staggerContainer, viewportOnce } from "../utils/animations";

export default function AnniversaryStyles() {
  return (
    <section
      aria-label="Anniversary styles"
      className="relative overflow-hidden px-4 py-20 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#a5792f]">
            Anniversary styles
          </p>
          <h2 className="mt-4 font-playfair text-4xl font-extrabold tracking-tight text-[#3a1726] sm:text-5xl">
            One story, six ways to tell it.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#5c4a43]">
            Every style is hand-crafted. Find the one that already sounds like you two.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {anniversaryStyles.map((style, i) => (
            <motion.div
              key={style.id}
              variants={fadeUp}
              className={`group relative overflow-hidden rounded-3xl border border-[#c9a84c]/20 bg-white/55 p-5 shadow-[0_12px_30px_rgba(93,35,51,0.06)] transition-shadow duration-500 hover:shadow-[0_20px_50px_rgba(93,35,51,0.12)]`}
            >
              {/* Different composition per style */}
              <div
                className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${style.gradient} ${
                  i % 3 === 0 ? "h-40" : i % 3 === 1 ? "h-32" : "h-36"
                }`}
              >
                <div className="flex h-full items-center justify-center px-4">
                  <div className="text-center">
                    <Heart className={`mx-auto h-6 w-6 drop-shadow ${style.accentClass} opacity-80`} />
                    <p className={`mt-2 font-playfair text-lg font-bold ${style.accentClass}`}>
                      {style.name}
                    </p>
                  </div>
                </div>
                <span className="absolute right-3 top-3 rounded-full bg-white/50 px-2 py-0.5 text-[10px] font-medium text-[#3a1726] backdrop-blur">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="mt-4">
                <h3 className="font-semibold text-[#3a1726]">{style.name}</h3>
                <p className="mt-1 text-sm text-[#5c4a43]">{style.description}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full border border-[#c9a84c]/20 bg-[#c9a84c]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#a5792f]"
                  >
                    {style.vibe}
                  </span>
                  <span className="text-[11px] text-[#6d6455]">{style.fontPair}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}