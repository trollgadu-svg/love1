"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Sparkles, Gift, Play, Users, ArrowRight, Star, Instagram } from "lucide-react";
import FloatingParticles from "./FloatingParticles";
import { INSTAGRAM_URL } from "./constants";

function useCountdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 12, hours: 8, minutes: 42, seconds: 15 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        seconds -= 1;
        if (seconds < 0) {
          seconds = 59;
          minutes -= 1;
          if (minutes < 0) {
            minutes = 59;
            hours -= 1;
            if (hours < 0) {
              hours = 23;
              days -= 1;
              if (days < 0) {
                days = 0;
                hours = 0;
                minutes = 0;
                seconds = 0;
              }
            }
          }
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return timeLeft;
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="glass-premium-strong flex h-14 w-14 items-center justify-center rounded-2xl sm:h-20 sm:w-20">
        <span className="font-playfair text-xl font-bold text-white sm:text-3xl">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="mt-2 text-[10px] font-medium uppercase tracking-[0.2em] text-white/50 sm:text-xs">
        {label}
      </span>
    </div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const countdown = useCountdown();

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-24 sm:px-6"
      aria-label="Anniversary Surprise Hero"
    >
      {/* Luxury aurora background */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A0B2E] via-[#0B0710] to-[#0B0710]" />
        <div className="absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[#E91E63]/20 blur-[120px] glow-pulse" />
        <div className="absolute top-1/3 -left-40 h-[400px] w-[400px] rounded-full bg-[#9C27B0]/15 blur-[100px] light-bloom" />
        <div className="absolute bottom-0 -right-40 h-[500px] w-[500px] rounded-full bg-[#FF6B9D]/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
      </div>

      <FloatingParticles />

      {/* Floating anniversary rings */}
      <div className="absolute left-[8%] top-[20%] hidden h-16 w-16 rounded-full border-2 border-rose-400/30 lg:block" aria-hidden="true">
        <div className="absolute inset-2 rounded-full border-2 border-pink-300/20" />
      </div>
      <div className="absolute right-[10%] top-[30%] hidden h-20 w-20 rounded-full border-2 border-amber-300/20 lg:block" aria-hidden="true">
        <div className="absolute inset-3 rounded-full border-2 border-rose-300/20" />
      </div>

      <motion.div style={{ y, opacity }} className="relative z-10 mx-auto flex max-w-6xl flex-col items-center text-center">
        {/* Premium badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-premium-strong mb-8 flex items-center gap-2 rounded-full px-5 py-2"
        >
          <Sparkles className="h-4 w-4 text-pink-400" />
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-pink-200 sm:text-sm">
            The World's Most Premium Anniversary Surprise
          </span>
        </motion.div>

        {/* Live visitors + rating */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8 flex flex-col items-center gap-3 sm:flex-row sm:gap-6"
        >
          <div className="flex items-center gap-2 text-sm text-white/60">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span>
              <Users className="mr-1 inline h-4 w-4" />
              1,982 couples are creating surprises right now
            </span>
          </div>
          <div className="hidden h-4 w-px bg-white/10 sm:block" />
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
            ))}
            <span className="ml-2 text-sm text-white/60">4.9/5 from 25,000+ couples</span>
          </div>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-playfair text-4xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl"
        >
          Your Love Deserves
          <span className="gold-shimmer mt-2 block">A Masterpiece</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="luxury-serif mt-6 max-w-2xl text-lg text-white/70 sm:text-xl"
        >
          Create a breathtaking digital anniversary surprise — a private, cinematic
          website with your photos, your song, your story, and a finale that will
          leave them speechless.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a
            href="#pricing"
            className="btn-gold group flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-8 py-4 text-base font-semibold text-white shadow-[0_8px_32px_rgba(236,72,153,0.3)]"
          >
            <Gift className="h-5 w-5" />
            Create Their Surprise
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#demo"
            className="glass-premium-strong flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-white/10"
          >
            <Play className="h-5 w-5 text-pink-400" />
            See a Live Demo
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-pink-400/30 bg-pink-500/10 px-6 py-4 text-base font-semibold text-pink-200 transition-colors hover:bg-pink-500/20"
          >
            <Instagram className="h-5 w-5" />
            <span className="hidden sm:inline">DM Us</span>
          </a>
        </motion.div>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-14"
        >
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-white/50">
            Anniversary Countdown
          </p>
          <div className="flex gap-3 sm:gap-4">
            <CountdownUnit value={countdown.days} label="Days" />
            <CountdownUnit value={countdown.hours} label="Hours" />
            <CountdownUnit value={countdown.minutes} label="Minutes" />
            <CountdownUnit value={countdown.seconds} label="Seconds" />
          </div>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-4"
        >
          {[
            "🔒 SSL Secured",
            "⚡ Instant Delivery",
            "💎 Premium Quality",
            "🌍 Global Hosting",
            "♾️ Lifetime Access",
          ].map((badge) => (
            <span key={badge} className="glass-premium rounded-full px-4 py-1.5 text-xs text-white/60">
              {badge}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
