"use client";

import { motion } from "framer-motion";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";
import { Flower2, MessageCircle, Image, ArrowRight } from "lucide-react";
import { fadeUp, staggerContainer, viewportOnce } from "../utils/animations";

const scatteredItems = [
  {
    icon: Flower2,
    text: "Flowers fade by morning.",
    detail: "Beautiful, but gone.",
  },
  {
    icon: MessageCircle,
    text: "Messages sink into chats.",
    detail: "Lost in the noise.",
  },
  {
    icon: Image,
    text: "Photos stay scattered across phones.",
    detail: "Rarely looked at again.",
  },
];

export default function StorySection() {
  const reduced = useHydratedReducedMotion();
  return (
    <section
      aria-label="Your love story deserves a home"
      className="relative overflow-hidden px-4 py-24 sm:px-6"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute left-1/2 top-40 h-72 w-72 -translate-x-1/2 rounded-full bg-[#c77e9a]/15 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-playfair text-4xl font-extrabold leading-tight tracking-tight text-[#3a1726] sm:text-6xl"
        >
          Some gifts are opened.
          <span className="block italic text-[#8b3a5a]">Some are remembered.</span>
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto mt-6 max-w-2xl text-lg text-[#5c4a43]"
        >
          Think about every gift you&rsquo;ve given. They fade, they get put away, they become
          part of the background. But the moments you keep — those live somewhere else.
        </motion.p>
      </div>

      {/* Scattered ordinary memories */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto mt-16 grid max-w-4xl gap-5 sm:grid-cols-3"
      >
        {scatteredItems.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.text}
              variants={fadeUp}
              className="rounded-2xl border border-[#c9a84c]/15 bg-white/50 p-6 text-left opacity-80"
            >
              <Icon className="h-6 w-6 text-[#a5792f]" />
              <p className="mt-3 font-medium text-[#3a1726]">{item.text}</p>
              <p className="mt-1 text-sm text-[#6d6455]">{item.detail}</p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Arrow down */}
      <div className="mt-10 flex justify-center">
        <motion.div
          animate={reduced ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[#c9a84c]/30 text-[#a5792f]"
        >
          <ArrowRight className="h-5 w-5 rotate-90" />
        </motion.div>
      </div>

      {/* Outcome - one beautiful experience */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto mt-10 max-w-4xl rounded-[2rem] border border-[#c9a84c]/25 bg-gradient-to-br from-[#fbf5ec] to-[#f2e6d8] p-8 text-center shadow-[0_30px_70px_rgba(93,35,51,0.1)] sm:p-12"
      >
        <p className="font-playfair text-3xl font-bold text-[#3a1726] sm:text-4xl">
          LoveVerse brings it all together.
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-[#5c4a43]">
          Your photos, your song, your favorite places, the words you&rsquo;ve saved — gathered
          into one private, cinematic place they can keep returning to. Not a gift that
          fades. A story that stays.
        </p>
      </motion.div>
    </section>
  );
}
