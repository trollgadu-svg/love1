"use client";

import { surpriseEnquiryHref } from "@/lib/surprise-enquiry";
import { motion } from "framer-motion";
import { Gift, ArrowRight, Heart, Sparkles } from "lucide-react";

export default function CTA() {
  return (
    <section
      id="cta"
      className="relative overflow-hidden px-4 py-24 sm:px-6 sm:py-32"
      aria-label="Create Your Birthday Surprise"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0710] via-[#1A0B2E] to-[#0B0710]" />
        <div className="absolute top-1/2 left-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E91E63]/20 blur-[120px]" />
        <div className="absolute top-0 left-1/3 h-[300px] w-[400px] rounded-full bg-[#9C27B0]/15 blur-[100px]" />
        <div className="absolute bottom-0 right-1/3 h-[300px] w-[400px] rounded-full bg-[#FF6B9D]/15 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-rose-600 shadow-[0_20px_60px_rgba(236,72,153,0.4)]">
            <Gift className="h-10 w-10 text-white" />
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-playfair mt-10 text-4xl font-bold leading-tight text-white sm:text-6xl"
        >
          Their Birthday Is Coming.
          <span className="gold-shimmer block mt-2">
            Make It Unforgettable.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="luxury-serif mx-auto mt-8 max-w-2xl text-lg text-white/70 sm:text-xl"
        >
          Every moment you've shared deserves to be celebrated. Don't let
          another birthday pass with just a card and a cake. Create a digital
          surprise they'll treasure forever — and a memory you'll both never
          forget.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <motion.a
            href={surpriseEnquiryHref("birthday", "", "birthday-surprise")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-gold group flex items-center gap-3 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-10 py-5 text-lg font-semibold text-white shadow-[0_8px_40px_rgba(236,72,153,0.4)]"
          >
            <Sparkles className="h-5 w-5" />
            Request Their Birthday Surprise
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex items-center justify-center gap-2 text-sm text-white/50"
        >
          <Heart className="h-4 w-4 fill-pink-500 text-pink-500" />
          <span>
            Join 10,000+ people who turned a birthday into a beautiful memory
          </span>
          <Heart className="h-4 w-4 fill-pink-500 text-pink-500" />
        </motion.div>
      </div>
    </section>
  );
}