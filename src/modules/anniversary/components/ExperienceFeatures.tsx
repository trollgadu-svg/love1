"use client";

import { motion } from "framer-motion";
import {
  BookOpen, Image, Mail, History, Music, Video, Clock, Lock, Compass, Gem,
} from "lucide-react";
import { featureItems } from "../data/features";
import { fadeUp, staggerContainer, viewportOnce } from "../utils/animations";

const ICON_MAP = {
  book: BookOpen,
  image: Image,
  mail: Mail,
  history: History,
  music: Music,
  video: Video,
  clock: Clock,
  lock: Lock,
  compass: Compass,
  gem: Gem,
} as const;

export default function ExperienceFeatures() {
  return (
    <section
      aria-label="What can you create"
      className="relative overflow-hidden px-4 py-20 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#a5792f]">
            What can you create
          </p>
          <h2 className="mt-4 font-playfair text-4xl font-extrabold tracking-tight text-[#3a1726] sm:text-5xl">
            Everything that belongs to the two of you.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#5c4a43]">
            Every piece of your story has a place. Bring the ones that matter most.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {featureItems.map((feature) => {
            const Icon = ICON_MAP[feature.icon as keyof typeof ICON_MAP];
            return (
              <motion.a
                key={feature.title}
                href="#experiences"
                variants={fadeUp}
                className="group relative overflow-hidden rounded-2xl border border-[#c9a84c]/15 bg-white/55 p-6 shadow-[0_10px_30px_rgba(93,35,51,0.05)] transition-shadow duration-500 hover:shadow-[0_18px_45px_rgba(93,35,51,0.12)]"
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                />
                <div className="relative z-10">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/70 shadow-sm transition-transform duration-500 group-hover:scale-110">
                    <Icon className="h-5 w-5 text-[#8b3a5a]" />
                  </div>
                  <h3 className="mt-4 font-semibold text-[#3a1726]">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5c4a43]">
                    {feature.description}
                  </p>
                </div>
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}