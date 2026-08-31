"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Gift,
  Heart,
  Monitor,
  Music,
  Smartphone,
  Sparkles,
  Tablet,
} from "lucide-react";

const devicePreviews = [
  {
    icon: Smartphone,
    label: "Phone",
    description: "Fast, thumb-friendly, and made for WhatsApp sharing.",
    frameClass: "w-full max-w-[240px] aspect-[9/16]",
  },
  {
    icon: Tablet,
    label: "Tablet",
    description: "Large photos and letters stay balanced without awkward gaps.",
    frameClass: "w-full max-w-[340px] aspect-[4/5]",
  },
  {
    icon: Monitor,
    label: "Desktop",
    description: "A polished full-screen reveal for laptops and big displays.",
    frameClass: "w-full max-w-[520px] aspect-[16/10]",
  },
];

const checks = [
  "Readable text on small phones",
  "No horizontal scrolling",
  "Stable cards and buttons",
  "Touch-friendly demo controls",
];

function SurpriseScreen({ compact = false }: { compact?: boolean }) {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[calc(1.75rem-4px)] bg-gradient-to-b from-[#28123A] via-[#150B21] to-[#0B0710] p-4">
      <div className="absolute -right-12 top-4 h-36 w-36 rounded-full bg-pink-400/20 blur-[56px]" />
      <div className="absolute bottom-0 left-0 h-28 w-28 rounded-full bg-amber-300/12 blur-[50px]" />

      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-pink-400/18">
            <Heart className="h-4 w-4 fill-pink-300 text-pink-300" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-white">
              Aanya&apos;s Surprise
            </p>
            <p className="text-[10px] text-white/42">Private birthday link</p>
          </div>
        </div>
        <Sparkles className="h-4 w-4 shrink-0 text-amber-200" />
      </div>

      <div className="relative z-10 mt-5 rounded-2xl border border-white/10 bg-white/[0.07] p-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-200">
          Countdown
        </p>
        <div className="mt-3 grid grid-cols-4 gap-1.5">
          {["03", "14", "32", "18"].map((item) => (
            <div key={item} className="rounded-xl bg-black/24 px-2 py-2 text-center">
              <p className="font-playfair text-lg font-bold text-white">{item}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 mt-4 grid flex-1 grid-cols-2 gap-2">
        {["Photo", "Letter", "Music", "Video"].map((item, index) => (
          <div key={item} className="flex min-h-0 flex-col justify-between rounded-2xl bg-white/[0.065] p-3">
            <div
              className="flex flex-1 items-center justify-center rounded-xl"
              style={{
                background:
                  index % 2 === 0
                    ? "linear-gradient(135deg,#F472B6,#FDE68A)"
                    : "linear-gradient(135deg,#A78BFA,#FB7185)",
              }}
            >
              {index === 2 ? (
                <Music className="h-4 w-4 text-[#160B21]" />
              ) : (
                <Gift className="h-4 w-4 text-[#160B21]" />
              )}
            </div>
            <p className="mt-2 truncate text-center text-[10px] text-white/62">{item}</p>
          </div>
        ))}
      </div>

      {!compact && (
        <div className="relative z-10 mt-4 rounded-2xl bg-[#FFF8F1] p-4 text-[#2A151F]">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9B4266]">
            Birthday note
          </p>
          <p className="mt-2 text-xs leading-relaxed">
            Every screen keeps the surprise readable, emotional, and easy to explore.
          </p>
        </div>
      )}
    </div>
  );
}

export default function Preview() {
  return (
    <section
      className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-28 lg:py-32"
      aria-label="Responsive birthday surprise preview across devices"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-1/2 h-[520px] w-[min(920px,100vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A78BFA]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="editorial-subheading mb-4 text-pink-400">
            Perfect On Every Device
          </p>
          <h2 className="font-playfair text-3xl font-bold leading-tight text-white sm:text-5xl">
            One Surprise Link, Beautiful Everywhere
          </h2>
          <p className="luxury-serif mt-5 text-base text-white/70 sm:text-lg">
            The birthday surprise is designed for the way people actually open it: on a phone first, then again on tablets, laptops, and bigger screens.
          </p>
        </motion.div>

        <div className="mt-14 grid items-end gap-8 lg:grid-cols-[0.75fr_1fr_1.25fr]">
          {devicePreviews.map((device, index) => (
            <motion.div
              key={device.label}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.75, delay: index * 0.12 }}
              className="flex flex-col items-center"
            >
              <div className={`luxury-media-frame ${device.frameClass}`}>
                <SurpriseScreen compact={device.label === "Phone"} />
              </div>
              <div className="mt-5 flex items-center gap-2">
                <device.icon className="h-4 w-4 text-pink-300" />
                <span className="text-sm font-semibold text-white">{device.label}</span>
              </div>
              <p className="mt-2 max-w-xs text-center text-sm leading-relaxed text-white/55">
                {device.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-12 grid max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {checks.map((check) => (
            <div key={check} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-4">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-300" />
              <span className="text-sm text-white/68">{check}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
