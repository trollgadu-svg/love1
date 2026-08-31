"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Image as ImageIcon, User, Mail, Music, Palette, Type, History, Timer, Sun, Lock,
} from "lucide-react";

const TOGGLES = [
  { id: "photos", label: "Photos", icon: ImageIcon },
  { id: "names", label: "Names", icon: User },
  { id: "message", label: "Message", icon: Mail },
  { id: "music", label: "Music", icon: Music },
  { id: "colors", label: "Colors", icon: Palette },
  { id: "typography", label: "Typography", icon: Type },
  { id: "timeline", label: "Timeline", icon: History },
  { id: "countdown", label: "Countdown", icon: Timer },
  { id: "theme", label: "Theme", icon: Sun },
  { id: "privacy", label: "Privacy", icon: Lock },
] as const;

const THEMES = [
  { id: "celebrate", label: "Celebrate", bg: "linear-gradient(150deg,#221110,#1C1213)", accent: "#E8796B" },
  { id: "remember", label: "Remember", bg: "linear-gradient(150deg,#1A1510,#171210)", accent: "#C9A84C" },
  { id: "ask", label: "Ask", bg: "linear-gradient(150deg,#0D0812,#0B0710)", accent: "#D8C49A" },
] as const;

export default function CustomizationPreview() {
  const [on, setOn] = useState<Set<string>>(new Set(["photos", "names", "message"]));
  const [themeId, setThemeId] = useState<(typeof THEMES)[number]["id"]>("celebrate");
  const [font, setFont] = useState<"serif" | "sans">("sans");
  const reduce = useReducedMotion();

  const theme = THEMES.find((t) => t.id === themeId) ?? THEMES[0];
  const a = theme.accent;

  const toggle = (id: string) => {
    setOn((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section id="customize" className="relative overflow-hidden bg-[#0B0710] px-4 py-20 sm:px-6 sm:py-28" aria-label="Personalization preview">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#C9A84C]">A demo of the editor</p>
          <h2 className="mt-4 font-playfair text-4xl font-bold tracking-tight text-[#F4EFE6] sm:text-5xl">
            Everything becomes yours.
          </h2>
          <p className="luxury-serif mx-auto mt-5 max-w-xl text-lg text-[#A0927E]">
            Flip the switches and watch the preview change — your photos, words and song in the real editor.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30 }}
            whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/40">What goes in</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {TOGGLES.map((t) => {
                const active = on.has(t.id);
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => toggle(t.id)}
                    aria-pressed={active}
                    className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "border-transparent text-[#17120A]"
                        : "border-white/15 text-white/55 hover:border-white/35 hover:text-white"
                    }`}
                    style={active ? { background: `linear-gradient(120deg, ${a}, ${a}CC)` } : undefined}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {t.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/40">Theme</p>
              <div className="mt-4 flex gap-2">
                {THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setThemeId(t.id)}
                    aria-pressed={themeId === t.id}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                      themeId === t.id ? "border-transparent text-[#17120A]" : "border-white/15 text-white/55 hover:text-white"
                    }`}
                    style={themeId === t.id ? { background: t.accent } : undefined}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/40">Typography</p>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => setFont("serif")}
                  aria-pressed={font === "serif"}
                  className={`rounded-full border px-4 py-2 font-playfair text-sm font-bold transition-colors ${font === "serif" ? "border-transparent bg-gradient-to-r from-[#C9A84C] to-[#A5792F] text-[#17120A]" : "border-white/15 text-white/55"}`}
                >
                  Serif
                </button>
                <button
                  type="button"
                  onClick={() => setFont("sans")}
                  aria-pressed={font === "sans"}
                  className={`rounded-full border px-4 py-2 text-sm font-bold transition-colors ${font === "sans" ? "border-transparent bg-gradient-to-r from-[#C9A84C] to-[#A5792F] text-[#17120A]" : "border-white/15 text-white/55"}`}
                >
                  Sans
                </button>
              </div>
            </div>
          </motion.div>
{/* Live preview */}
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30 }}
            whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto h-[400px] w-full max-w-md overflow-hidden rounded-3xl border border-white/10 sm:h-[460px]"
            style={{ background: theme.bg }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px]"
              style={{ background: `${a}15` }}
            />

            {on.has("privacy") && (
              <motion.span
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute right-4 top-4 flex items-center gap-1 rounded-full border border-white/15 bg-black/30 px-2.5 py-1 text-[10px] font-medium text-white/70"
              >
                <Lock className="h-3 w-3" /> Private
              </motion.span>
            )}

            <div className="relative z-10 flex h-full flex-col items-center justify-center px-8 text-center">
              {on.has("countdown") && (
                <motion.div
                  initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mb-6 flex gap-2"
                >
                  {["02", "14", "09"].map((d) => (
                    <span
                      key={d}
                      className="flex h-12 w-12 items-center justify-center rounded-xl border text-lg font-bold"
                      style={{ borderColor: `${a}55`, color: "#F4EFE6" }}
                    >
                      {d}
                    </span>
                  ))}
                </motion.div>
              )}

              {on.has("names") && (
                <p className={`text-sm ${font === "serif" ? "font-playfair italic" : "font-semibold"} tracking-[0.2em]`} style={{ color: a }}>
                  A & B
                </p>
              )}

              <h3 className={`mt-3 text-2xl sm:text-3xl ${font === "serif" ? "font-playfair" : "font-bold"} text-[#F4EFE6]`}>
                {on.has("message")
                  ? "Everything I never said out loud — here it is."
                  : "What do you want them to feel?"}
              </h3>

              {on.has("photos") && (
                <motion.div
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 flex gap-2"
                >
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="h-16 w-14 rounded-lg border border-white/10 sm:h-20 sm:w-16"
                      style={{
                        background: `linear-gradient(135deg, ${a}66, ${a}22)`,
                        transform: `rotate(${(i - 1) * 5}deg)`,
                      }}
                    />
                  ))}
                </motion.div>
              )}

              {on.has("timeline") && (
                <div className="mt-7 flex items-center gap-2">
                  {[0, 1, 2, 3].map((i) => (
                    <motion.span
                      key={i}
                      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.12 }}
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ background: i % 2 === 0 ? a : `${a}55` }}
                    />
                  ))}
                </div>
              )}

              {on.has("music") && (
                <div className="mt-7 flex items-end gap-1" aria-hidden="true">
                  {[8, 14, 10, 18, 12, 16, 9, 13].map((h, i) => (
                    <motion.span
                      key={i}
                      animate={reduce ? undefined : { height: [h * 0.5, h, h * 0.6] }}
                      transition={{ duration: 1.1, repeat: Infinity, repeatType: "mirror", delay: i * 0.08 }}
                      className="w-1 rounded-full"
                      style={{ background: a, height: h }}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-white/30">
              live preview
            </div>
          </motion.div>
        </div>

        <p className="mt-10 text-center text-xs text-white/35">
          This is the editor&apos;s feel — the real builder does all of this with your actual photos and words.
        </p>
      </div>
    </section>
  );
}