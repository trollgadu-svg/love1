"use client";

import { motion } from "framer-motion";
import {
  Timer, Lock, Shield, Palette, Type, Image, Video, Music, History, BookOpen,
  Gift, Sparkles, Users, Brush, Wand2, Zap, Server, Cloud, Smartphone, Tablet,
  Monitor, Search, Infinity, Share2,
} from "lucide-react";
import { features } from "./constants";
import { fadeUp, staggerContainer, viewportOnce } from "./Animations";

const iconMap: Record<string, typeof Timer> = {
  timer: Timer,
  lock: Lock,
  shield: Shield,
  palette: Palette,
  type: Type,
  image: Image,
  video: Video,
  music: Music,
  history: History,
  book: BookOpen,
  gift: Gift,
  sparkles: Sparkles,
  users: Users,
  brush: Brush,
  wand: Wand2,
  bolt: Zap,
  server: Server,
  cloud: Cloud,
  smartphone: Smartphone,
  tablet: Tablet,
  monitor: Monitor,
  search: Search,
  infinity: Infinity,
  share: Share2,
};

export default function FeatureGrid() {
  return (
    <section className="relative overflow-hidden px-4 py-24 sm:px-6" aria-label="Premium Features">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-pink-400">Features</span>
          <h2 className="font-playfair mt-4 text-3xl font-bold text-white sm:text-5xl">
            Everything Your Love Story Deserves
          </h2>
          <p className="luxury-serif mt-4 text-lg text-white/60">
            Twenty-four premium features, engineered to make your partner feel like the most loved person alive.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {features.map((feature) => {
            const Icon = iconMap[feature.icon] ?? Sparkles;
            return (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                className="glass-premium card-lift group rounded-2xl p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500/20 to-rose-500/10 transition-transform group-hover:scale-110">
                  <Icon className="h-6 w-6 text-pink-400" />
                </div>
                <h3 className="mt-4 font-semibold text-white">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/50">{feature.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}