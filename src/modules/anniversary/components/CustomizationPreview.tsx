"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Palette, Type, Music, Image as ImageIcon, Heart, Play } from "lucide-react";
import { fadeUp, viewportOnce } from "../utils/animations";

type Theme = "Editorial" | "Midnight" | "Champagne";
type Tone = "Wine" | "Gold" | "Rose";

const themes: Record<Theme, string> = {
  Editorial: "from-[#fbf5ec] to-[#f2e6d8]",
  Midnight: "from-[#1c1b24] to-[#5d2333]",
  Champagne: "from-[#f4ead6] to-[#d6b97e]",
};

const tones: Record<Tone, string> = {
  Wine: "text-[#8b3a5a]",
  Gold: "text-[#a5792f]",
  Rose: "text-[#c77e9a]",
};

export default function CustomizationPreview() {
  const [theme, setTheme] = useState<Theme>("Editorial");
  const [tone, setTone] = useState<Tone>("Wine");
  const [musicOn, setMusicOn] = useState(true);
  const toneText = tone === "Wine" ? "#8b3a5a" : tone === "Gold" ? "#a5792f" : "#c77e9a";

  return (
    <section
      aria-label="Make it yours"
      className="relative overflow-hidden px-4 py-20 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#a5792f]">
            Make it yours
          </p>
          <h2 className="mt-4 font-playfair text-4xl font-extrabold tracking-tight text-[#3a1726] sm:text-5xl">
            Not a template. Yours.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#5c4a43]">
            Choose how it feels and watch it change. Every surprise is built around the
            two of you — here&rsquo;s a glimpse of how.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          {/* Controls */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="rounded-3xl border border-[#c9a84c]/20 bg-white/60 p-6 backdrop-blur-sm"
          >
            <ControlGroupIcon label="Theme" Icon={Palette}>
              {(Object.keys(themes) as Theme[]).map((t) => (
                <Pill key={t} active={theme === t} onClick={() => setTheme(t)}>
                  {t}
                </Pill>
              ))}
            </ControlGroupIcon>
            <ControlGroupIcon label="Colors" Icon={ImageIcon}>
              {(Object.keys(tones) as Tone[]).map((c) => (
                <Pill key={c} active={tone === c} onClick={() => setTone(c)}>
                  {c}
                </Pill>
              ))}
            </ControlGroupIcon>
            <ControlGroupIcon label="Typography" Icon={Type}>
              <span className="text-sm text-[#6d6455]">Playfair + Poppins</span>
            </ControlGroupIcon>
            <ControlGroupIcon label="Music" Icon={Music}>
              <button
                onClick={() => setMusicOn(!musicOn)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  musicOn ? "bg-[#c9a84c]/20 text-[#a5792f]" : "bg-white/70 text-[#6d6455]"
                }`}
                aria-pressed={musicOn}
              >
                <Play className="h-3.5 w-3.5" /> {musicOn ? "Your song playing" : "Add your song"}
              </button>
            </ControlGroupIcon>
          </motion.div>

          {/* Preview */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <motion.div
              key={theme + tone}
              initial={{ opacity: 0.4, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              className={`relative overflow-hidden rounded-[2rem] border border-[#c9a84c]/25 bg-gradient-to-br ${themes[theme]} p-8 shadow-[0_30px_70px_rgba(93,35,51,0.14)]`}
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-[11px] font-semibold uppercase tracking-[0.25em]"
                  style={{ color: toneText }}
                >
                  Our Anniversary
                </span>
                {musicOn && (
                  <span className="flex items-center gap-1.5 text-xs" style={{ color: toneText }}>
                    <Play className="h-3 w-3" /> your song
                  </span>
                )}
              </div>

              <div className="mt-10 flex justify-center">
                <div
                  className="flex h-20 w-20 items-center justify-center rounded-full border-2"
                  style={{ borderColor: toneText }}
                >
                  <Heart className="h-8 w-8" style={{ color: toneText }} />
                </div>
              </div>

              <div className="mt-8 text-center">
                <p className="font-playfair text-2xl font-bold italic" style={{ color: toneText }}>
                  Happy Anniversary
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[#6d6455]">
                  A countdown to the moment
                </p>
              </div>

              <div className="mt-8 flex justify-center gap-2">
                {["05", "12", "08", "44"].map((n, i) => (
                  <span
                    key={i}
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/70 font-playfair font-bold shadow-sm"
                    style={{ color: toneText }}
                  >
                    {n}
                  </span>
                ))}
              </div>
              {/* PREVIEW_BODY */}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ControlGroupIcon({ label, Icon, children }: {
  label: string;
  Icon: typeof Palette;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#c9a84c]/10 pb-4 last:border-0 last:pb-0">
      <span className="flex items-center gap-2 text-sm font-medium text-[#3a1726]">
        <Icon className="h-4 w-4 text-[#a5792f]" /> {label}
      </span>
      <div className="flex flex-wrap justify-end gap-2">{children}</div>
    </div>
  );
}

function Pill({ active, onClick, children }: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
        active ? "bg-[#8b3a5a] text-[#fff9f5]" : "bg-white/70 text-[#6d6455] hover:bg-[#c9a84c]/15"
      }`}
      aria-pressed={active}
    >
      {children}
    </button>
  );
}