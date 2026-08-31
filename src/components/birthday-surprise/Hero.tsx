"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Camera,
  Gift,
  Heart,
  Mail,
  Music,
  Play,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";

const particles = Array.from({ length: 22 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  top: `${(index * 53) % 100}%`,
  size: 2 + (index % 4),
  delay: `${(index % 8) * 0.7}s`,
  duration: `${8 + (index % 6)}s`,
}));

const proofItems = [
  { icon: Users, label: "10k+ surprises created" },
  { icon: ShieldCheck, label: "Private link delivery" },
  { icon: Star, label: "Built for every screen" },
];

const previewFeatures = [
  { icon: Camera, label: "Photo gallery" },
  { icon: Mail, label: "Birthday letter" },
  { icon: Music, label: "Their song" },
];

function useCountdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 14,
    minutes: 32,
    seconds: 18,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        seconds -= 1;

        if (seconds < 0) {
          seconds = 59;
          minutes -= 1;
        }

        if (minutes < 0) {
          minutes = 59;
          hours -= 1;
        }

        if (hours < 0) {
          hours = 23;
          days -= 1;
        }

        if (days < 0) {
          return { days: 0, hours: 0, minutes: 0, seconds: 0 };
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
    <div className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.06] px-3 py-3 text-center shadow-[0_12px_34px_rgba(0,0,0,0.22)] backdrop-blur sm:px-4">
      <span className="block font-playfair text-2xl font-bold leading-none text-white sm:text-3xl">
        {String(value).padStart(2, "0")}
      </span>
      <span className="mt-2 block text-[9px] font-semibold uppercase tracking-[0.16em] text-white/48 sm:text-[10px]">
        {label}
      </span>
    </div>
  );
}

