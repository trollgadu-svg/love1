"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Gift, Camera, Clock, Mail, Play, Music, Sparkles, Heart, RotateCcw, Video, Flame, PartyPopper } from "lucide-react";
import { timelineItems, galleryItems } from "./constants";
import type { DemoStep } from "./types";

export default function LiveDemo() {
  const [step, setStep] = useState<DemoStep>("envelope");
  const [showConfetti, setShowConfetti] = useState(false);

  return (
    <section id="demo" className="relative overflow-hidden px-4 py-24 sm:px-6" aria-label="Interactive Anniversary Surprise Demo">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-pink-400">Live Demo</span>
          <h2 className="font-playfair mt-4 text-3xl font-bold text-white sm:text-5xl">
            Experience It Yourself
          </h2>
          <p className="luxury-serif mt-4 text-lg text-white/60">
            This is exactly what your partner will see. Click through the entire journey.
          </p>
        </div>

        <div className="luxury-media-frame mt-12">
          <div className="relative overflow-hidden rounded-[calc(1.75rem-4px)] bg-gradient-to-br from-[#1A0B2E] to-[#2D1B4E] p-6 sm:p-10">
            <div className="glass-sweep" aria-hidden="true" />
            <div className="relative z-10">
              <AnimatePresence mode="wait">
                {step === "envelope" && (
                  <motion.div key="envelope" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center py-12">
                    <motion.button
                      onClick={() => setStep("gift")}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="group relative flex h-40 w-56 items-center justify-center"
                      aria-label="Open the envelope"
                    >
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-rose-500/20 to-pink-600/10" />
                      <Mail className="h-16 w-16 text-pink-300 transition-transform group-hover:-translate-y-2" />
                      <span className="absolute -bottom-2 rounded-full bg-pink-500/20 px-4 py-1 text-xs text-pink-200">
                        Tap to open
                      </span>
                    </motion.button>
                    <p className="mt-8 text-sm text-white/50">A letter sealed with love awaits…</p>
                  </motion.div>
                )}

                {step === "gift" && (
                  <motion.div key="gift" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center py-12">
                    <motion.button
                      onClick={() => setStep("letter")}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="group relative flex h-44 w-44 items-center justify-center"
                      aria-label="Open the gift"
                    >
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-400/20 to-rose-500/10 blur-xl" />
                      <Gift className="h-24 w-24 text-amber-300 transition-transform group-hover:scale-110" />
                    </motion.button>
                    <p className="mt-6 text-sm text-white/50">A gift just for you…</p>
                  </motion.div>
                )}

                {step === "letter" && (
                  <motion.div key="letter" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="py-8">
                    <div className="mx-auto max-w-2xl rounded-2xl bg-white/5 p-8">
                      <Heart className="mb-4 h-6 w-6 fill-pink-500 text-pink-500" />
                      <h3 className="font-playfair text-2xl font-semibold text-white">My Dearest,</h3>
                      <p className="luxury-serif mt-4 text-white/70">
                        On this day, the world became a little brighter. Because you exist. Because you chose to share your life with me. Every laugh, every tear, every quiet moment — they all led to this.
                      </p>
                      <p className="luxury-serif mt-4 text-white/70">
                        Happy Anniversary, my love. This is my heart, wrapped in pixels and code, sent across the universe just for you.
                      </p>
                      <p className="mt-6 text-sm text-pink-300">Forever yours, Your Love</p>
                      <button
                        onClick={() => setStep("music")}
                        className="mt-8 flex items-center gap-2 rounded-full bg-pink-500/20 px-6 py-3 text-sm font-semibold text-pink-200 transition-colors hover:bg-pink-500/30"
                      >
                        <Music className="h-4 w-4" /> Play Our Song
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === "music" && (
                  <motion.div key="music" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="py-8">
                    <div className="mx-auto max-w-md rounded-2xl bg-white/5 p-6">
                      <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-rose-500">
                          <Music className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold text-white">Our Song</p>
                          <p className="text-sm text-white/50">Playing…</p>
                        </div>
                      </div>
                      <div className="mt-4 h-1 rounded-full bg-white/10">
                        <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-pink-400 to-rose-400" />
                      </div>
                      <button
                        onClick={() => setStep("timeline")}
                        className="mt-6 flex items-center gap-2 rounded-full bg-pink-500/20 px-6 py-3 text-sm font-semibold text-pink-200 transition-colors hover:bg-pink-500/30"
                      >
                        <Clock className="h-4 w-4" /> View Our Timeline
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === "timeline" && (
                  <motion.div key="timeline" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="py-8">
                    <div className="mx-auto max-w-2xl">
                      {timelineItems.map((item, i) => (
                        <motion.div
                          key={item.year}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex gap-4 border-l-2 border-pink-500/20 pb-6 pl-6"
                        >
                          <span className="text-2xl">{item.emoji}</span>
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-pink-400">{item.year}</p>
                            <p className="font-semibold text-white">{item.title}</p>
                            <p className="text-sm text-white/50">{item.text}</p>
                          </div>
                        </motion.div>
                      ))}
                      <button
                        onClick={() => setStep("gallery")}
                        className="mt-4 flex items-center gap-2 rounded-full bg-pink-500/20 px-6 py-3 text-sm font-semibold text-pink-200 transition-colors hover:bg-pink-500/30"
                      >
                        <Camera className="h-4 w-4" /> View Our Gallery
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === "gallery" && (
                  <motion.div key="gallery" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="py-8">
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                      {galleryItems.map((item, i) => (
                        <motion.div
                          key={item.label}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.1 }}
                          className={`flex aspect-square flex-col items-center justify-center rounded-2xl bg-gradient-to-br ${item.gradient}`}
                        >
                          <span className="text-4xl">{item.emoji}</span>
                          <span className="mt-2 text-xs text-white/70">{item.label}</span>
                        </motion.div>
                      ))}
                    </div>
                    <button
                      onClick={() => setStep("video")}
                      className="mt-6 flex items-center gap-2 rounded-full bg-pink-500/20 px-6 py-3 text-sm font-semibold text-pink-200 transition-colors hover:bg-pink-500/30"
                    >
                      <Video className="h-4 w-4" /> Watch Our Video
                    </button>
                  </motion.div>
                )}

                {step === "video" && (
                  <motion.div key="video" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="py-8">
                    <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl bg-white/5 p-8">
                      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-rose-500">
                        <Play className="h-8 w-8 text-white" />
                      </div>
                      <p className="mt-4 font-semibold text-white">A Message From My Heart</p>
                      <p className="mt-2 text-sm text-white/50">Press play to hear what I could never say in words.</p>
                      <button
                        onClick={() => setStep("fireworks")}
                        className="mt-6 flex items-center gap-2 rounded-full bg-pink-500/20 px-6 py-3 text-sm font-semibold text-pink-200 transition-colors hover:bg-pink-500/30"
                      >
                        <Flame className="h-4 w-4" /> The Grand Finale
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === "fireworks" && (
                  <motion.div key="fireworks" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="py-12">
                    <div className="flex flex-col items-center">
                      <motion.div
                        animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-rose-500"
                      >
                        <Sparkles className="h-10 w-10 text-white" />
                      </motion.div>
                      <p className="mt-6 font-playfair text-2xl font-semibold text-white">Happy Anniversary!</p>
                      <button
                        onClick={() => { setShowConfetti(true); setStep("celebration"); }}
                        className="mt-6 flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-8 py-3 text-sm font-semibold text-white"
                      >
                        <PartyPopper className="h-4 w-4" /> Celebrate!
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === "celebration" && (
                  <motion.div key="celebration" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="py-12">
                    <div className="flex flex-col items-center text-center">
                      <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <Heart className="h-16 w-16 fill-pink-500 text-pink-500" />
                      </motion.div>
                      <h3 className="font-playfair mt-6 text-3xl font-bold text-white">Forever Begins Today</h3>
                      <p className="luxury-serif mt-4 max-w-md text-white/60">
                        This is what your partner will feel. This is the power of a LoveVerse anniversary surprise.
                      </p>
                      <button
                        onClick={() => { setStep("envelope"); setShowConfetti(false); }}
                        className="mt-8 flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                      >
                        <RotateCcw className="h-4 w-4" /> Replay the Demo
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {showConfetti && (
                <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                  {Array.from({ length: 30 }).map((_, i) => (
                    <motion.span
                      key={i}
                      initial={{ y: -20, opacity: 1 }}
                      animate={{ y: 400, opacity: 0, x: (i % 2 === 0 ? 1 : -1) * (20 + (i % 40)) }}
                      transition={{ duration: 2 + (i % 3), delay: i * 0.05 }}
                      className="absolute left-1/2 h-2 w-2 rounded-sm"
                      style={{ background: ["#f472b6", "#fbbf24", "#a78bfa", "#34d399", "#f87171"][i % 5] }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}