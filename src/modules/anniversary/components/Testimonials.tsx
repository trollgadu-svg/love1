"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { testimonials } from "../data/how-it-works";
import { fadeUp, staggerContainer, viewportOnce } from "../utils/animations";

export default function Testimonials() {
  return (
    <section
      aria-label="Love stories shared"
      className="relative overflow-hidden px-4 py-20 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#a5792f]">
            Love stories shared
          </p>
          <h2 className="mt-4 font-playfair text-4xl font-extrabold tracking-tight text-[#3a1726] sm:text-5xl">
            The moment it clicked.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#5c4a43]">
            A few words from couples who opened their surprise with us.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 md:grid-cols-2"
        >
          {testimonials.map((t) => (
            <motion.figure
              key={t.name}
              variants={fadeUp}
              className="relative rounded-3xl border border-[#c9a84c]/20 bg-white/60 p-7 shadow-[0_12px_30px_rgba(93,35,51,0.06)]"
            >
              <Quote aria-hidden="true" className="absolute right-6 top-6 h-8 w-8 text-[#c9a84c]/20" />
              <div className="flex items-center gap-1" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-[#c9a84c] text-[#c9a84c]" />
                ))}
              </div>
              <blockquote className="mt-4 font-playfair text-lg italic leading-relaxed text-[#3a1726]">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="mt-6 flex items-center justify-between">
                <div>
                  <figcaption className="font-semibold text-[#3a1726]">{t.name}</figcaption>
                  <p className="text-xs text-[#6d6455]">{t.relationship}</p>
                </div>
                <span
                  className="rounded-full border border-[#8b3a5a]/20 bg-[#8b3a5a]/5 px-3 py-1 text-xs font-medium text-[#8b3a5a]"
                >
                  {t.experience}
                </span>
              </div>
            </motion.figure>
          ))}
        </motion.div>

        <p className="mt-6 text-center text-xs text-[#6d6455]">
          Shared with permission, as examples of the experience.
        </p>
      </div>
    </section>
  );
}