function PhonePreview({ countdown }: { countdown: ReturnType<typeof useCountdown> }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 38, rotateX: 10 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto w-full max-w-[420px] lg:max-w-[460px]"
    >
      <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-pink-500/18 via-amber-300/10 to-violet-500/16 blur-3xl" />
      <div className="luxury-media-frame relative rounded-[2rem]">
        <div className="relative overflow-hidden rounded-[calc(2rem-4px)] bg-[#100A16] p-3">
          <div className="glass-sweep" aria-hidden="true" />
          <div className="relative min-h-[560px] overflow-hidden rounded-[1.55rem] border border-white/10 bg-gradient-to-b from-[#31133C] via-[#160B20] to-[#0B0710] p-4 sm:min-h-[600px] sm:p-5">
            <div className="absolute -right-20 top-8 h-56 w-56 rounded-full bg-pink-400/20 blur-[80px]" />
            <div className="absolute bottom-14 left-0 h-44 w-44 rounded-full bg-amber-300/12 blur-[70px]" />

            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-pink-400/18">
                  <Heart className="h-4 w-4 fill-pink-300 text-pink-300" />
                </span>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-white/38">
                    Private page
                  </p>
                  <p className="text-sm font-semibold text-white">For Aanya</p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-400/12 px-3 py-1 text-[10px] font-semibold text-emerald-200">
                Live
              </span>
            </div>

            <div className="relative z-10 mt-8 rounded-[1.5rem] border border-white/10 bg-white/[0.07] p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-amber-200">
                Opens in
              </p>
              <div className="mt-4 grid grid-cols-4 gap-2">
                <CountdownUnit value={countdown.days} label="Days" />
                <CountdownUnit value={countdown.hours} label="Hrs" />
                <CountdownUnit value={countdown.minutes} label="Min" />
                <CountdownUnit value={countdown.seconds} label="Sec" />
              </div>
            </div>

            <div className="relative z-10 mt-5 grid grid-cols-2 gap-3">
              {["First date", "Best laugh", "Favorite trip", "Cake wish"].map((item, index) => (
                <motion.div
                  key={item}
                  animate={{ y: index % 2 === 0 ? [-4, 4, -4] : [4, -4, 4] }}
                  transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut" }}
                  className="rounded-2xl bg-white/[0.07] p-2"
                >
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-gradient-to-br from-pink-400 via-rose-300 to-amber-200">
                    <Sparkles className="h-5 w-5 text-[#1B0C16]" />
                  </div>
                  <p className="mt-2 truncate text-center text-[11px] text-white/68">{item}</p>
                </motion.div>
              ))}
            </div>

            <div className="relative z-10 mt-5 rounded-[1.5rem] bg-[#FFF8F1] p-5 text-[#2A151F]">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9B4266]">
                Birthday letter
              </p>
              <p className="luxury-serif mt-3 text-base leading-relaxed">
                You make ordinary days brighter. Today, every photo, note, and song is here to remind you how loved you are.
              </p>
            </div>

            <div className="relative z-10 mt-5 grid grid-cols-3 gap-2">
              {previewFeatures.map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.06] p-3 text-center">
                  <item.icon className="mx-auto h-4 w-4 text-pink-300" />
                  <p className="mt-2 text-[10px] leading-tight text-white/62">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.82], [1, 0]);
  const countdown = useCountdown();

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden px-4 pb-16 pt-24 sm:px-6 sm:pb-24 sm:pt-28 lg:min-h-screen lg:py-28"
      aria-label="Digital Birthday Surprise Hero"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-[#170725] via-[#0B0710] to-[#0B0710]" />
        <div className="absolute -top-52 left-1/2 h-[620px] w-[min(980px,120vw)] -translate-x-1/2 rounded-full bg-pink-500/18 blur-[120px]" />
        <div className="absolute left-[-12rem] top-1/4 h-[420px] w-[420px] rounded-full bg-amber-300/10 blur-[100px]" />
        <div className="absolute bottom-[-10rem] right-[-8rem] h-[500px] w-[500px] rounded-full bg-violet-400/12 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.42)_100%)]" />
      </div>

      <div className="absolute inset-0" aria-hidden="true">
        {particles.map((particle) => (
          <span
            key={particle.id}
            className="dust-particle absolute rounded-full bg-pink-200/40"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14"
      >
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto flex w-fit items-center gap-2 rounded-full border border-white/12 bg-white/[0.08] px-4 py-2 backdrop-blur lg:mx-0"
          >
            <Sparkles className="h-4 w-4 text-amber-200" />
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-pink-100 sm:text-xs">
              Premium digital birthday surprise website
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.12 }}
            className="mt-7 font-playfair text-4xl font-bold leading-[1.04] text-white sm:text-6xl lg:text-7xl"
          >
            Make Their Birthday Feel Like a Private Celebration
            <span className="gold-shimmer mt-2 block">Built Just for Them.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.24 }}
            className="luxury-serif mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/72 sm:text-xl lg:mx-0"
          >
            Create a personalized birthday page with a countdown, photo gallery, love letter, music, videos, guest wishes, and a confetti finale. It opens from one private link on any device.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.36 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start"
          >
            <a
              href="#packages"
              className="btn-gold group inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-amber-400 px-7 py-4 text-sm font-semibold text-white shadow-[0_8px_32px_rgba(236,72,153,0.32)] sm:px-8 sm:text-base"
            >
              <Gift className="h-5 w-5" />
              Create Their Surprise
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#demo"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.07] px-7 py-4 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/[0.11] sm:px-8 sm:text-base"
            >
              <Play className="h-5 w-5 text-pink-300" />
              Watch 3 Demos
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.48 }}
            className="mt-8 grid gap-3 sm:grid-cols-3"
          >
            {proofItems.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-white/66 backdrop-blur lg:justify-start"
              >
                <item.icon className="h-4 w-4 shrink-0 text-amber-200" />
                <span>{item.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <PhonePreview countdown={countdown} />
      </motion.div>
    </section>
  );
}
