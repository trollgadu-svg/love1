"use client";

import { motion } from "framer-motion";
import { Instagram, ArrowRight, MessageCircle } from "lucide-react";
import { INSTAGRAM_URL } from "./constants";
import { fadeUp, viewportOnce } from "./Animations";

export default function InstagramCTA() {
  return (
    <section id="instagram" className="relative overflow-hidden px-4 py-24 sm:px-6" aria-label="Contact on Instagram">
      <div className="mx-auto max-w-4xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="luxury-media-frame"
        >
          <div className="relative overflow-hidden rounded-[calc(1.75rem-4px)] bg-gradient-to-br from-[#1A0B2E] via-[#2D1B4E] to-[#1A0B2E] p-8 sm:p-16">
            <div className="glass-sweep" aria-hidden="true" />
            <div className="absolute -top-20 right-0 h-64 w-64 rounded-full bg-pink-500/20 blur-[80px]" aria-hidden="true" />
            <div className="absolute -bottom-20 left-0 h-64 w-64 rounded-full bg-purple-500/20 blur-[80px]" aria-hidden="true" />

            <div className="relative z-10 flex flex-col items-center text-center">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-pink-500 to-rose-500 shadow-[0_8px_32px_rgba(236,72,153,0.3)]"
              >
                <Instagram className="h-10 w-10 text-white" />
              </motion.div>

              <h2 className="font-playfair mt-8 text-3xl font-bold text-white sm:text-5xl">
                Want a Custom Anniversary Surprise?
              </h2>
              <p className="luxury-serif mt-4 max-w-lg text-lg text-white/70">
                Message us on Instagram and we'll reply within minutes. Tell us your story, and we'll craft the perfect surprise.
              </p>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-10 flex items-center gap-3 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-10 py-5 text-lg font-semibold text-white shadow-[0_8px_32px_rgba(236,72,153,0.3)] transition-all hover:shadow-[0_12px_48px_rgba(236,72,153,0.4)]"
              >
                <MessageCircle className="h-6 w-6" />
                Message Us on Instagram
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>

              <p className="mt-6 text-sm text-white/40">
                Average response time: under 5 minutes
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}