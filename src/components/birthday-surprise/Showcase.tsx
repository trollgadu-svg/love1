"use client";

import { motion } from "framer-motion";
import {
  Camera,
  Mail,
  Clock,
  Music,
  Images,
  Video,
  Gift,
  Heart,
} from "lucide-react";

const showcaseItems = [
  {
    icon: Camera,
    title: "Birthday Memories",
    description:
      "A curated collection of your favorite moments, presented like a museum of your love.",
    emoji: "📸",
  },
  {
    icon: Mail,
    title: "Letters",
    description:
      "Heartfelt words that appear like handwritten pages, straight from your soul.",
    emoji: "💌",
  },
  {
    icon: Clock,
    title: "Countdown",
    description:
      "A dramatic timer that builds anticipation until the exact moment of their birthday.",
    emoji: "⏰",
  },
  {
    icon: Music,
    title: "Music",
    description:
      "Your special song playing softly in the background, setting the perfect mood.",
    emoji: "🎵",
  },
  {
    icon: Images,
    title: "Gallery",
    description:
      "A stunning photo gallery that tells the story of your journey together.",
    emoji: "🖼️",
  },
  {
    icon: Video,
    title: "Videos",
    description:
      "Video messages from you and everyone who loves them, all in one place.",
    emoji: "🎬",
  },
  {
    icon: Gift,
    title: "Gift Box",
    description:
      "A beautifully animated gift box that reveals the surprise with a burst of magic.",
    emoji: "🎁",
  },
];

export default function Showcase() {
  return (
    <section
      className="relative overflow-hidden px-4 py-24 sm:px-6 sm:py-32"
      aria-label="Luxury Birthday Surprise Showcase"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-0 right-0 h-[400px] w-[400px] rounded-full bg-[#E91E63]/10 blur-[120px]" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-[#9C27B0]/10 blur-[120px]" />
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
            The Luxury Experience
          </p>
          <h2 className="font-playfair text-3xl font-bold text-white sm:text-5xl">
            Every Detail, Crafted to Perfection
          </h2>
          <p className="luxury-serif mt-6 text-lg text-white/70">
            From the first glance to the final confetti, every element of your
            digital birthday surprise is designed to feel premium, personal,
            and deeply emotional.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {showcaseItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
              className="card-lift glass-premium group relative overflow-hidden rounded-3xl p-8"
            >
              <div className="glass-sweep" aria-hidden="true" />
              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500/20 to-purple-600/20 transition-colors group-hover:from-pink-500/30 group-hover:to-purple-600/30">
                    <item.icon className="h-7 w-7 text-pink-400" />
                  </div>
                  <span className="text-3xl transition-transform group-hover:scale-125">
                    {item.emoji}
                  </span>
                </div>
                <h3 className="font-playfair mt-6 text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="luxury-serif mt-3 text-sm leading-relaxed text-white/60">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Final showcase card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-pink-500/20 to-purple-600/20 p-8"
          >
            <div className="glass-sweep" aria-hidden="true" />
            <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
              <Heart className="h-10 w-10 fill-pink-500 text-pink-500" />
              <h3 className="font-playfair mt-4 text-xl font-semibold text-white">
                All of This, Wrapped in Love
              </h3>
              <p className="luxury-serif mt-3 text-sm leading-relaxed text-white/60">
                Your digital birthday surprise is more than a website. It's a
                love letter, a time capsule, and a celebration — all in one.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}