"use client";

import { motion } from "framer-motion";
import { Heart, Diamond, Clock, Globe } from "lucide-react";
import { stats, loveReasons } from "./constants";
import { fadeUp, staggerContainer, viewportOnce } from "./Animations";

const iconMap = {
  heart: Heart,
  diamond: Diamond,
  clock: Clock,
  globe: Globe,
};

export default function WhyCouplesLove() {
  return (
    <section className="relative overflow-hidden px-4 py-24 sm:px-6" aria-label="Why Couples Love LoveVerse">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-pink-400">Why LoveVerse</span>
          <h2 className="font-playfair mt-4 text-3xl font-bold text-white sm:text-5xl">
            Why Couples Choose Us
          </h2>
          <p className="luxury-serif mt-4 text-lg text-white/60">
            Because a gift should feel like a love letter, not a transaction.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {loveReasons.map((reason) => {
            const Icon = iconMap[reason.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={reason.title}
                variants={fadeUp}
                className="glass-premium card-lift group rounded-3xl p-8"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500/20 to-rose-500/10 transition-transform group-hover:scale-110">
                  <Icon className="h-7 w-7 text-pink-400" />
                </div>
                <h3 className="font-playfair mt-6 text-xl font-semibold text-white">{reason.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{reason.text}</p>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-16 grid grid-cols-2 gap-6 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <motion.div key={stat.label} variants={fadeUp} className="text-center">
              <p className="gold-shimmer font-playfair text-4xl font-bold sm:text-5xl">{stat.value}</p>
              <p className="mt-2 text-sm text-white/50">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}