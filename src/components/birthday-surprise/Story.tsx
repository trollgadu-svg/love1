"use client";

import { motion } from "framer-motion";
import { Heart, Camera, Music, Gift, Sparkles, MessageCircle } from "lucide-react";

const timelineItems = [
  {
    icon: Camera,
    title: "The First Photo",
    description:
      "Every love story begins with a single moment. A photo that froze time and made your heart skip a beat. That's where the magic starts.",
    year: "The Beginning",
  },
  {
    icon: MessageCircle,
    title: "The First Message",
    description:
      "Late-night conversations that turned into something more. Words that became promises, and promises that became a lifetime.",
    year: "Growing Closer",
  },
  {
    icon: Music,
    title: "Your Song",
    description:
      "Every couple has a song. A melody that instantly transports you back to that dance, that drive, that moment you both knew.",
    year: "Our Rhythm",
  },
  {
    icon: Gift,
    title: "The Surprise",
    description:
      "Now it's your turn to create a moment they'll never forget. A digital birthday surprise that captures every heartbeat of your journey.",
    year: "Today",
  },
];

export default function Story() {
  return (
    <section
      className="relative overflow-hidden px-4 py-24 sm:px-6 sm:py-32"
      aria-label="The Story Behind Digital Birthday Surprises"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-0 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-[#E91E63]/10 blur-[120px]" />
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
            Why Birthdays Become Unforgettable
          </p>
          <h2 className="font-playfair text-3xl font-bold text-white sm:text-5xl">
            Some Moments Deserve More Than a Card
          </h2>
          <p className="luxury-serif mt-6 text-lg text-white/70">
            A birthday isn't just a date on the calendar. It's the day the
            universe gave you someone who changed everything. And when that day
            comes around, they deserve to feel how much they mean to you — in a
            way that words alone can't capture.
          </p>
        </motion.div>

        <div className="relative mt-20">
          {/* Vertical line */}
          <div
            className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-pink-500/50 via-purple-500/30 to-transparent sm:left-1/2"
            aria-hidden="true"
          />

          <div className="space-y-16">
            {timelineItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`relative flex flex-col gap-4 pl-12 sm:w-1/2 sm:pl-0 ${
                  index % 2 === 0
                    ? "sm:pr-16 sm:text-right"
                    : "sm:ml-auto sm:pl-16"
                }`}
              >
                <div
                  className={`absolute left-4 top-1 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-purple-600 shadow-[0_0_20px_rgba(236,72,153,0.4)] sm:left-auto ${
                    index % 2 === 0
                      ? "sm:-right-4 sm:translate-x-1/2"
                      : "sm:-left-4 sm:-translate-x-1/2"
                  }`}
                  aria-hidden="true"
                >
                  <item.icon className="h-4 w-4 text-white" />
                </div>

                <div className="glass-premium rounded-3xl p-6 sm:p-8">
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-pink-400">
                    {item.year}
                  </p>
                  <h3 className="font-playfair mt-2 text-xl font-semibold text-white sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="luxury-serif mt-3 text-base text-white/70">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mx-auto mt-20 max-w-2xl text-center"
        >
          <div className="glass-premium-strong rounded-3xl p-8 sm:p-10">
            <Heart className="mx-auto h-10 w-10 fill-pink-500 text-pink-500" />
            <p className="luxury-serif mt-4 text-xl text-white/80">
              "The best gifts aren't the ones you buy. They're the ones that
              make someone feel seen, heard, and deeply loved."
            </p>
            <p className="mt-4 text-sm font-medium text-pink-400">
              — The LoveVerse Philosophy
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}