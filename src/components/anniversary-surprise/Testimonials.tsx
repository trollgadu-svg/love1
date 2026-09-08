"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { testimonials } from "./constants";
import { fadeUp, staggerContainer, viewportOnce } from "./Animations";

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden px-4 py-24 sm:px-6" aria-label="Customer Stories">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-pink-400">Love Stories</span>
          <h2 className="font-playfair mt-4 text-3xl font-bold text-white sm:text-5xl">
            Real Couples. Real Tears. Real Joy.
          </h2>
          <p className="luxury-serif mt-4 text-lg text-white/60">
            Thousands of couples have made their partners cry happy tears with LoveVerse.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={fadeUp}
              className={`glass-premium card-lift group relative rounded-3xl bg-gradient-to-br ${t.gradient} p-8`}
            >
              <Quote className="absolute right-6 top-6 h-8 w-8 text-white/10" />
              <div className="flex items-center gap-1">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="luxury-serif mt-4 text-white/80">{t.quote}</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-pink-500/30 to-rose-500/20 text-2xl">
                  {t.emoji}
                </div>
                <div>
                  <p className="font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-white/50">{t.location}</p>
                </div>
              </div>
              <span className="mt-4 inline-block rounded-full bg-pink-500/10 px-3 py-1 text-xs text-pink-300">
                {t.anniversary}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}