'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Gift,
  Heart,
  Sparkles,
  Search,
  CheckCircle2,
} from 'lucide-react';
import { useState, useEffect } from 'react';

interface GiftFinderBannerProps {
  heading?: string;
  description?: string;
  variant?: 'default' | 'compact';
}

/* ------------------------------------------
   Background Decoration
------------------------------------------ */

function BackgroundGlow() {
  return (
    <div className="absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-[#09070F]" />

      <div className="absolute inset-0 bg-gradient-to-br from-[#140c1f] via-[#0f0918] to-[#09070F]" />

      <div className="absolute -top-56 -left-32 h-[420px] w-[420px] rounded-full bg-pink-500/10 blur-[140px]" />

      <div className="absolute -bottom-56 -right-32 h-[420px] w-[420px] rounded-full bg-rose-500/10 blur-[140px]" />
    </div>
  );
}

/* ------------------------------------------
   Animated Floating Icon
------------------------------------------ */

const icons = [Gift, Heart, Sparkles];

function FloatingIcon() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % icons.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const IconComponent = icons[index];

  return (
    <div className="relative flex items-center justify-center">
      {/* Glow behind icon */}
      <div className="absolute h-40 w-40 rounded-full bg-gradient-to-br from-pink-500/25 via-rose-500/15 to-transparent blur-3xl" />

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.8 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="flex h-32 w-32 items-center justify-center rounded-[32px] bg-gradient-to-br from-rose-500 to-pink-600 shadow-2xl shadow-pink-500/25"
        >
          <IconComponent className="h-14 w-14 text-white" />
        </motion.div>
      </AnimatePresence>

      {/* Floating animation */}
      <motion.div
        className="absolute inset-0"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        style={{ pointerEvents: 'none' }}
      />
    </div>
  );
}

/* ------------------------------------------
   Feature Item
------------------------------------------ */

function Feature({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 transition-all duration-300">
      <div className="flex h-6 w-6 shrink-0 items-center justify-center text-emerald-400">
        {icon}
      </div>

      <span className="text-sm font-medium text-white">
        {text}
      </span>
    </div>
  );
}

/* ------------------------------------------
   Main Component
------------------------------------------ */

export function GiftFinderBanner({
  heading = "Find the Perfect Gift for Every Special Moment",
  description = "Answer a few quick questions and instantly discover thoughtful gift ideas tailored to your occasion, relationship and budget.",
  variant = "default",
}: GiftFinderBannerProps) {

  if (variant === "compact") {
    return (
      <section className="px-4 py-8">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/gift-finder"
            className="group flex items-center justify-between rounded-2xl border border-white/10 bg-gradient-to-r from-rose-600 to-pink-600 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-pink-500/20"
          >
            <div className="flex items-center gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                <Gift className="h-6 w-6 text-white" />
              </div>

              <div>

                <h3 className="font-semibold text-white">
                  {heading}
                </h3>

                <p className="mt-1 text-sm text-gray-300 line-clamp-1">
                  {description}
                </p>

              </div>

            </div>

            <ArrowRight className="h-5 w-5 text-white transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Gift Finder"
      className="relative isolate overflow-hidden bg-[#09070F] px-4 py-16 sm:px-6 lg:px-8"
    >

      <BackgroundGlow />

      <div className="relative z-10 mx-auto max-w-7xl">

        <div className="overflow-hidden rounded-[24px] bg-[#111018]/90 backdrop-blur-xl shadow-[0_30px_80px_rgba(0,0,0,.45)]">

          <div className="grid gap-14 p-8 md:p-12 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
            {/* ---------------- LEFT CONTENT ---------------- */}

            <div className="max-w-lg">

              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-400/20 bg-rose-500/10 px-4 py-2 backdrop-blur-md">
                <Sparkles className="h-4 w-4 text-pink-300" />

                <span className="text-sm font-medium tracking-wide text-rose-100">
                  30-second personalized finder
                </span>
              </div>

              <h2
                className="mt-6 font-playfair text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl"
              >
                Find the Perfect Gift{" "}
                <span className="bg-gradient-to-r from-pink-300 via-rose-300 to-pink-500 bg-clip-text text-transparent">
                  for Every Special Moment
                </span>
              </h2>

              <p className="mt-6 max-w-lg text-lg leading-8 text-gray-300">
                {description}
              </p>

              {/* Features - no borders */}
              <div className="mt-10 grid gap-2 sm:grid-cols-2">

                <Feature
                  icon={<CheckCircle2 className="h-5 w-5" />}
                  text="500+ Gift Ideas"
                />

                <Feature
                  icon={<CheckCircle2 className="h-5 w-5" />}
                  text="Every Budget"
                />

                <Feature
                  icon={<CheckCircle2 className="h-5 w-5" />}
                  text="Personalized"
                />

                <Feature
                  icon={<CheckCircle2 className="h-5 w-5" />}
                  text="Instant Results"
                />

              </div>

              {/* CTA */}
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">

                <Link
                  href="/gift-finder"
                  className="group inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-rose-500 to-pink-600 px-8 py-4 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-pink-500/30"
                >
                  Find My Gift

                  <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/gifts"
                  className="inline-flex items-center justify-center rounded-2xl px-8 py-4 text-base font-semibold text-gray-300 transition-all duration-300 hover:text-white"
                >
                  Browse All Gifts

                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>

              </div>

            </div>

            {/* ---------------- RIGHT PANEL ---------------- */}

            <div className="relative flex items-center justify-center py-8">
              <FloatingIcon />
            </div>

          </div>
        </div>
      </div>

      {/* Bottom decorative fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#09070f] to-transparent" />
    </section>
  );
}